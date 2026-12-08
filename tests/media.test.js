import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { projects } from "../src/data/projects.js";

test("featured application screenshots have unique IDs and existing assets", () => {
  const applications = projects.filter(
    ({ screenshots }) => screenshots?.length,
  );
  assert.deepEqual(
    applications.map(({ id }) => id),
    ["tindatrack", "sukli"],
  );
  for (const { screenshots } of applications) {
    assert.equal(
      new Set(screenshots.map(({ id }) => id)).size,
      screenshots.length,
    );
    for (const { src, alt, width, height } of screenshots) {
      assert.match(src, /^\/images\//);
      assert.ok(alt && width > 0 && height > 0);
      assert.ok(existsSync(new URL("../public" + src, import.meta.url)), src);
    }
  }
});

test("research is a group-led case study with a conceptual visual, not screenshots", () => {
  const research = projects.find(({ id }) => id === "air-quality");
  assert.equal(research.visual, "research");
  assert.match(research.type, /Group leader/);
  assert.ok(!research.screenshots?.length);
  assert.ok(!research.summaryOnly);
  assert.ok(research.features.length > 0);
});

test("confirmed portrait asset exists", () => {
  assert.ok(
    existsSync(
      new URL("../public/images/railee-portrait.jpg", import.meta.url),
    ),
  );
});
