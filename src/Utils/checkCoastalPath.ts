import type { Site } from "@/Types/Regions";

export function checkCoastToCoastPath(visitedSites: Site[]): boolean {
  const visitedSitesByName = new Map(
    visitedSites.map((site) => [site.name, site]),
  );
  const siteNetwork = new Set<Site["name"]>();

  for (const startingSite of visitedSites) {
    if (siteNetwork.has(startingSite.name)) {
      continue;
    }

    const network: Site[] = [startingSite];
    siteNetwork.add(startingSite.name);
    let hasEastCoast = false;
    let hasWestCoast = false;

    for (let index = 0; index < network.length; index += 1) {
      const site = network[index];
      if (!site) {
        continue;
      }

      hasEastCoast ||= site.coast === "East";
      hasWestCoast ||= site.coast === "West";

      if (hasEastCoast && hasWestCoast) {
        return true;
      }

      for (const adjacentSite of site.adjacentSites) {
        const visitedAdjacentSite = visitedSitesByName.get(adjacentSite.name);
        if (
          visitedAdjacentSite &&
          !siteNetwork.has(visitedAdjacentSite.name)
        ) {
          siteNetwork.add(visitedAdjacentSite.name);
          network.push(visitedAdjacentSite);
        }
      }
    }
  }

  return false;
}
