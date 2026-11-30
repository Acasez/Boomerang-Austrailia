export type Region = {
  name: RegionName;
  sites: SiteName[];
  color: string;
  claimed: boolean;
};

export type RegionName =
  | "Western Australia"
  | "Northern Territory"
  | "Queensland"
  | "South Australia"
  | "New South Wales"
  | "Victoria"
  | "Tasmania";

export type Site = {
  name: SiteName;
  adjacentSites: Site[];
  coast: Coastal;
};

export type Coastal = "East" | "West" | "Landlocked";

export type SiteName =
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "G"
  | "H"
  | "I"
  | "J"
  | "K"
  | "L"
  | "M"
  | "N"
  | "O"
  | "P"
  | "Q"
  | "R"
  | "S"
  | "T"
  | "U"
  | "V"
  | "X"
  | "Y"
  | "Z"
  | "Å"
  | "Ä"
  | "Ö";
