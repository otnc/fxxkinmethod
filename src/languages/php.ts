import { stdout } from "../internal/write.js";
import { sprintf as cSprintf } from "../internal/sprintf.js";
import { byteLength, isPlainObject } from "../internal/util.js";

// PHP-flavoured console output: echo, print, printf/sprintf, vprintf/vsprintf,
// print_r, var_dump, var_export.

// A JS array or object literal maps to a PHP array; a class instance to an object.
function isPhpArray(v: unknown): v is Record<string, unknown> | unknown[] {
  return Array.isArray(v) || isPlainObject(v);
}

function isContainer(v: unknown): v is Record<string, unknown> | unknown[] {
  return typeof v === "object" && v !== null;
}

function entriesOf(
  v: Record<string, unknown> | unknown[]
): [string, unknown][] {
  return Array.isArray(v)
    ? v.map((val, i) => [String(i), val])
    : Object.entries(v);
}

function className(v: object): string {
  return v.constructor?.name && v.constructor.name !== "Object"
    ? v.constructor.name
    : "stdClass";
}

/** PHP's string cast, as used by `echo` / `print`. */
export function toStr(value: unknown): string {
  switch (typeof value) {
    case "string":
      return value;
    case "boolean":
      return value ? "1" : "";
    case "number":
      if (Number.isNaN(value)) return "NAN";
      if (value === Infinity) return "INF";
      if (value === -Infinity) return "-INF";
      return String(value);
    case "undefined":
      return "";
    case "object":
      if (value === null) return "";
      return Array.isArray(value) ? "Array" : "Object";
    default:
      return String(value);
  }
}

/** `echo` — outputs its arguments, no separator, no newline. */
export function echo(...args: unknown[]): void {
  stdout(args.map(toStr).join(""));
}

/** `print` — like `echo` but takes one argument and returns 1. */
export function print(value: unknown): 1 {
  stdout(toStr(value));
  return 1;
}

/** `sprintf` — returns a formatted string. */
export function sprintf(format: string, ...args: unknown[]): string {
  return cSprintf(format, args);
}

/** `vsprintf` — `sprintf` with arguments in an array. */
export function vsprintf(format: string, args: readonly unknown[]): string {
  return cSprintf(format, args);
}

/** `printf` — writes a formatted string; returns its length. */
export function printf(format: string, ...args: unknown[]): number {
  return vprintf(format, args);
}

/** `vprintf` — `printf` with arguments in an array. */
export function vprintf(format: string, args: readonly unknown[]): number {
  const text = cSprintf(format, args);
  stdout(text);
  return text.length;
}

function printRInner(value: unknown, indent: number): string {
  if (!isContainer(value)) return toStr(value);
  const pad = " ".repeat(indent);
  const header = isPhpArray(value) ? "Array" : `${className(value)} Object`;
  let out = `${header}\n${pad}(\n`;
  for (const [k, v] of entriesOf(value)) {
    out += `${pad}    [${k}] => ${printRInner(v, indent + 8)}\n`;
  }
  return out + `${pad})\n`;
}

/** `print_r` — structure dump. Pass `true` to return instead of print. */
export function print_r(value: unknown, ret?: false): true;
export function print_r(value: unknown, ret: true): string;
export function print_r(value: unknown, ret = false): true | string {
  const text = printRInner(value, 0);
  if (ret) return text;
  stdout(text);
  return true;
}

function varDumpInner(value: unknown, indent: number): string {
  const pad = "  ".repeat(indent);
  switch (typeof value) {
    case "string":
      return `string(${byteLength(value)}) "${value}"\n`;
    case "boolean":
      return `bool(${value})\n`;
    case "number":
      return Number.isInteger(value) ? `int(${value})\n` : `float(${value})\n`;
    case "bigint":
      return `int(${value})\n`;
    case "object": {
      if (!isContainer(value)) return "NULL\n";
      const entries = entriesOf(value);
      const isArray = Array.isArray(value);
      const header = isPhpArray(value)
        ? `array(${entries.length})`
        : `object(${className(value)})#1 (${entries.length})`;
      let out = `${header} {\n`;
      for (const [k, v] of entries) {
        const key = isArray && /^\d+$/.test(k) ? `[${k}]` : `["${k}"]`;
        out += `${pad}  ${key}=>\n${pad}  ${varDumpInner(v, indent + 1)}`;
      }
      return out + `${pad}}\n`;
    }
    default:
      return "NULL\n";
  }
}

/** `var_dump` — dumps type and value of each argument. */
export function var_dump(...args: unknown[]): void {
  stdout(args.map((a) => varDumpInner(a, 0)).join(""));
}

function exportScalar(value: unknown): string {
  switch (typeof value) {
    case "string":
      return "'" + value.replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";
    case "boolean":
      return value ? "true" : "false";
    case "number":
      if (Number.isNaN(value)) return "NAN";
      if (value === Infinity) return "INF";
      if (value === -Infinity) return "-INF";
      return String(value);
    case "bigint":
      return String(value);
    default:
      return "NULL";
  }
}

function varExportInner(value: unknown, indent: number): string {
  if (!isContainer(value)) return exportScalar(value);
  const pad = " ".repeat(indent);
  const inner = " ".repeat(indent + 2);
  const [open, close] = isPhpArray(value)
    ? ["array (\n", `${pad})`]
    : [`\\${className(value)}::__set_state(array(\n`, `${pad}))`];
  let out = open;
  for (const [k, v] of entriesOf(value)) {
    const key =
      Array.isArray(value) && /^\d+$/.test(k)
        ? k
        : "'" + k.replace(/'/g, "\\'") + "'";
    const rendered = varExportInner(v, indent + 2);
    out += isContainer(v)
      ? `${inner}${key} => \n${inner}${rendered},\n`
      : `${inner}${key} => ${rendered},\n`;
  }
  return out + close;
}

/** `var_export` — a parsable PHP representation. Pass `true` to return it. */
export function var_export(value: unknown, ret?: false): null;
export function var_export(value: unknown, ret: true): string;
export function var_export(value: unknown, ret = false): null | string {
  const text = varExportInner(value, 0);
  if (ret) return text;
  stdout(text);
  return null;
}

// Modern PHP prefers lowercase true/false/null, which JS already has.
export const NAN = NaN;
export const INF = Infinity;
/** Platform end-of-line sequence. */
export const PHP_EOL =
  typeof process !== "undefined" && process.platform === "win32"
    ? "\r\n"
    : "\n";

export const php = {
  echo,
  print,
  printf,
  sprintf,
  vprintf,
  vsprintf,
  print_r,
  var_dump,
  var_export,
  toStr,
  NAN,
  INF,
  PHP_EOL,
};
