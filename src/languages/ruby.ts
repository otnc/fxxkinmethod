import { stdout, stderr } from "../internal/write.js";
import { sprintf as cSprintf } from "../internal/sprintf.js";
import { isPlainObject, prettyFormat, quoteString } from "../internal/util.js";

// Ruby-flavoured console output: puts, print, p, pp, printf, sprintf/format,
// warn, putc.

/** `Object#to_s` — the plain string form. */
export function toS(value: unknown): string {
  switch (typeof value) {
    case "string":
      return value;
    case "boolean":
      return value ? "true" : "false";
    case "number":
      if (Number.isNaN(value)) return "NaN";
      if (value === Infinity) return "Infinity";
      if (value === -Infinity) return "-Infinity";
      return String(value);
    case "undefined":
      return "";
    case "object":
      if (value === null) return "";
      return inspect(value);
    default:
      return String(value);
  }
}

/** `Object#inspect` — the developer-facing form (`p` uses this). */
export function inspect(value: unknown): string {
  switch (typeof value) {
    case "string":
      return quoteString(value, '"');
    case "undefined":
      return "nil";
    case "object": {
      if (value === null) return "nil";
      if (Array.isArray(value)) return `[${value.map(inspect).join(", ")}]`;
      if (value instanceof Map)
        return `{${[...value].map(([k, v]) => `${inspect(k)} => ${inspect(v)}`).join(", ")}}`;
      if (isPlainObject(value))
        return `{${Object.entries(value)
          .map(([k, v]) => `${quoteString(k, '"')} => ${inspect(v)}`)
          .join(", ")}}`;
      return String(value);
    }
    default:
      return toS(value);
  }
}

const asLine = (s: string): string => (s.endsWith("\n") ? s : s + "\n");

function collectPuts(value: unknown, out: string[]): void {
  if (Array.isArray(value)) {
    if (value.length === 0) out.push("\n");
    else for (const el of value) collectPuts(el, out);
    return;
  }
  out.push(asLine(toS(value)));
}

/** `puts` — writes each argument on its own line, flattening arrays. */
export function puts(...args: unknown[]): null {
  if (args.length === 0) {
    stdout("\n");
    return null;
  }
  const out: string[] = [];
  for (const arg of args) collectPuts(arg, out);
  stdout(out.join(""));
  return null;
}

/** `print` — concatenates arguments, no separator, no trailing newline. */
export function print(...args: unknown[]): null {
  stdout(args.map(toS).join(""));
  return null;
}

// One value as-is, several as an array, none as nil. (`p`/`pp` return this.)
function passThrough(args: unknown[]): unknown {
  if (args.length === 0) return null;
  return args.length === 1 ? args[0] : args;
}

/** `p` — writes the inspect form of each argument; returns the argument(s). */
export function p<T>(arg: T): T;
export function p(): null;
export function p(...args: unknown[]): unknown;
export function p(...args: unknown[]): unknown {
  if (args.length > 0) stdout(args.map(inspect).join("\n") + "\n");
  return passThrough(args);
}

const PRETTY = { flat: inspect, keySep: " => " } as const;

/** `pp` — like `p`, but pretty-prints long structures across lines. */
export function pp<T>(arg: T): T;
export function pp(): null;
export function pp(...args: unknown[]): unknown;
export function pp(...args: unknown[]): unknown {
  if (args.length > 0)
    stdout(args.map((v) => prettyFormat(v, 79, PRETTY)).join("\n") + "\n");
  return passThrough(args);
}

/** `printf` — C-style formatted output (no implicit newline). */
export function printf(format: string, ...args: unknown[]): null {
  stdout(cSprintf(format, args));
  return null;
}

/** `sprintf` / `format` — C-style formatting that returns the string. */
export function sprintf(format: string, ...args: unknown[]): string {
  return cSprintf(format, args);
}

export { sprintf as format };

/** `warn` — writes each message on its own line to stderr. */
export function warn(...args: unknown[]): null {
  if (args.length > 0) stderr(args.map((a) => asLine(toS(a))).join(""));
  return null;
}

/** `putc` — writes a single character; returns its argument. */
export function putc(ch: number | string): number | string {
  stdout(
    typeof ch === "number"
      ? String.fromCodePoint(ch & 0xff)
      : String(ch).charAt(0)
  );
  return ch;
}

export const nil = null;
/** Ruby's `end` keyword — import it and close your blocks in style. */
export const end = null;
export const _ = undefined;
export const Float = { NAN: NaN, INFINITY: Infinity } as const;

export const ruby = {
  puts,
  print,
  p,
  pp,
  printf,
  sprintf,
  format: sprintf,
  warn,
  putc,
  toS,
  inspect,
  nil,
  end,
  _,
  Float,
};
