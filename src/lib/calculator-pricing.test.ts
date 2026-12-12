import { describe, expect, test } from "vitest";
import {
  calculateEstimate,
  formatPriceRange,
  MIN_REMODEL_PRICE,
  type BathroomSize,
  type CalculatorInputs,
  type Neighborhood,
  type PlumbingChanges,
  type ScopeLevel,
  type ShowerType,
  type TileGrade,
  type VanityCount,
} from "./calculator-pricing";

const AREAS: Neighborhood[] = ["houston", "heights", "bellaire", "river-oaks", "kingwood", "memorial", "other"];

describe("area never changes the estimate", () => {
  test("same inputs give identical prices in every area", () => {
    const base: Omit<CalculatorInputs, "neighborhood"> = {
      size: "standard", scope: "midrange", shower: "walk-in", vanityCount: "double", tileGrade: "porcelain", plumbing: "minor",
    };
    const ref = calculateEstimate({ ...base, neighborhood: "houston" });
    for (const area of AREAS) {
      const r = calculateEstimate({ ...base, neighborhood: area });
      expect(r.low).toBe(ref.low);
      expect(r.high).toBe(ref.high);
      expect(r.breakdown).toEqual(ref.breakdown);
    }
  });
});

describe("no estimate starts below $30,000", () => {
  test("smallest master bath inputs start at $30,000 or more", () => {
    const r = calculateEstimate({
      size: "standard", scope: "midrange", neighborhood: "houston", shower: "keep", vanityCount: "single", tileGrade: "ceramic", plumbing: "none",
    });
    expect(MIN_REMODEL_PRICE).toBe(30000);
    expect(r.low).toBeGreaterThanOrEqual(30000);
    expect(r.high).toBeGreaterThanOrEqual(r.low);
  });

  test("every combination of answers, old values included, starts at $30,000 or more", () => {
    const sizes: BathroomSize[] = ["half", "small", "standard", "large"];
    const scopes: ScopeLevel[] = ["refresh", "midrange", "luxury"];
    const showers: ShowerType[] = ["keep", "standard", "walk-in", "walk-in-custom"];
    const vanities: VanityCount[] = ["single", "double"];
    const tiles: TileGrade[] = ["ceramic", "porcelain", "stone"];
    const plumbings: PlumbingChanges[] = ["none", "minor", "major"];
    let checked = 0;
    for (const size of sizes)
      for (const scope of scopes)
        for (const shower of showers)
          for (const vanityCount of vanities)
            for (const tileGrade of tiles)
              for (const plumbing of plumbings) {
                const r = calculateEstimate({ size, scope, neighborhood: "houston", shower, vanityCount, tileGrade, plumbing });
                expect(r.low).toBeGreaterThanOrEqual(30000);
                expect(r.high).toBeGreaterThanOrEqual(r.low);
                checked++;
              }
    expect(checked).toBe(864);
  });

  test("formatPriceRange shows a single starting price or a range", () => {
    expect(formatPriceRange(30000, 30000)).toBe("From $30,000");
    expect(formatPriceRange(30000, 41000)).toBe("$30,000 \u2013 $41,000");
  });
});
