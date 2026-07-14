import { stdout, stderr } from "../internal/write.js";
import { byteLength, isPlainObject } from "../internal/util.js";

// Go-flavoured console output mirroring the fmt package: Print, Println, Printf,
// and the Sprint*/Fprint* families.

/** The `%v` (default) representation of a value. */
export function format(value: unknown): string {
  switch (typeof value) {
    case "string":
      return value;
    case "boolean":
      return value ? "true" : "false";
    case "number":
      if (Number.isNaN(value)) return "NaN";
      if (value === Infinity) return "+Inf";
      if (value === -Infinity) return "-Inf";
      return String(value);
    case "undefined":
      return "<nil>";
    case "object": {
      if (value === null) return "<nil>";
      if (Array.isArray(value)) return `[${value.map(format).join(" ")}]`;
      if (value instanceof Map)
        return `map[${[...value.entries()]
          .map(([k, v]) => `${format(k)}:${format(v)}`)
          .join(" ")}]`;
      if (isPlainObject(value))
        return `map[${Object.keys(value)
          .sort()
          .map((k) => `${k}:${format(value[k])}`)
          .join(" ")}]`;
      return String(value);
    }
    default:
      return String(value);
  }
}

const isStringy = (v: unknown): boolean => typeof v === "string";

function pad(
  body: string,
  width: number,
  left: boolean,
  zero: boolean
): string {
  if (!width || body.length >= width) return body;
  const fill = width - body.length;
  if (left) return body + " ".repeat(fill);
  if (zero) {
    // Zeros go after any leading sign, e.g. `%05d` of -42 is "-0042".
    const m = /^([+\- ]?)([\s\S]*)$/.exec(body);
    return (m?.[1] ?? "") + "0".repeat(fill) + (m?.[2] ?? body);
  }
  return " ".repeat(fill) + body;
}

// `+` forces a sign on positive numbers, ` ` reserves a space for it.
// Negative numbers already carry their "-" from JS's own conversion.
function signPrefix(n: number, flags: string): string {
  if (n < 0) return "";
  if (flags.includes("+")) return "+";
  if (flags.includes(" ")) return " ";
  return "";
}

const GO_SPEC = /%([-+ 0#]*)(\d+)?(?:\.(\d+))?([vdsqtfgGeExXobc%])/g;

/** `fmt.Sprintf` — formats according to a Go-style format string. */
export function Sprintf(formatStr: string, ...args: unknown[]): string {
  let i = 0;
  return formatStr.replace(
    GO_SPEC,
    (
      _m,
      flags: string,
      rawWidth: string | undefined,
      rawPrec: string | undefined,
      verb: string
    ) => {
      if (verb === "%") return "%";
      const width = rawWidth ? parseInt(rawWidth, 10) : 0;
      const prec = rawPrec !== undefined ? parseInt(rawPrec, 10) : undefined;
      const arg = args[i++];
      const num = typeof arg === "number" ? arg : Number(arg);

      let body: string;
      switch (verb) {
        case "d":
          body = signPrefix(num, flags) + String(Math.trunc(num));
          break;
        case "t":
          body = arg ? "true" : "false";
          break;
        case "q":
          body = JSON.stringify(String(arg ?? ""));
          break;
        case "f":
          body = signPrefix(num, flags) + num.toFixed(prec ?? 6);
          break;
        case "e":
          body = signPrefix(num, flags) + num.toExponential(prec ?? 6);
          break;
        case "g":
        case "G": {
          const s = prec !== undefined ? num.toPrecision(prec) : String(num);
          body = signPrefix(num, flags) + (verb === "G" ? s.toUpperCase() : s);
          break;
        }
        case "x":
          body = signPrefix(num, flags) + Math.trunc(num).toString(16);
          break;
        case "X":
          body =
            signPrefix(num, flags) +
            Math.trunc(num).toString(16).toUpperCase();
          break;
        case "o":
          body = signPrefix(num, flags) + Math.trunc(num).toString(8);
          break;
        case "b":
          body = signPrefix(num, flags) + Math.trunc(num).toString(2);
          break;
        case "c":
          body = String.fromCodePoint(Math.trunc(num));
          break;
        case "s": {
          body = format(arg);
          if (prec !== undefined) body = body.slice(0, prec);
          break;
        }
        case "v":
        default: {
          body = format(arg);
          if (prec !== undefined && typeof arg === "string")
            body = body.slice(0, prec);
          break;
        }
      }
      return pad(body, width, flags.includes("-"), flags.includes("0"));
    }
  );
}

/** `fmt.Sprint` — a space is added between operands only when neither is a string. */
export function Sprint(...args: unknown[]): string {
  let text = "";
  for (let n = 0; n < args.length; n++) {
    if (n > 0 && !isStringy(args[n - 1]) && !isStringy(args[n])) text += " ";
    text += format(args[n]);
  }
  return text;
}

/** `fmt.Sprintln` — operands separated by spaces, newline appended. */
export function Sprintln(...args: unknown[]): string {
  return args.map(format).join(" ") + "\n";
}

/** A destination for `Fprint*`, like `os.Stdout` / `os.Stderr`. */
export interface Writer {
  write(s: string): void;
}

export const Stdout: Writer = { write: stdout };
export const Stderr: Writer = { write: stderr };

function writeTo(w: Writer, text: string): number {
  w.write(text);
  return byteLength(text);
}

/** `fmt.Fprint` — writes `Sprint(...)` to `w`; returns bytes written. */
export function Fprint(w: Writer, ...args: unknown[]): number {
  return writeTo(w, Sprint(...args));
}

/** `fmt.Fprintln` — writes `Sprintln(...)` to `w`; returns bytes written. */
export function Fprintln(w: Writer, ...args: unknown[]): number {
  return writeTo(w, Sprintln(...args));
}

/** `fmt.Fprintf` — writes `Sprintf(...)` to `w`; returns bytes written. */
export function Fprintf(
  w: Writer,
  formatStr: string,
  ...args: unknown[]
): number {
  return writeTo(w, Sprintf(formatStr, ...args));
}

/** `fmt.Print` — `Fprint` to stdout. */
export function Print(...args: unknown[]): number {
  return Fprint(Stdout, ...args);
}

/** `fmt.Println` — `Fprintln` to stdout. */
export function Println(...args: unknown[]): number {
  return Fprintln(Stdout, ...args);
}

/** `fmt.Printf` — `Fprintf` to stdout. */
export function Printf(formatStr: string, ...args: unknown[]): number {
  return Fprintf(Stdout, formatStr, ...args);
}

export const nil = null;
export const _ = undefined;
/** A sliver of `math`: `NaN()` and `Inf(sign)`. */
export const math = {
  NaN: (): number => NaN,
  Inf: (sign: number): number => (sign >= 0 ? Infinity : -Infinity),
} as const;

export const go = {
  Print,
  Println,
  Printf,
  Sprint,
  Sprintln,
  Sprintf,
  Fprint,
  Fprintln,
  Fprintf,
  Stdout,
  Stderr,
  format,
  nil,
  _,
  math,
};
