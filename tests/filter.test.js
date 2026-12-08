import { test } from "node:test";
import assert from "node:assert/strict";
import { filterWork, getActiveProject } from "../src/data/filterWork.js";
import { projects, coursework, categories } from "../src/data/projects.js";
test("all entries are listed", () =>
  assert.equal(filterWork([...projects, ...coursework], "All", "").length, 9));
test("cloud category shows coursework only", () => {
  assert.equal(filterWork(projects, "Cloud & Networking", "").length, 0);
  assert.equal(filterWork(coursework, "Cloud & Networking", "").length, 2);
});
test("search is case insensitive and trims spaces", () =>
  assert.equal(filterWork(coursework, "All", "  FLUTTER ").length, 1));
test("category and search both apply", () =>
  assert.equal(filterWork(projects, "IoT & Hardware", "sukli").length, 0));
test("fallback is first matching project", () =>
  assert.equal(
    getActiveProject(filterWork(projects, "IoT & Hardware", ""), "tindatrack")
      .id,
    "library-noise",
  ));
test("empty results have no active project", () =>
  assert.equal(getActiveProject([], "tindatrack"), null));
test("selected valid project remains active", () =>
  assert.equal(getActiveProject(projects, "sukli").id, "sukli"));
test("every project and lab has unique id", () =>
  assert.equal(new Set([...projects, ...coursework].map((x) => x.id)).size, 9));
test("categories cover all entries", () =>
  assert.ok(
    [...projects, ...coursework].every((x) => categories.includes(x.category)),
  ));
