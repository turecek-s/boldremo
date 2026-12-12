import { describe, expect, it } from "vitest";
import { getMatchingTierTitles } from "@/pages/BathroomFit";

const fullMaster = "Full Master Bath Remodel";
const spaMaster = "Spa-style Master Bath";
const guestHall = "Guest & Hall Bath Remodel";

describe("Bathroom fit tier selection", () => {
  it("shows only the guest and hall option for a guest or hall bathroom", () => {
    expect(getMatchingTierTitles("Guest/hall", "$35k+")).toEqual([guestHall]);
  });

  it("shows only the guest and hall option for the lowest budget", () => {
    expect(getMatchingTierTitles("Master", "$15k+")).toEqual([guestHall]);
  });

  it("shows only the spa-style master option for a master bathroom and matching budget", () => {
    expect(getMatchingTierTitles("Master", "$35k+")).toEqual([spaMaster]);
  });

  it("shows only the full master option for a master bathroom and middle budget", () => {
    expect(getMatchingTierTitles("Master", "$30k+")).toEqual([fullMaster]);
  });

  it("shows only the full master option for a master bathroom and an unsure budget", () => {
    expect(getMatchingTierTitles("Master", "Not sure")).toEqual([fullMaster]);
  });

  it("shows only the full master option for another bathroom and middle budget", () => {
    expect(getMatchingTierTitles("Other", "$30k+")).toEqual([fullMaster]);
  });

  it("shows only the spa-style master option for another bathroom and highest budget", () => {
    expect(getMatchingTierTitles("Other", "$35k+")).toEqual([spaMaster]);
  });

  it("shows all options in pricing order for another bathroom and an unsure budget", () => {
    expect(getMatchingTierTitles("Other", "Not sure")).toEqual([fullMaster, spaMaster, guestHall]);
  });
});
