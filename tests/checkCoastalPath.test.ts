import { expect, test } from "bun:test";
import type { Site, SiteName } from "@/Types/Regions";
import { checkCoastToCoastPath } from "@/Utils/checkCoastalPath";

function createSite(name: SiteName, coast: Site["coast"]): Site {
  return { name, coast, adjacentSites: [] };
}

test("finds a coast-to-coast path through visited landlocked sites", () => {
  const west = createSite("A", "West");
  const inland = createSite("B", "Landlocked");
  const east = createSite("C", "East");
  west.adjacentSites = [inland];
  inland.adjacentSites = [west, east];
  east.adjacentSites = [inland];

  expect(checkCoastToCoastPath([west, inland, east])).toBe(true);
});

test("does not connect coast sites separated by an unvisited site", () => {
  const west = createSite("A", "West");
  const inland = createSite("B", "Landlocked");
  const east = createSite("C", "East");
  west.adjacentSites = [inland];
  inland.adjacentSites = [west, east];
  east.adjacentSites = [inland];

  expect(checkCoastToCoastPath([west, east])).toBe(false);
});

test("does not combine coast sites from disconnected visited networks", () => {
  const west = createSite("A", "West");
  const east = createSite("B", "East");

  expect(checkCoastToCoastPath([west, east])).toBe(false);
});
