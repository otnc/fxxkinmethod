import { stdout, stderr } from "../internal/write.js";
import { isPlainObject, prettyFormat, quoteString } from "../internal/util.js";

// Python-flavoured console output: print, pprint/pformat, str, repr.

export interface PrintOptions {
  /** Inserted between objects. Default `" "`. */
  sep?: string;
  /** Appended after the last object. Default `"\n"`. */
  end?: string;
  /** Destination stream (`file=sys.stderr`). Default `"stdout"`. */
  file?: "stdout" | "stderr";
}

function isPrintOptions(v: unknown): v is PrintOptions {
  return isPlainObject(v) && ("sep" in v || "end" in v || "file" in v);
}

const streamFor = (file: PrintOptions["file"]): ((s: string) => void) =>
  file === "stderr" ? stderr : stdout;

/** `str()` — human-readable form. */
export function str(value: unknown): string {
  if (typeof value === "string") return value;
  return repr(value, true);
}

/** `repr()` — the form shown inside containers / the REPL. */
export function repr(value: unknown, topLevel = false): string {
  if (value === Ellipsis) return "Ellipsis";
  switch (typeof value) {
    case "string":
      return reprStr(value);
    case "boolean":
      return value ? "True" : "False";
    case "number":
      if (Number.isNaN(value)) return "nan";
      if (value === Infinity) return "inf";
      if (value === -Infinity) return "-inf";
      return String(value);
    case "undefined":
      return "None";
    case "function":
      return `<function ${value.name || "<lambda>"}>`;
    case "object": {
      if (value === null) return "None";
      if (Array.isArray(value))
        return `[${value.map((v) => repr(v)).join(", ")}]`;
      if (value instanceof Map)
        return `{${[...value].map(([k, v]) => `${repr(k)}: ${repr(v)}`).join(", ")}}`;
      if (value instanceof Set)
        return `{${[...value].map((v) => repr(v)).join(", ")}}`;
      if (isPlainObject(value))
        return `{${Object.entries(value)
          .map(([k, v]) => `${reprStr(k)}: ${repr(v)}`)
          .join(", ")}}`;
      return topLevel
        ? String(value)
        : `<object ${value.constructor?.name ?? "object"}>`;
    }
    default:
      return String(value);
  }
}

// Single quotes, switching to double when that avoids escaping.
function reprStr(s: string): string {
  const quote = s.includes("'") && !s.includes('"') ? '"' : "'";
  return quoteString(s, quote);
}

/** `print` — joins args with `sep` and ends with `end`. */
export function print(...args: unknown[]): void {
  const opts: PrintOptions = isPrintOptions(args[args.length - 1])
    ? (args.pop() as PrintOptions)
    : {};
  streamFor(opts.file)(
    args.map(str).join(opts.sep ?? " ") + (opts.end ?? "\n")
  );
}

const PRETTY = { flat: repr, keySep: ": ", sets: true } as const;

/** `pprint.pformat` — `repr` that wraps collections past `width` columns. */
export function pformat(value: unknown, width = 80): string {
  return prettyFormat(value, width, PRETTY);
}

/** `pprint.pprint` — pretty-prints `value` with a trailing newline. */
export function pprint(
  value: unknown,
  opts: { width?: number; file?: PrintOptions["file"] } = {}
): void {
  streamFor(opts.file)(pformat(value, opts.width ?? 80) + "\n");
}

export const True = true;
export const False = false;
export const None = null;
/** Python's `...` singleton; `print(Ellipsis)` prints `Ellipsis`. */
export const Ellipsis: unique symbol = Symbol("Ellipsis");
/** A sliver of `math`: `nan` and `inf`. */
export const math = { nan: NaN, inf: Infinity } as const;

export const python = {
  print,
  str,
  repr,
  pprint,
  pformat,
  True,
  False,
  None,
  Ellipsis,
  math,
};
