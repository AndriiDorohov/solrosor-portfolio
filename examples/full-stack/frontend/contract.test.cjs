const { test } = require("node:test");
const assert = require("node:assert/strict");
const { decodeNotices } = require("./contract-build/contract.js");
const notice = { slug: "welcome", locale: "uk", title: "Вітаємо", summary: "Приклад" };

test("accepts requested locale", () => assert.deepEqual(decodeNotices([notice], "uk"), [notice]));
test("accepts empty list", () => assert.deepEqual(decodeNotices([], "sv"), []));
test("rejects wrong locale", () => assert.throws(() => decodeNotices([notice], "sv")));
test("rejects malformed or extra fields", () => {
  for (const value of [null, {}, [null], [{ ...notice, summary: "" }], [{ ...notice, published: false }]]) {
    assert.throws(() => decodeNotices(value, "uk"));
  }
});
test("rejects duplicate and malformed slugs", () => {
  assert.throws(() => decodeNotices([notice, notice], "uk"));
  assert.throws(() => decodeNotices([{ ...notice, slug: "../private" }], "uk"));
});
