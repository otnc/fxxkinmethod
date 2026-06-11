// Output helpers. We use `process.stdout.write`, not `console.log`, so emulations
// control separators and trailing newlines exactly. Without `process` (e.g. a
// browser bundle) we fall back to `console`, buffering partial lines.

type Stream = "stdout" | "stderr";

const hasProcessStream = (s: Stream): boolean =>
  typeof process !== "undefined" && typeof process[s]?.write === "function";

const buffers: Record<Stream, string> = { stdout: "", stderr: "" };

function consoleFallback(stream: Stream, text: string): void {
  buffers[stream] += text;
  const log = stream === "stderr" ? console.error : console.log;
  let idx: number;
  while ((idx = buffers[stream].indexOf("\n")) !== -1) {
    log(buffers[stream].slice(0, idx));
    buffers[stream] = buffers[stream].slice(idx + 1);
  }
}

function writeTo(stream: Stream, text: string): void {
  if (hasProcessStream(stream)) {
    process[stream].write(text);
  } else {
    consoleFallback(stream, text);
  }
}

export const stdout = (text: string): void => writeTo("stdout", text);
export const stderr = (text: string): void => writeTo("stderr", text);
