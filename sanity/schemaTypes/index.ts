import type { SchemaTypeDefinition } from "sanity";
import { aftercareGuide } from "./aftercareGuide";
import { arteGalleryCopy } from "./arteGalleryCopy";
import { arteLanding } from "./arteLanding";
import { arteSobreMi } from "./arteSobreMi";
import { arteTienda } from "./arteTienda";
import { arteWorkDetailCopy } from "./arteWorkDetailCopy";
import { artwork } from "./artwork";
import { pageContent } from "./pageContent";
import { quoteGuide } from "./quoteGuide";
import { scenicLanding } from "./scenicLanding";
import { scenicSheetCopy } from "./scenicSheetCopy";
import { scenicWork } from "./scenicWork";
import { tattoo } from "./tattoo";
import { tattooCotizar } from "./tattooCotizar";
import { tattooCuidados } from "./tattooCuidados";
import { tattooDesignsCopy } from "./tattooDesignsCopy";
import { tattooLanding } from "./tattooLanding";
import { tattooPortfolioCopy } from "./tattooPortfolioCopy";
import { tattooSobreMi } from "./tattooSobreMi";
import { trajectory } from "./trajectory";

export const schemaTypes: SchemaTypeDefinition[] = [
  artwork,
  arteLanding,
  arteGalleryCopy,
  arteWorkDetailCopy,
  arteSobreMi,
  arteTienda,
  tattoo,
  tattooLanding,
  tattooPortfolioCopy,
  tattooDesignsCopy,
  tattooSobreMi,
  tattooCuidados,
  tattooCotizar,
  scenicWork,
  scenicLanding,
  scenicSheetCopy,
  pageContent,
  aftercareGuide,
  quoteGuide,
  trajectory,
];
