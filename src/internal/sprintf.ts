// C-style printf formatter, shared by the C and Ruby emulations.
// Conversions: d i u o x X e E f g G s c b %  Flags: - + (space) 0 #
// Width / precision, including `*` (read from the argument list).

const SPEC = /%([-+ 0#]*)(\d+|\*)?(?:\.(\d+|\*))?([diouxXeEfgGscb%])/g;

interface Flags {
  left: boolean;
  zero: boolean;
  plus: boolean;
  space: boolean;
  alt: boolean;
}

function parseFlags(raw: string): Flags {
  return {
    left: raw.includes("-"),
    zero: raw.includes("0"),
    plus: raw.includes("+"),
    space: raw.includes(" "),
    alt: raw.includes("#"),
  };
}

function pad(
  body: string,
  width: number,
  flags: Flags,
  isNumeric: boolean
): string {
  if (body.length >= width) return body;
  const fill = width - body.length;
  if (flags.left) return body + " ".repeat(fill);
  if (flags.zero && isNumeric && !flags.alt) {
    // Pad zeros after any leading sign / radix prefix.
    const m = /^([+\- ]?(?:0[xXbo])?)(.*)$/.exec(body);
    const prefix = m?.[1] ?? "";
    const rest = m?.[2] ?? body;
    return prefix + "0".repeat(fill) + rest;
  }
  return " ".repeat(fill) + body;
}

function signOf(n: number, flags: Flags): string {
  if (n < 0) return "-";
  if (flags.plus) return "+";
  if (flags.space) return " ";
  return "";
}

function toInt(arg: unknown): number {
  const n = typeof arg === "number" ? arg : Number(arg);
  return Number.isFinite(n) ? Math.trunc(n) : 0;
}

function formatInt(
  arg: unknown,
  radix: number,
  flags: Flags,
  upper: boolean,
  prefix: string
): string {
  const n = toInt(arg);
  const sign = signOf(n, flags);
  let digits = Math.abs(n).toString(radix);
  if (upper) digits = digits.toUpperCase();
  const radixPrefix = flags.alt && n !== 0 ? prefix : "";
  return sign + radixPrefix + digits;
}

function formatFloat(arg: unknown, precision: number, spec: string): string {
  const n = typeof arg === "number" ? arg : Number(arg);
  if (!Number.isFinite(n)) return Number.isNaN(n) ? "nan" : "inf";
  switch (spec.toLowerCase()) {
    case "f":
      return Math.abs(n).toFixed(precision);
    case "e": {
      // JS prints single-digit exponents (`e+4`); C and Ruby pad to two (`e+04`).
      const s = Math.abs(n)
        .toExponential(precision)
        .replace(/e([+-])(\d)$/, "e$10$2");
      return spec === "E" ? s.toUpperCase() : s;
    }
    case "g": {
      const p = precision === 0 ? 1 : precision;
      const s = Math.abs(n).toPrecision(p);
      // %g strips trailing zeros unless the '#' flag is set (handled by caller).
      const trimmed = s.includes(".") ? s.replace(/\.?0+$/, "") : s;
      const out = trimmed.replace(/e([+-])(\d)$/, "e$10$2");
      return spec === "G" ? out.toUpperCase() : out;
    }
    default:
      return String(n);
  }
}

export function sprintf(format: string, args: readonly unknown[]): string {
  let i = 0;
  const next = (): unknown => args[i++];

  return format.replace(
    SPEC,
    (
      _match,
      rawFlags: string,
      rawWidth: string | undefined,
      rawPrec: string | undefined,
      spec: string
    ) => {
      if (spec === "%") return "%";

      const flags = parseFlags(rawFlags ?? "");
      const width =
        rawWidth === "*"
          ? toInt(next())
          : rawWidth
            ? parseInt(rawWidth, 10)
            : 0;
      const precision =
        rawPrec === "*"
          ? toInt(next())
          : rawPrec !== undefined
            ? parseInt(rawPrec, 10)
            : undefined;

      let body: string;
      let numeric = false;

      switch (spec) {
        case "d":
        case "i":
        case "u":
          body = formatInt(next(), 10, flags, false, "");
          numeric = true;
          break;
        case "o":
          body = formatInt(next(), 8, flags, false, "0");
          numeric = true;
          break;
        case "x":
          body = formatInt(next(), 16, flags, false, "0x");
          numeric = true;
          break;
        case "X":
          body = formatInt(next(), 16, flags, true, "0X");
          numeric = true;
          break;
        case "b":
          body = formatInt(next(), 2, flags, false, "0b");
          numeric = true;
          break;
        case "f":
        case "e":
        case "E":
        case "g":
        case "G": {
          const arg = next();
          const n = typeof arg === "number" ? arg : Number(arg);
          const prec = precision ?? 6;
          body = signOf(n, flags) + formatFloat(arg, prec, spec);
          numeric = true;
          break;
        }
        case "c": {
          const arg = next();
          body =
            typeof arg === "number"
              ? String.fromCodePoint(arg)
              : String(arg).charAt(0);
          break;
        }
        case "s":
        default: {
          body = String(next() ?? "");
          if (precision !== undefined) body = body.slice(0, precision);
          break;
        }
      }

      return pad(body, width, flags, numeric);
    }
  );
}
