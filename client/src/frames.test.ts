import { describe, expect, it } from "vitest";
import {
  buildMirrorComponents,
  canAddComparisonSelection,
  FRAMES,
  QUESTIONS,
} from "./frames";

describe("Framework Literacy source model", () => {
  it("retains the ten published frames and eight questions", () => {
    expect(FRAMES).toHaveLength(10);
    expect(FRAMES.map((frame) => frame.name)).toContain("Odin");
    expect(QUESTIONS).toHaveLength(8);
  });

  it("allows up to three comparison selections", () => {
    expect(canAddComparisonSelection([])).toBe(true);
    expect(canAddComparisonSelection(["a", "b"])).toBe(true);
    expect(canAddComparisonSelection(["a", "b", "c"])).toBe(false);
  });

  it("maps answers to the nine provisional mirror components", () => {
    expect(buildMirrorComponents(["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8"])).toEqual([
      { name: "Premises", value: "A1" },
      { name: "Lens", value: "Possible reading from your answers: A1" },
      { name: "Identity", value: "A3" },
      { name: "Values and Charge", value: "A5" },
      { name: "Epistemics", value: "A1" },
      { name: "Strategy and Defense", value: "A2 A4" },
      { name: "Dynamics", value: "A6" },
      { name: "Horizon", value: "A8" },
      { name: "Anchors", value: "A7" },
    ]);
  });

  it("keeps the published fallbacks for an incomplete mirror", () => {
    const [premises, lens, , , , strategy] = buildMirrorComponents([]);
    expect(premises.value).toBe("No answer recorded.");
    expect(lens.value).toBe("Possible reading from your answers: Not enough material yet.");
    expect(strategy.value).toBe("No answer recorded.");
  });
});
