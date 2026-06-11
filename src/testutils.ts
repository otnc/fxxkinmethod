import { vi } from "vitest";

type StdStream = "stdout" | "stderr";

// Runs `fn` with both std streams mocked (so nothing leaks to the terminal) and
// returns what was written to the requested one. Test-only; never bundled.
function captureStream(stream: StdStream, fn: () => void): string {
  const captured: Record<StdStream, string> = { stdout: "", stderr: "" };
  const spies = (["stdout", "stderr"] as const).map((s) =>
    vi.spyOn(process[s], "write").mockImplementation((chunk: unknown) => {
      captured[s] += typeof chunk === "string" ? chunk : String(chunk);
      return true;
    })
  );
  try {
    fn();
  } finally {
    for (const spy of spies) spy.mockRestore();
  }
  return captured[stream];
}

/** Returns everything `fn` wrote to `process.stdout`. */
export const capture = (fn: () => void): string => captureStream("stdout", fn);

/** Like {@link capture}, but returns what was written to `process.stderr`. */
export const captureErr = (fn: () => void): string =>
  captureStream("stderr", fn);
