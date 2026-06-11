import { describe, it, expect } from "vitest";
import { capture, captureErr } from "../testutils.js";
import { c, NULL, EOF, INFINITY } from "./c.js";

describe("c.printf", () => {
  it("formats integers and strings", () => {
    expect(capture(() => c.printf("%d + %d = %d\n", 2, 3, 5))).toBe(
      "2 + 3 = 5\n"
    );
  });

  it("returns the number of characters written", () => {
    let n = 0;
    const out = capture(() => {
      n = c.printf("abc");
    });
    expect(out).toBe("abc");
    expect(n).toBe(3);
  });
});

describe("c.puts", () => {
  it("appends a newline and returns the length written", () => {
    let n = 0;
    const out = capture(() => {
      n = c.puts("hello");
    });
    expect(out).toBe("hello\n");
    expect(n).toBe(6);
  });
});

describe("c.putchar", () => {
  it("writes a single character and returns its code", () => {
    let code = 0;
    const out = capture(() => {
      code = c.putchar(65);
    });
    expect(out).toBe("A");
    expect(code).toBe(65);
  });

  it("accepts a string and returns the code point written", () => {
    let code = 0;
    const out = capture(() => {
      code = c.putchar("Z");
    });
    expect(out).toBe("Z");
    expect(code).toBe(90);
  });
});

describe("c.sprintf / snprintf", () => {
  it("sprintf returns the string without printing", () => {
    let result = "";
    const out = capture(() => {
      result = c.sprintf("%c%c", 104, 105);
    });
    expect(result).toBe("hi");
    expect(out).toBe("");
  });

  it("snprintf truncates to n - 1 characters", () => {
    expect(c.snprintf(4, "%s", "abcdef")).toBe("abc");
  });

  it("snprintf returns an empty string for n <= 1", () => {
    expect(c.snprintf(1, "%s", "abc")).toBe("");
    expect(c.snprintf(0, "%s", "abc")).toBe("");
  });
});

describe("c.fprintf / fputs / fputc / perror (streams)", () => {
  it("fprintf writes to the given stream", () => {
    expect(captureErr(() => c.fprintf(c.stderr, "err %d\n", 1))).toBe(
      "err 1\n"
    );
    expect(capture(() => c.fprintf(c.stdout, "out %d\n", 2))).toBe("out 2\n");
  });

  it("fputs writes with no trailing newline", () => {
    expect(captureErr(() => c.fputs("raw", c.stderr))).toBe("raw");
  });

  it("fputc writes one character to the stream", () => {
    expect(captureErr(() => c.fputc(33, c.stderr))).toBe("!");
  });

  it("perror writes the message to stderr, not stdout", () => {
    expect(captureErr(() => c.perror("open failed"))).toBe("open failed\n");
    expect(capture(() => c.perror("open failed"))).toBe("");
  });
});

describe("c constants", () => {
  it("exposes NULL / EOF / NAN / INFINITY as named exports", () => {
    expect(NULL).toBeNull();
    expect(EOF).toBe(-1);
    expect(c.NAN).toBeNaN();
    expect(INFINITY).toBe(Infinity);
  });
});
