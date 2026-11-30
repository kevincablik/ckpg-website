import type { ImageMetadata } from "astro";

import seventhFranklinAerialGoldenHour from "../assets/images/seventh-franklin-aerial-golden-hour.jpg";
import seventhFranklinAerialTile from "../assets/images/seventh-franklin-aerial-tile.jpg";
import seventhFranklinPhase1Dawn from "../assets/images/seventh-franklin-phase1-dawn.jpg";
import seventhFranklinPhase1Dusk from "../assets/images/seventh-franklin-phase1-dusk.jpg";
import seventhFranklinPhase1Street from "../assets/images/seventh-franklin-phase1-street.jpg";
import seventhFranklinPhase1EntranceAutumn from "../assets/images/phase1-entrance-autumn.jpg";

import seventhFranklinPhase2BlueHour from "../assets/images/seventh-franklin-phase2-blue-hour.jpg";
import seventhFranklinPhase2Daytime from "../assets/images/seventh-franklin-phase2-daytime.jpg";
import seventhFranklinPhase2Kitchen from "../assets/images/seventh-franklin-phase2-kitchen.jpg";
import seventhFranklinPhase2Dining from "../assets/images/seventh-franklin-phase2-dining.jpg";
import seventhFranklinPhase2Stair from "../assets/images/seventh-franklin-phase2-stair.jpg";
import seventhFranklinPhase2BonusRoom from "../assets/images/seventh-franklin-phase2-bonus-room.jpg";
import seventhFranklinPhase2Bedroom from "../assets/images/seventh-franklin-phase2-bedroom.jpg";
import seventhFranklinPhase2RoofDeck from "../assets/images/seventh-franklin-phase2-roof-deck.jpg";
import seventhFranklinPhase2PrimaryBath from "../assets/images/seventh-franklin-phase2-primary-bath.jpg";
import seventhFranklinPhase2Living from "../assets/images/seventh-franklin-phase2-living.jpg";
import seventhFranklinPhase2KitchenIsland from "../assets/images/seventh-franklin-phase2-kitchen-island.jpg";
import seventhFranklinPhase2KitchenWide from "../assets/images/seventh-franklin-phase2-kitchen-wide.jpg";

import craftDoor from "../assets/images/craft-front-door.jpg";
import craftPorch from "../assets/images/craft-porch-columns.jpg";
import craftCorbel from "../assets/images/craft-brick-corbel.jpg";
import craftFacade from "../assets/images/craft-townhome-facade.jpg";

import seventhFranklinPhase3AerialConstruction from "../assets/images/phase3-aerial-construction.jpg";
import seventhFranklinPhase3AerialCapitol from "../assets/images/phase3-aerial-capitol.jpg";
import seventhFranklinPhase302 from "../assets/images/seventh-franklin-phase3-02.jpg";
import seventhFranklinPhase305 from "../assets/images/seventh-franklin-phase3-05.jpg";
import seventhFranklinPhase307 from "../assets/images/seventh-franklin-phase3-07.jpg";

import midrvr01 from "../assets/images/midrvr-01.jpg";
import midrvr02 from "../assets/images/midrvr-02.jpg";
import midrvr03 from "../assets/images/midrvr-03.jpg";
import midrvr04 from "../assets/images/midrvr-04.jpg";
import midrvr05 from "../assets/images/midrvr-05.jpg";
import midrvr09 from "../assets/images/midrvr-09.jpg";

import rvr410Roof from "../assets/images/410-rvr-photo-04.jpg";
import rvr410Aerial from "../assets/images/410-rvr-photo-01.jpg";
import rvr410Bedroom from "../assets/images/410-rvr-photo-02.jpg";
import rvr410Bedroom2 from "../assets/images/410-rvr-photo-03.jpg";

import midtownHeightsRoof1 from "../assets/images/midtown-heights-roof-1.jpg";
import midtownHeightsRoof2 from "../assets/images/midtown-heights-roof-2.jpg";

import kootenaiAerialDusk from "../assets/images/kootenai-aerial-dusk.jpg";
import kootenaiAerialDowntown from "../assets/images/kootenai-aerial-downtown.jpg";
import kootenaiAerialFoothills from "../assets/images/kootenai-aerial-foothills.jpg";
import kootenaiAerialCourtyard from "../assets/images/kootenai-aerial-courtyard.jpg";
import kootenaiKitchen from "../assets/images/kootenai-kitchen.jpg";

import k2Dusk from "../assets/images/k2-dusk.jpg";
import k2Aerial from "../assets/images/k2-aerial.jpg";

import deweyAerialDusk from "../assets/images/dewey-street-aerial-dusk.jpg";
import deweyAerialDusk2 from "../assets/images/dewey-street-aerial-dusk-2.jpg";
import deweyKitchenLiving from "../assets/images/dewey-street-kitchen-living.jpg";
import deweyGreatRoom from "../assets/images/dewey-street-great-room.jpg";
import deweyKitchenIsland from "../assets/images/dewey-street-kitchen-island.jpg";
import deweyBedroom from "../assets/images/dewey-street-bedroom.jpg";
import deweyPatio from "../assets/images/dewey-street-patio.jpg";

export type GalleryImage = {
  src: ImageMetadata;
  alt: string;
  caption: string;
};

export const seventhFranklinHero: GalleryImage = {
  src: seventhFranklinAerialGoldenHour,
  alt: "Aerial view of Seventh & Franklin at golden hour in Downtown Boise, the historic residence and contemporary townhomes at the street corner, with the Idaho State Capitol and skyline beyond.",
  caption: "Seventh & Franklin",
};

export const seventhFranklinCover: GalleryImage = {
  src: seventhFranklinAerialTile,
  alt: "Aerial view of Seventh & Franklin in Downtown Boise, the historic residence and contemporary townhomes on the corner lot.",
  caption: "Seventh & Franklin",
};

export const seventhFranklinGallery: GalleryImage[] = [
  {
    src: seventhFranklinPhase1Dusk,
    alt: "Dusk street view of Seventh & Franklin in Downtown Boise, the historic residence and Phase 2 townhomes beside a large autumn tree, with the Idaho State Capitol dome beyond.",
    caption: "Seventh & Franklin Phase 1",
  },
  {
    src: seventhFranklinPhase1Street,
    alt: "Street view of Seventh & Franklin Phase 1 in Downtown Boise, with pedestrians, a cyclist, and a car along the townhomes.",
    caption: "Seventh & Franklin Phase 1",
  },
  {
    src: seventhFranklinPhase1EntranceAutumn,
    alt: "Columned entrance of the historic residence at Seventh & Franklin Phase 1 in Downtown Boise, with a wood door and autumn plantings.",
    caption: "Seventh & Franklin Phase 1",
  },
];

export const seventhFranklinPhase2Gallery: GalleryImage[] = [
  {
    src: seventhFranklinPhase2BlueHour,
    alt: "Seventh & Franklin Phase 2 at blue hour in Downtown Boise, the brick townhome with balconies and a lit roof terrace.",
    caption: "Seventh & Franklin Phase 2",
  },
  {
    src: seventhFranklinPhase2Daytime,
    alt: "Daytime view of the Seventh & Franklin Phase 2 townhome in Downtown Boise, with autumn leaves over the brick facade and balconies.",
    caption: "Seventh & Franklin Phase 2",
  },
  {
    src: seventhFranklinPhase2Kitchen,
    alt: "Kitchen with a marble-clad island and range wall at Seventh & Franklin Phase 2, Building B, in Downtown Boise.",
    caption: "Seventh & Franklin Phase 2",
  },
  {
    src: seventhFranklinPhase2Living,
    alt: "Living room with a herringbone wood floor and a dark stone fireplace at Seventh & Franklin Phase 2, Building B, in Downtown Boise.",
    caption: "Seventh & Franklin Phase 2",
  },
  {
    src: seventhFranklinPhase2Dining,
    alt: "Dining area with a built-in cabinet, herringbone wood floor, and tall windows at Seventh & Franklin Phase 2, Building B, in Downtown Boise.",
    caption: "Seventh & Franklin Phase 2",
  },
  {
    src: seventhFranklinPhase2Stair,
    alt: "Stair with a wood handrail and black metal balusters at Seventh & Franklin Phase 2, Building B, in Downtown Boise.",
    caption: "Seventh & Franklin Phase 2",
  },
  {
    src: seventhFranklinPhase2BonusRoom,
    alt: "Bonus room with a wood wet bar, dark tile backsplash, and doors to a balcony at Seventh & Franklin Phase 2, Building B, in Downtown Boise.",
    caption: "Seventh & Franklin Phase 2",
  },
  {
    src: seventhFranklinPhase2Bedroom,
    alt: "Bedroom with carpet and three windows looking toward the Idaho State Capitol at Seventh & Franklin Phase 2, Building B, in Downtown Boise.",
    caption: "Seventh & Franklin Phase 2",
  },
  {
    src: seventhFranklinPhase2RoofDeck,
    alt: "Covered roof deck with a tile floor and black railing, looking out on autumn trees, at Seventh & Franklin Phase 2, Building B, in Downtown Boise.",
    caption: "Seventh & Franklin Phase 2",
  },
  {
    src: seventhFranklinPhase2PrimaryBath,
    alt: "Primary bathroom with a glass-enclosed shower and a light wood double vanity at Seventh & Franklin Phase 2, Building B, in Downtown Boise.",
    caption: "Seventh & Franklin Phase 2",
  },
];

export const seventhFranklinPhase3Gallery: GalleryImage[] = [
  {
    src: seventhFranklinPhase3AerialConstruction,
    alt: "Aerial view of Seventh & Franklin Phase 3 under construction at 711 W Franklin in Downtown Boise, beside the completed townhomes, with the foothills beyond.",
    caption: "Seventh & Franklin Phase 3",
  },
  {
    src: seventhFranklinPhase3AerialCapitol,
    alt: "Aerial view of Seventh & Franklin in Downtown Boise, with Phase 3 under construction in the foreground and the Idaho State Capitol beyond.",
    caption: "Seventh & Franklin Phase 3",
  },
  {
    src: seventhFranklinPhase302,
    alt: "Street rendering of Seventh & Franklin Phase 3 at 711 W Franklin in Downtown Boise.",
    caption: "Seventh & Franklin Phase 3",
  },
  {
    src: seventhFranklinPhase305,
    alt: "Living room rendering at Seventh & Franklin Phase 3.",
    caption: "Seventh & Franklin Phase 3",
  },
  {
    src: seventhFranklinPhase307,
    alt: "Roof deck rendering at Seventh & Franklin Phase 3.",
    caption: "Seventh & Franklin Phase 3",
  },
];

export const midtownHeightsGallery: GalleryImage[] = [
  {
    src: midtownHeightsRoof1,
    alt: "Rooftop terrace rendering at Midtown Heights, 1709 S Federal Way in Boise.",
    caption: "Midtown Heights",
  },
  {
    src: midtownHeightsRoof2,
    alt: "Rooftop lounge rendering at Midtown Heights in Boise.",
    caption: "Midtown Heights",
  },
];

export const kootenaiTownhomesGallery: GalleryImage[] = [
  {
    src: kootenaiAerialDusk,
    alt: "Dusk aerial of Kootenai Townhomes at 2294 W Kootenai Street in Boise.",
    caption: "Kootenai Townhomes",
  },
  {
    src: kootenaiAerialDowntown,
    alt: "Aerial view of Kootenai Townhomes in Boise, looking toward downtown.",
    caption: "Kootenai Townhomes",
  },
  {
    src: kootenaiAerialFoothills,
    alt: "Aerial view of Kootenai Townhomes in Boise, with the foothills beyond.",
    caption: "Kootenai Townhomes",
  },
  {
    src: kootenaiAerialCourtyard,
    alt: "Aerial view of the courtyard at Kootenai Townhomes in Boise.",
    caption: "Kootenai Townhomes",
  },
  {
    src: kootenaiKitchen,
    alt: "Kitchen at Kootenai Townhomes at 2294 W Kootenai Street in Boise.",
    caption: "Kootenai Townhomes",
  },
];

export const k2ApartmentsGallery: GalleryImage[] = [
  {
    src: k2Dusk,
    alt: "Dusk exterior of K2 Apartments at 2219 W Kootenai Street in Boise.",
    caption: "K2 Apartments",
  },
  {
    src: k2Aerial,
    alt: "Aerial view of K2 Apartments at 2219 W Kootenai Street in Boise.",
    caption: "K2 Apartments",
  },
];

export const rvr410Gallery: GalleryImage[] = [
  {
    src: rvr410Roof,
    alt: "Rooftop deck at 410 RVR in Hailey, with a mountain view.",
    caption: "410 RVR",
  },
  {
    src: rvr410Aerial,
    alt: "Aerial view of the 410 RVR townhomes along the street in Hailey.",
    caption: "410 RVR",
  },
  {
    src: rvr410Bedroom,
    alt: "Bedroom at 410 RVR in Hailey.",
    caption: "410 RVR",
  },
  {
    src: rvr410Bedroom2,
    alt: "Bedroom at 410 RVR in Hailey.",
    caption: "410 RVR",
  },
];

export const deweyStreetGallery: GalleryImage[] = [
  {
    src: deweyAerialDusk,
    alt: "Dusk aerial of Dewey Street Residences in Boise, with the foothills beyond.",
    caption: "Dewey Street Residences",
  },
  {
    src: deweyAerialDusk2,
    alt: "Dusk aerial of a Dewey Street Residences home in Boise.",
    caption: "Dewey Street Residences",
  },
  {
    src: deweyKitchenLiving,
    alt: "Kitchen opening to the living room at Dewey Street Residences in Boise.",
    caption: "Dewey Street Residences",
  },
  {
    src: deweyGreatRoom,
    alt: "Great room and stair at Dewey Street Residences in Boise.",
    caption: "Dewey Street Residences",
  },
  {
    src: deweyKitchenIsland,
    alt: "Kitchen island at Dewey Street Residences in Boise.",
    caption: "Dewey Street Residences",
  },
  {
    src: deweyBedroom,
    alt: "Primary bedroom at Dewey Street Residences in Boise.",
    caption: "Dewey Street Residences",
  },
  {
    src: deweyPatio,
    alt: "Covered patio at Dewey Street Residences in Boise.",
    caption: "Dewey Street Residences",
  },
];

export const midRvrGallery: GalleryImage[] = [
  {
    src: midrvr02,
    alt: "Twilight view of MID RVR townhomes at the corner of River Street in Hailey, with mountains beyond.",
    caption: "MID RVR",
  },
  {
    src: midrvr01,
    alt: "Twilight street view of MID RVR townhomes in Hailey.",
    caption: "MID RVR",
  },
  {
    src: midrvr03,
    alt: "Dusk view of a MID RVR entrance and garage along River Street in Hailey.",
    caption: "MID RVR",
  },
  {
    src: midrvr04,
    alt: "Dusk view of a MID RVR doorway and balcony in Hailey.",
    caption: "MID RVR",
  },
  {
    src: midrvr05,
    alt: "Living room at MID RVR in Hailey, looking toward the mountains.",
    caption: "MID RVR",
  },
  {
    src: midrvr09,
    alt: "Kitchen at MID RVR in Hailey.",
    caption: "MID RVR",
  },
];

export const galleriesById = {
  "seventh-franklin": seventhFranklinGallery,
  "midtown-heights": midtownHeightsGallery,
  "kootenai-townhomes": kootenaiTownhomesGallery,
  "k2-apartments": k2ApartmentsGallery,
  "410-rvr": rvr410Gallery,
  "mid-rvr": midRvrGallery,
  "dewey-street": deweyStreetGallery,
} as const;

export const homeHero: GalleryImage = {
  src: seventhFranklinPhase1Dawn,
  alt: "Dusk corner of Seventh & Franklin in Downtown Boise, the historic brick residence with its columned porch and chimney, an autumn tree overhead, and the contemporary townhome beside it.",
  caption: "Seventh & Franklin",
};

export const craftStrip: GalleryImage[] = [
  {
    src: craftDoor,
    alt: "Wood front door, house numbers, and a sconce.",
    caption: "Craft",
  },
  {
    src: craftPorch,
    alt: "Columned porch with autumn grasses.",
    caption: "Craft",
  },
  {
    src: craftCorbel,
    alt: "Brick corbeling at a bay corner.",
    caption: "Craft",
  },
  {
    src: craftFacade,
    alt: "Brick, siding, and a roof deck on a townhome.",
    caption: "Craft",
  },
];

export const homeBand: GalleryImage = {
  src: seventhFranklinPhase2KitchenIsland,
  alt: "Kitchen with marble waterfall island, Seventh & Franklin.",
  caption: "Seventh & Franklin Phase 2",
};

export const contactHero: GalleryImage = {
  src: seventhFranklinPhase2KitchenWide,
  alt: "Long view down the kitchen, with a marble island and cream cabinets, at Seventh & Franklin Phase 2, Building B, in Downtown Boise.",
  caption: "Seventh & Franklin Phase 2",
};

export function tileCover(id: string): GalleryImage {
  if (id === "seventh-franklin") return seventhFranklinCover;
  if (id === "midtown-heights") return midtownHeightsGallery[1];
  return galleriesById[id as keyof typeof galleriesById][0];
}
