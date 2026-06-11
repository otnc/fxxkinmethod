import {
  stdout as writeStdout,
  stderr as writeStderr,
} from "../internal/write.js";
import { sprintf as cSprintf } from "../internal/sprintf.js";

// C-flavoured console output from <stdio.h>. As in C, the plain functions are
// the stdout shorthands of their f*-prefixed counterparts.

/** A `FILE *` stream; the standard ones are exported as `stdout` / `stderr`. */
export interface FileStream {
  write(s: string): void;
}

export const stdout: FileStream = { write: writeStdout };
export const stderr: FileStream = { write: writeStderr };

/** `sprintf` — returns the formatted string (C writes into a buffer; we can't). */
export function sprintf(format: string, ...args: unknown[]): string {
  return cSprintf(format, args);
}

/** `snprintf` — `sprintf` truncated to at most `n - 1` characters. */
export function snprintf(
  n: number,
  format: string,
  ...args: unknown[]
): string {
  return cSprintf(format, args).slice(0, Math.max(0, n - 1));
}

/** `fprintf` — formatted output to a stream; returns characters written. */
export function fprintf(
  stream: FileStream,
  format: string,
  ...args: unknown[]
): number {
  const text = cSprintf(format, args);
  stream.write(text);
  return text.length;
}

/** `fputs` — writes the string to a stream, no trailing newline. */
export function fputs(s: string, stream: FileStream): number {
  const text = String(s);
  stream.write(text);
  return text.length;
}

/** `fputc` — writes one character (char code or string) to a stream. */
export function fputc(ch: number | string, stream: FileStream): number {
  const code = typeof ch === "number" ? ch : (ch.codePointAt(0) ?? 0);
  stream.write(String.fromCodePoint(code));
  return code;
}

/** `printf` — `fprintf` to stdout. */
export function printf(format: string, ...args: unknown[]): number {
  return fprintf(stdout, format, ...args);
}

/** `puts` — writes the string to stdout followed by a newline. */
export function puts(s: string): number {
  return fputs(String(s) + "\n", stdout);
}

/** `putchar` — `fputc` to stdout. */
export function putchar(ch: number | string): number {
  return fputc(ch, stdout);
}

/** `perror` — writes `s` to stderr with a newline (errno is not modelled). */
export function perror(s: string): void {
  writeStderr(String(s) + "\n");
}

export const NULL = null;
export const EOF = -1;
export const NAN = NaN;
export const INFINITY = Infinity;

export const c = {
  printf,
  fprintf,
  sprintf,
  snprintf,
  puts,
  fputs,
  putchar,
  fputc,
  perror,
  stdout,
  stderr,
  NULL,
  EOF,
  NAN,
  INFINITY,
};
