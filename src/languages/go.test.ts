import { describe, it, expect } from "vitest";
import { capture, captureErr } from "../testutils.js";
import { go, nil, math } from "./go.js";

describe("go.Println", () => {
  it("separates operands with spaces and appends a newline", () => {
    expect(capture(() => go.Println(1, "two", true))).toBe("1 two true\n");
  });

  it("formats slices and maps the Go way (maps sorted by key)", () => {
    expect(capture(() => go.Println([1, 2, 3]))).toBe("[1 2 3]\n");
    expect(capture(() => go.Println({ b: 2, a: 1 }))).toBe("map[a:1 b:2]\n");
    expect(capture(() => go.Println(new Map([["k", "v"]])))).toBe("map[k:v]\n");
  });

  it("prints <nil> for null/undefined and ±Inf for infinities", () => {
    expect(capture(() => go.Println(null, undefined))).toBe("<nil> <nil>\n");
    expect(capture(() => go.Println(Infinity, -Infinity))).toBe("+Inf -Inf\n");
  });

  it("returns the number of bytes written (UTF-8)", () => {
    let n = 0;
    capture(() => {
      n = go.Println("héllo");
    });
    expect(n).toBe(7); // h(1) é(2) l(1) l(1) o(1) \n(1)
  });
});

describe("go.Print", () => {
  it("adds a space only when neither operand is a string", () => {
    expect(capture(() => go.Print("a", "b"))).toBe("ab");
    expect(capture(() => go.Print(1, 2))).toBe("1 2");
    expect(capture(() => go.Print("a", 1, 2))).toBe("a1 2");
  });
});

describe("go.Printf / Sprintf", () => {
  it("supports common verbs", () => {
    expect(capture(() => go.Printf("%d-%s-%t", 7, "x", false))).toBe(
      "7-x-false"
    );
    expect(capture(() => go.Printf("%v", [1, 2]))).toBe("[1 2]");
    expect(capture(() => go.Printf("%q", "hi"))).toBe('"hi"');
    expect(capture(() => go.Printf("%5.2f", 3.14159))).toBe(" 3.14");
  });

  it("supports radix and char verbs", () => {
    expect(go.Sprintf("%x %X %o %b", 255, 255, 8, 5)).toBe("ff FF 10 101");
    expect(go.Sprintf("%c", 65)).toBe("A");
  });

  it("pads with width and zero flag, and emits literal %", () => {
    expect(go.Sprintf("%05d", 42)).toBe("00042");
    expect(go.Sprintf("%-4d|", 42)).toBe("42  |");
    expect(go.Sprintf("100%%")).toBe("100%");
  });

  it("keeps the sign before zero-padding on negative numbers", () => {
    expect(go.Sprintf("%05d", -42)).toBe("-0042");
    expect(go.Sprintf("%05.1f", -3.2)).toBe("-03.2");
  });

  it("honors the + and space flags on numeric verbs", () => {
    expect(go.Sprintf("%+d", 7)).toBe("+7");
    expect(go.Sprintf("%+05d", 42)).toBe("+0042");
    expect(go.Sprintf("%+.1f", 3.2)).toBe("+3.2");
    expect(go.Sprintf("% d", 7)).toBe(" 7");
  });
});

describe("go.Sprint / Sprintln", () => {
  it("Sprint mirrors Print's spacing rule", () => {
    expect(go.Sprint("a", 1, 2)).toBe("a1 2");
    expect(go.Sprint("a", "b")).toBe("ab");
  });

  it("Sprintln joins with spaces and a newline", () => {
    expect(go.Sprintln(1, 2)).toBe("1 2\n");
  });
});

describe("go.Fprint family", () => {
  it("writes to the given stream", () => {
    expect(captureErr(() => go.Fprintln(go.Stderr, "boom"))).toBe("boom\n");
    expect(captureErr(() => go.Fprintf(go.Stderr, "%d!", 9))).toBe("9!");
    expect(capture(() => go.Fprint(go.Stdout, "ok"))).toBe("ok");
  });

  it("does not leak stderr output to stdout", () => {
    expect(capture(() => go.Fprintln(go.Stderr, "boom"))).toBe("");
  });
});

describe("go constants", () => {
  it("exposes nil and the blank identifier", () => {
    expect(nil).toBeNull();
    expect(go._).toBeUndefined();
    expect(capture(() => go.Println(nil))).toBe("<nil>\n");
  });

  it("mirrors math.NaN() and math.Inf(sign)", () => {
    expect(math.NaN()).toBeNaN();
    expect(math.Inf(1)).toBe(Infinity);
    expect(math.Inf(-1)).toBe(-Infinity);
    expect(math.Inf(0)).toBe(Infinity);
  });
});
