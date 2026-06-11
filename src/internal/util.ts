// Helpers shared by the language emulations.

/** Whether `v` is an object literal (a dict/hash in most languages). */
export function isPlainObject(v: unknown): v is Record<string, unknown> {
  if (typeof v !== "object" || v === null) return false;
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}

/** UTF-8 byte length of a string. */
export function byteLength(s: string): number {
  return new TextEncoder().encode(s).length;
}

/** Wraps `s` in `quote`, escaping backslashes, the quote, and \n \t \r. */
export function quoteString(s: string, quote: '"' | "'"): string {
  const escaped = s
    .replace(/\\/g, "\\\\")
    .replace(new RegExp(quote, "g"), "\\" + quote)
    .replace(/\n/g, "\\n")
    .replace(/\t/g, "\\t")
    .replace(/\r/g, "\\r");
  return quote + escaped + quote;
}

/** Language-specific knobs for {@link prettyFormat}. */
export interface PrettyConfig {
  /** Single-line form of a value (Python `repr`, Ruby `inspect`). */
  flat: (v: unknown) => string;
  /** Separator between a key and its value (`": "` / `" => "`). */
  keySep: string;
  /** Whether `Set`s count as breakable collections (Python). */
  sets?: boolean;
}

function isCollection(v: unknown, cfg: PrettyConfig): boolean {
  return (
    Array.isArray(v) ||
    v instanceof Map ||
    (!!cfg.sets && v instanceof Set) ||
    isPlainObject(v)
  );
}

/**
 * Pretty-printer behind Python's `pprint` and Ruby's `pp`: keeps a value on one
 * line while it fits `width`, else breaks collections one item per line, aligned
 * under the opening bracket.
 */
export function prettyFormat(
  value: unknown,
  width: number,
  cfg: PrettyConfig,
  col = 0
): string {
  const flat = cfg.flat(value);
  if (!isCollection(value, cfg) || col + flat.length <= width) return flat;

  const inner = col + 1;
  const joiner = ",\n" + " ".repeat(inner);
  const item = (v: unknown): string => prettyFormat(v, width, cfg, inner);

  if (Array.isArray(value)) return `[${value.map(item).join(joiner)}]`;
  if (value instanceof Set) return `{${[...value].map(item).join(joiner)}}`;

  const entries =
    value instanceof Map
      ? [...value]
      : Object.entries(value as Record<string, unknown>);
  const pairs = entries.map(([k, v]) => {
    const prefix = cfg.flat(k) + cfg.keySep;
    return prefix + prettyFormat(v, width, cfg, inner + prefix.length);
  });
  return `{${pairs.join(joiner)}}`;
}
