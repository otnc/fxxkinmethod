import { describe, it, expect } from "vitest";
import { capture, captureErr } from "../testutils.js";
import { python, True, False, None, Ellipsis, math } from "./python.js";

describe("python.print", () => {
  it("joins args with a space and appends a newline", () => {
    expect(capture(() => python.print("hello", "world"))).toBe("hello world\n");
  });

  it("honours sep and end options", () => {
    expect(
      capture(() => python.print("a", "b", "c", { sep: "-", end: "!" }))
    ).toBe("a-b-c!");
  });

  it("renders python literals for booleans and None", () => {
    expect(capture(() => python.print(true, false, null, undefined))).toBe(
      "True False None None\n"
    );
  });

  it("renders lists and dicts with repr", () => {
    expect(capture(() => python.print([1, "a", true]))).toBe(
      "[1, 'a', True]\n"
    );
    expect(capture(() => python.print({ a: 1, b: "x" }))).toBe(
      "{'a': 1, 'b': 'x'}\n"
    );
  });

  it("prints an empty line with no args", () => {
    expect(capture(() => python.print())).toBe("\n");
  });

  it("routes output to stderr when file is set, leaving stdout empty", () => {
    expect(captureErr(() => python.print("err", { file: "stderr" }))).toBe(
      "err\n"
    );
    expect(capture(() => python.print("err", { file: "stderr" }))).toBe("");
  });
});

describe("python.repr / str", () => {
  it("quotes strings in repr but not str", () => {
    expect(python.repr("hi")).toBe("'hi'");
    expect(python.str("hi")).toBe("hi");
  });

  it("switches quote style when the string contains a single quote", () => {
    expect(python.repr("it's")).toBe('"it\'s"');
  });

  it("renders Maps and Sets as dicts and sets", () => {
    expect(python.repr(new Map([[1, "a"]]))).toBe("{1: 'a'}");
    expect(python.repr(new Set([1, 2]))).toBe("{1, 2}");
  });

  it("renders special floats the python way", () => {
    expect(python.repr(NaN)).toBe("nan");
    expect(python.repr(Infinity)).toBe("inf");
    expect(python.repr(-Infinity)).toBe("-inf");
  });
});

describe("python.pformat", () => {
  it("stays on one line when it fits", () => {
    expect(python.pformat([1, 2, 3])).toBe("[1, 2, 3]");
  });

  it("breaks long lists across lines, aligned under the bracket", () => {
    const data = [
      "aaaaaaaaaa",
      "bbbbbbbbbb",
      "cccccccccc",
      "dddddddddd",
      "eeeeeeeeee",
    ];
    expect(python.pformat(data, 20)).toBe(
      "['aaaaaaaaaa',\n 'bbbbbbbbbb',\n 'cccccccccc',\n 'dddddddddd',\n 'eeeeeeeeee']"
    );
  });

  it("aligns nested values under the key prefix", () => {
    expect(python.pformat({ key: ["aaaa", "bbbb"] }, 15)).toBe(
      "{'key': ['aaaa',\n         'bbbb']}"
    );
  });
});

describe("python.pprint", () => {
  it("pretty-prints with a trailing newline", () => {
    expect(capture(() => python.pprint([1, 2, 3]))).toBe("[1, 2, 3]\n");
  });

  it("supports the stderr option", () => {
    expect(captureErr(() => python.pprint([1], { file: "stderr" }))).toBe(
      "[1]\n"
    );
  });
});

describe("python constants", () => {
  it("exposes True / False / None / math as named exports", () => {
    expect(True).toBe(true);
    expect(False).toBe(false);
    expect(None).toBeNull();
    expect(math.nan).toBeNaN();
    expect(math.inf).toBe(Infinity);
    expect(python.True).toBe(true);
  });

  it("prints Ellipsis by name", () => {
    expect(python.repr(Ellipsis)).toBe("Ellipsis");
    expect(capture(() => python.print(Ellipsis))).toBe("Ellipsis\n");
  });
});
