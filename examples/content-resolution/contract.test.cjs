const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { decodeContent } = require("./build/contract.js");

const page = { locale: "uk", slug: "about", title: "Про проєкт" };

test("accepts the requested published content shape", () => {
  assert.deepEqual(decodeContent(page, "uk", "about"), { kind: "found", page });
});
test("distinguishes missing content", () => {
  assert.deepEqual(decodeContent(null, "uk", "about"), { kind: "missing" });
});
test("rejects malformed or unexpected response data", () => {
  for (const value of [undefined, [], false, {}, { ...page, title: 7 },
    { ...page, title: " " }, { ...page, published: false }]) {
    assert.deepEqual(decodeContent(value, "uk", "about"), { kind: "invalid" });
  }
});
test("rejects cross-locale or wrong-page data", () => {
  assert.deepEqual(decodeContent(page, "sv", "about"), { kind: "invalid" });
  assert.deepEqual(decodeContent(page, "uk", "other"), { kind: "invalid" });
});
for (const locale of ["uk", "sv"]) {
  test(`decodes actual Python CLI output for ${locale}`, () => {
    const result = spawnSync("python3", ["content.py", locale, "about"], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
    const decoded = decodeContent(JSON.parse(result.stdout), locale, "about");
    assert.equal(decoded.kind, "found");
    assert.equal(decoded.page.locale, locale);
  });
}
test("Python excludes drafts before the client sees the response", () => {
  const result = spawnSync("python3", ["content.py", "uk", "draft"], { encoding: "utf8" });
  assert.equal(result.status, 1, result.stderr);
  assert.deepEqual(decodeContent(JSON.parse(result.stdout), "uk", "draft"), { kind: "missing" });
});
