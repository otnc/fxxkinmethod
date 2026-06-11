import { describe, it, expect } from "vitest";
import { capture } from "../testutils.js";
import { php, NAN, INF, PHP_EOL } from "./php.js";

describe("php.echo", () => {
  it("concatenates without separators", () => {
    expect(capture(() => php.echo("a", "b", 1))).toBe("ab1");
  });

  it("casts booleans the PHP way (true -> '1', false -> '')", () => {
    expect(capture(() => php.echo(true, false))).toBe("1");
  });

  it("casts special floats to PHP constants", () => {
    expect(capture(() => php.echo(NaN, " ", Infinity))).toBe("NAN INF");
  });
});

describe("php.print", () => {
  it("writes the value and returns 1", () => {
    let returned = 0;
    const out = capture(() => {
      returned = php.print("hi");
    });
    expect(out).toBe("hi");
    expect(returned).toBe(1);
  });
});

describe("php.var_dump", () => {
  it("annotates scalars with their type", () => {
    expect(capture(() => php.var_dump("hi"))).toBe('string(2) "hi"\n');
    expect(capture(() => php.var_dump(42))).toBe("int(42)\n");
    expect(capture(() => php.var_dump(3.5))).toBe("float(3.5)\n");
    expect(capture(() => php.var_dump(true))).toBe("bool(true)\n");
    expect(capture(() => php.var_dump(null))).toBe("NULL\n");
  });

  it("reports byte lengths for multibyte strings", () => {
    expect(capture(() => php.var_dump("héllo"))).toBe('string(6) "héllo"\n');
  });

  it("dumps arrays with indentation", () => {
    expect(capture(() => php.var_dump([1, 2]))).toBe(
      "array(2) {\n  [0]=>\n  int(1)\n  [1]=>\n  int(2)\n}\n"
    );
  });

  it("dumps class instances as objects", () => {
    class Point {
      x = 1;
    }
    expect(capture(() => php.var_dump(new Point()))).toBe(
      'object(Point)#1 (1) {\n  ["x"]=>\n  int(1)\n}\n'
    );
  });
});

describe("php.print_r", () => {
  it("writes and returns true when ret is omitted", () => {
    let returned: unknown;
    const out = capture(() => {
      returned = php.print_r([1]);
    });
    expect(out).toBe("Array\n(\n    [0] => 1\n)\n");
    expect(returned).toBe(true);
  });

  it("renders nested arrays", () => {
    const out = php.print_r({ a: 1, b: [2, 3] }, true);
    expect(out).toBe(
      "Array\n(\n    [a] => 1\n    [b] => Array\n        (\n            [0] => 2\n            [1] => 3\n        )\n\n)\n"
    );
  });

  it("labels class instances with their name", () => {
    class Point {
      x = 1;
    }
    expect(php.print_r(new Point(), true)).toBe(
      "Point Object\n(\n    [x] => 1\n)\n"
    );
  });

  it("returns a scalar unchanged", () => {
    expect(php.print_r(5, true)).toBe("5");
  });
});

describe("php.printf / sprintf", () => {
  it("sprintf returns without printing", () => {
    let result = "";
    const out = capture(() => {
      result = php.sprintf("%s=%d", "x", 7);
    });
    expect(result).toBe("x=7");
    expect(out).toBe("");
  });

  it("printf writes and returns the length", () => {
    let n = 0;
    const out = capture(() => {
      n = php.printf("%04d", 12);
    });
    expect(out).toBe("0012");
    expect(n).toBe(4);
  });

  it("vsprintf / vprintf take an args array", () => {
    expect(php.vsprintf("%s-%s", ["a", "b"])).toBe("a-b");
    expect(capture(() => php.vprintf("%d%d", [1, 2]))).toBe("12");
  });
});

describe("php.var_export", () => {
  it("emits parsable PHP for nested arrays", () => {
    expect(php.var_export({ a: 1, b: [2] }, true)).toBe(
      "array (\n  'a' => 1,\n  'b' => \n  array (\n    0 => 2,\n  ),\n)"
    );
  });

  it("quotes strings and renders scalars", () => {
    expect(php.var_export("hi", true)).toBe("'hi'");
    expect(php.var_export("it's", true)).toBe("'it\\'s'");
    expect(php.var_export(true, true)).toBe("true");
    expect(php.var_export(null, true)).toBe("NULL");
  });

  it("writes and returns null when ret is omitted", () => {
    let returned: unknown = "sentinel";
    const out = capture(() => {
      returned = php.var_export(5);
    });
    expect(out).toBe("5");
    expect(returned).toBeNull();
  });
});

describe("php constants", () => {
  it("exposes NAN / INF / PHP_EOL as named exports", () => {
    expect(NAN).toBeNaN();
    expect(INF).toBe(Infinity);
    expect(["\n", "\r\n"]).toContain(PHP_EOL);
    expect(php.INF).toBe(Infinity);
  });

  it("echoes them the PHP way", () => {
    expect(capture(() => php.echo(NAN, " ", INF))).toBe("NAN INF");
  });
});
