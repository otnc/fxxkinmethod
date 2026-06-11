import { describe, it, expect } from "vitest";
import { capture, captureErr } from "../testutils.js";
import { ruby, nil, end, _, Float } from "./ruby.js";

describe("ruby.toS", () => {
  it("renders nil-ish values as empty strings", () => {
    expect(ruby.toS(null)).toBe("");
    expect(ruby.toS(undefined)).toBe("");
  });

  it("renders booleans and special floats the ruby way", () => {
    expect(ruby.toS(true)).toBe("true");
    expect(ruby.toS(NaN)).toBe("NaN");
    expect(ruby.toS(Infinity)).toBe("Infinity");
  });
});

describe("ruby.inspect", () => {
  it("quotes strings and renders nil", () => {
    expect(ruby.inspect("hi")).toBe('"hi"');
    expect(ruby.inspect(null)).toBe("nil");
  });

  it("renders Maps as hashes with arbitrary keys", () => {
    expect(ruby.inspect(new Map([[1, "a"]]))).toBe('{1 => "a"}');
  });
});

describe("ruby.puts", () => {
  it("writes each argument on its own line", () => {
    expect(capture(() => ruby.puts("a", "b"))).toBe("a\nb\n");
  });

  it("flattens arrays, one element per line", () => {
    expect(capture(() => ruby.puts([1, [2, 3], 4]))).toBe("1\n2\n3\n4\n");
  });

  it("does not double a trailing newline", () => {
    expect(capture(() => ruby.puts("x\n"))).toBe("x\n");
  });

  it("prints a blank line for no args and for nil", () => {
    expect(capture(() => ruby.puts())).toBe("\n");
    expect(capture(() => ruby.puts(null))).toBe("\n");
  });
});

describe("ruby.print", () => {
  it("concatenates with no separator or newline", () => {
    expect(capture(() => ruby.print("a", 1, "b"))).toBe("a1b");
  });
});

describe("ruby.p", () => {
  it("writes the inspect form and returns the value", () => {
    let returned: unknown;
    const out = capture(() => {
      returned = ruby.p("hi");
    });
    expect(out).toBe('"hi"\n');
    expect(returned).toBe("hi");
  });

  it("inspects arrays and hashes", () => {
    expect(capture(() => ruby.p([1, "a", null]))).toBe('[1, "a", nil]\n');
    expect(capture(() => ruby.p({ a: 1 }))).toBe('{"a" => 1}\n');
  });

  it("returns the array of args when given several", () => {
    let returned: unknown;
    capture(() => {
      returned = ruby.p(1, 2, 3);
    });
    expect(returned).toEqual([1, 2, 3]);
  });

  it("prints nothing and returns null with no args", () => {
    let returned: unknown;
    const out = capture(() => {
      returned = ruby.p();
    });
    expect(out).toBe("");
    expect(returned).toBeNull();
  });
});

describe("ruby.pp", () => {
  it("stays on one line when it fits, returning the value", () => {
    let returned: unknown;
    const out = capture(() => {
      returned = ruby.pp([1, 2]);
    });
    expect(out).toBe("[1, 2]\n");
    expect(returned).toEqual([1, 2]);
  });

  it("breaks long hashes across lines", () => {
    const data = {
      alpha: 11111,
      beta: 22222,
      gamma: 33333,
      delta: 44444,
      epsilon: 55555,
    };
    expect(capture(() => ruby.pp(data))).toBe(
      '{"alpha" => 11111,\n "beta" => 22222,\n "gamma" => 33333,\n "delta" => 44444,\n "epsilon" => 55555}\n'
    );
  });
});

describe("ruby.printf", () => {
  it("formats with C-style specifiers", () => {
    expect(capture(() => ruby.printf("%05.2f\n", 3.14159))).toBe("03.14\n");
  });
});

describe("ruby.sprintf / format", () => {
  it("returns the formatted string without printing", () => {
    let result = "";
    const out = capture(() => {
      result = ruby.sprintf("%d!", 7);
    });
    expect(result).toBe("7!");
    expect(out).toBe("");
  });

  it("exposes format as an alias of sprintf", () => {
    expect(ruby.format).toBe(ruby.sprintf);
    expect(ruby.format("%s", "x")).toBe("x");
  });
});

describe("ruby.warn", () => {
  it("writes to stderr, one message per line, leaving stdout empty", () => {
    expect(captureErr(() => ruby.warn("a", "b"))).toBe("a\nb\n");
    expect(capture(() => ruby.warn("a"))).toBe("");
  });
});

describe("ruby.putc", () => {
  it("writes one character and returns its argument unchanged", () => {
    let returned: unknown;
    const out = capture(() => {
      returned = ruby.putc(65);
    });
    expect(out).toBe("A");
    expect(returned).toBe(65);
  });

  it("writes only the first character of a string", () => {
    let returned: unknown;
    const out = capture(() => {
      returned = ruby.putc("xyz");
    });
    expect(out).toBe("x");
    expect(returned).toBe("xyz");
  });
});

describe("ruby constants", () => {
  it("exposes nil / end / _ / Float as named exports", () => {
    expect(nil).toBeNull();
    expect(end).toBeNull();
    expect(_).toBeUndefined();
    expect(Float.NAN).toBeNaN();
    expect(Float.INFINITY).toBe(Infinity);
    expect(ruby.nil).toBeNull();
  });

  it("renders them through puts / p like Ruby would", () => {
    expect(capture(() => ruby.puts(nil))).toBe("\n");
    expect(capture(() => ruby.p(nil))).toBe("nil\n");
  });
});
