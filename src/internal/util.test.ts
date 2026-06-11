import { describe, it, expect } from "vitest";
import { byteLength, isPlainObject, quoteString } from "./util.js";

describe("isPlainObject", () => {
  it("accepts object literals and null-prototype objects", () => {
    expect(isPlainObject({})).toBe(true);
    expect(isPlainObject({ a: 1 })).toBe(true);
    expect(isPlainObject(Object.create(null))).toBe(true);
  });

  it("rejects arrays, class instances, null and primitives", () => {
    expect(isPlainObject([])).toBe(false);
    expect(isPlainObject(new Date())).toBe(false);
    expect(isPlainObject(new Map())).toBe(false);
    expect(isPlainObject(null)).toBe(false);
    expect(isPlainObject("x")).toBe(false);
    expect(isPlainObject(42)).toBe(false);
  });
});

describe("byteLength", () => {
  it("counts UTF-8 bytes, not UTF-16 code units", () => {
    expect(byteLength("abc")).toBe(3);
    expect(byteLength("héllo")).toBe(6);
    expect(byteLength("日本語")).toBe(9);
    expect(byteLength("🎉")).toBe(4);
  });
});

describe("quoteString", () => {
  it("escapes the wrapping quote, backslashes and control chars", () => {
    expect(quoteString('say "hi"\n', '"')).toBe('"say \\"hi\\"\\n"');
    expect(quoteString("it's", "'")).toBe("'it\\'s'");
    expect(quoteString("a\\b", '"')).toBe('"a\\\\b"');
    expect(quoteString("a\tb\rc", '"')).toBe('"a\\tb\\rc"');
  });

  it("leaves the other quote style unescaped", () => {
    expect(quoteString("it's", '"')).toBe('"it\'s"');
    expect(quoteString('say "hi"', "'")).toBe("'say \"hi\"'");
  });
});
