import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(ROOT, "bin", "cli.js");

const runCli = (...args) =>
  spawnSync(process.execPath, [CLI, ...args], { encoding: "utf8" });

test("catalog, bundles, and mcp_config.example.json stay in sync", () => {
  const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "catalog.json"), "utf8"));
  const bundles = JSON.parse(fs.readFileSync(path.join(ROOT, "bundles.json"), "utf8"));
  const example = JSON.parse(fs.readFileSync(path.join(ROOT, "mcp_config.example.json"), "utf8"));

  const catalogIds = new Set(catalog.servers.map((s) => s.id));
  const exampleIds = new Set(Object.keys(example.mcpServers));
  assert.deepEqual([...catalogIds].sort(), [...exampleIds].sort());

  for (const s of catalog.servers) {
    assert.ok(catalog.categories[s.category], `Unknown category ${s.category} on ${s.id}`);
  }
  for (const [name, b] of Object.entries(bundles.bundles)) {
    assert.ok(b.servers.length > 0, `Empty bundle ${name}`);
    for (const id of b.servers) {
      assert.ok(catalogIds.has(id), `Bundle ${name} references unknown server ${id}`);
    }
  }
});

test("list, search, bundles, skills, and doctor succeed", () => {
  const listRes = runCli("list");
  assert.equal(listRes.status, 0);
  assert.match(listRes.stdout, /Total: 39 servers/);

  const searchRes = runCli("search", "figma");
  assert.equal(searchRes.status, 0);
  assert.match(searchRes.stdout, /cursor-talk-to-figma/);

  const searchAnim = runCli("search", "motion-graphics");
  assert.equal(searchAnim.status, 0);
  assert.match(searchAnim.stdout, /ffmpeg-studio/);

  const bundlesRes = runCli("bundles");
  assert.equal(bundlesRes.status, 0);
  assert.match(bundlesRes.stdout, /core-dev/);
  assert.match(bundlesRes.stdout, /motion-video/);

  const skillsRes = runCli("skills");
  assert.equal(skillsRes.status, 0);
  assert.match(skillsRes.stdout, /motion-graphics/);
  assert.match(skillsRes.stdout, /image-first-ui/);
  assert.match(skillsRes.stdout, /playwright-cli/);
  assert.match(skillsRes.stdout, /context7-mcp/);
  assert.match(skillsRes.stdout, /frontend-developer/);
  assert.match(skillsRes.stdout, /without opening After Effects or CapCut/);

  const docRes = runCli("doctor");
  assert.equal(docRes.status, 0);
  assert.match(docRes.stdout, /Catalog servers: 39/);
  assert.match(docRes.stdout, /Curated bundles: 7/);
  assert.match(docRes.stdout, /Bundled skills:\s+13/);
});

test("install supports dry-run, merge without clobbering existing secrets, backup, and corrupt JSON guard", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ag-mcp-test-"));
  try {
    const cfgPath = path.join(tmp, "mcp_config.json");

    const dry = runCli("install", "--bundle", "3d-creative", "--dry-run", "--config", cfgPath);
    assert.equal(dry.status, 0);
    assert.equal(fs.existsSync(cfgPath), false);

    const first = runCli("install", "--bundle", "3d-creative", "--config", cfgPath);
    assert.equal(first.status, 0);
    const written = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
    assert.deepEqual(Object.keys(written.mcpServers).sort(), ["3dsmax", "blender", "threejs"]);

    // Existing custom entry must survive subsequent installs without --force
    written.mcpServers.blender.env = { CUSTOM_KEEP: "yes" };
    fs.writeFileSync(cfgPath, JSON.stringify(written, null, 2));

    const second = runCli("install", "blender", "context7", "--config", cfgPath);
    assert.equal(second.status, 0);
    assert.match(second.stdout, /Skipped existing \(1/);
    assert.equal(fs.existsSync(`${cfgPath}.bak`), true);
    const merged = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
    assert.equal(merged.mcpServers.blender.env.CUSTOM_KEEP, "yes");
    assert.ok(merged.mcpServers.context7);

    // Unknown server fails cleanly
    const badName = runCli("install", "does-not-exist", "--config", cfgPath);
    assert.notEqual(badName.status, 0);

    // Invalid JSON target is never overwritten
    const brokenPath = path.join(tmp, "broken.json");
    fs.writeFileSync(brokenPath, "{ invalid json");
    const brokenRes = runCli("install", "context7", "--config", brokenPath);
    assert.notEqual(brokenRes.status, 0);
    assert.equal(fs.readFileSync(brokenPath, "utf8"), "{ invalid json");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("install-skill supports dry-run, copy, skip-existing, force, and invalid name guard", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ag-skill-test-"));
  try {
    const dry = runCli("install-skill", "motion-graphics", "--dry-run", "--skills-dir", tmp);
    assert.equal(dry.status, 0);
    assert.equal(fs.existsSync(path.join(tmp, "motion-graphics")), false);

    const first = runCli("install-skill", "motion-graphics", "--skills-dir", tmp);
    assert.equal(first.status, 0);
    const skillMd = path.join(tmp, "motion-graphics", "SKILL.md");
    assert.equal(fs.existsSync(skillMd), true);

    fs.writeFileSync(skillMd, "custom-edit");
    const second = runCli("install-skill", "motion-graphics", "--skills-dir", tmp);
    assert.equal(second.status, 0);
    assert.match(second.stdout, /Skipped existing \(1/);
    assert.equal(fs.readFileSync(skillMd, "utf8"), "custom-edit");

    const forced = runCli("install-skill", "motion-graphics", "--force", "--skills-dir", tmp);
    assert.equal(forced.status, 0);
    assert.match(fs.readFileSync(skillMd, "utf8"), /name: motion-graphics/);

    const uiRes = runCli("install-skill", "image-first-ui", "playwright-cli", "--skills-dir", tmp);
    assert.equal(uiRes.status, 0);
    assert.equal(fs.existsSync(path.join(tmp, "image-first-ui", "SKILL.md")), true);
    assert.equal(fs.existsSync(path.join(tmp, "playwright-cli", "SKILL.md")), true);
    assert.equal(fs.existsSync(path.join(tmp, "playwright-cli", "references", "tracing.md")), true);

    const traversal = runCli("install-skill", "../evil", "--skills-dir", tmp);
    assert.notEqual(traversal.status, 0);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
