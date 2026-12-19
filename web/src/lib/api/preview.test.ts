import { describe, expect, it } from "vitest";
import { previewPayload } from "./preview";

describe("previewPayload", () => {
  it("keeps objects and short lists unchanged", () => {
    expect(previewPayload({ a: 1 })).toEqual({ value: { a: 1 } });
    expect(previewPayload([1, 2])).toEqual({ value: [1, 2] });
  });

  it("shortens long lists and reports the counts", () => {
    expect(previewPayload([1, 2, 3, 4, 5], 2)).toEqual({ value: [1, 2], shown: 2, total: 5 });
  });
});
