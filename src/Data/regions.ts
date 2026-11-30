// data/regions.ts
import type { Region, RegionName, SiteName } from "@/Types/Regions";
import rawRegions from "../JSON/sites.json";

export const regions: Region[] = rawRegions.map((raw) => {
  return {
    ...raw,
    name: raw.name as RegionName,
    sites: raw.sites.split(",").map((site) => site.trim()) as SiteName[],
    claimed: false,
  };
});

export function getRegionForSite(site: SiteName): Region | undefined {
  return regions.find((region) => region.sites.includes(site));
}

export default regions;
