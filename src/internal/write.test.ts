import { describe, it, expect, vi } from "vitest";
import { stdout, stderr } from "./write.js";

describe("console fallback (when `process` is unavailable)", () => {
  it("buffers partial lines and flushes complete ones via console", () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("process", undefined);
    try {
      stdout("hel");
      stdout("lo\nwor");
      stdout("ld\n");
      stderr("oops\n");
    } finally {
      vi.unstubAllGlobals();
    }
    expect(log.mock.calls).toEqual([["hello"], ["world"]]);
    expect(error.mock.calls).toEqual([["oops"]]);
    log.mockRestore();
    error.mockRestore();
  });
});
