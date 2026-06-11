import { describe, it, expect } from "vitest";
import { sprintf } from "./sprintf.js";

describe("sprintf", () => {
  it("handles plain substitution", () => {
    expect(sprintf("%s=%d", ["x", 42])).toBe("x=42");
  });

  it("leaves text without specifiers untouched", () => {
    expect(sprintf("plain text", [])).toBe("plain text");
  });

  it("pads with zeros and spaces", () => {
    expect(sprintf("%05d", [42])).toBe("00042");
    expect(sprintf("%5d", [42])).toBe("   42");
    expect(sprintf("%-5d|", [42])).toBe("42   |");
  });

  it("keeps the sign ahead of zero padding for negatives", () => {
    expect(sprintf("%05d", [-42])).toBe("-0042");
  });

  it("applies the + and space flags", () => {
    expect(sprintf("%+d", [42])).toBe("+42");
    expect(sprintf("% d", [42])).toBe(" 42");
    expect(sprintf("%+d", [-42])).toBe("-42");
  });

  it("formats floats with precision (default 6)", () => {
    expect(sprintf("%.2f", [3.14159])).toBe("3.14");
    expect(sprintf("%+.1f", [3.1])).toBe("+3.1");
    expect(sprintf("%08.2f", [-3.1])).toBe("-0003.10");
    expect(sprintf("%f", [1.5])).toBe("1.500000");
  });

  it("formats scientific notation with a two-digit exponent", () => {
    expect(sprintf("%e", [12345.678])).toBe("1.234568e+04");
    expect(sprintf("%.2e", [12345.678])).toBe("1.23e+04");
    expect(sprintf("%.2E", [12345.678])).toBe("1.23E+04");
  });

  it("formats general notation, trimming trailing zeros", () => {
    expect(sprintf("%g", [0.0001])).toBe("0.0001");
    expect(sprintf("%g", [1234567])).toBe("1.23457e+06");
  });

  it("formats characters from code points and strings", () => {
    expect(sprintf("%c", [65])).toBe("A");
    expect(sprintf("%c", ["abc"])).toBe("a");
  });

  it("truncates strings with precision", () => {
    expect(sprintf("%.3s", ["abcdef"])).toBe("abc");
  });

  it("formats hex, octal and binary, with # prefixes", () => {
    expect(sprintf("%x", [255])).toBe("ff");
    expect(sprintf("%X", [255])).toBe("FF");
    expect(sprintf("%#x", [255])).toBe("0xff");
    expect(sprintf("%#X", [255])).toBe("0XFF");
    expect(sprintf("%o", [8])).toBe("10");
    expect(sprintf("%b", [5])).toBe("101");
  });

  it("supports a literal percent and the * width", () => {
    expect(sprintf("100%%", [])).toBe("100%");
    expect(sprintf("%*d", [4, 7])).toBe("   7");
  });
});
