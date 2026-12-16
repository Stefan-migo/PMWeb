import type { SchemaTypeDefinition } from "sanity";
import { aftercareGuide } from "./aftercareGuide";
import { artwork } from "./artwork";
import { pageContent } from "./pageContent";
import { quoteGuide } from "./quoteGuide";
import { scenicCopy } from "./scenicCopy";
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
  tattoo,
  tattooLanding,
  tattooPortfolioCopy,
  tattooDesignsCopy,
  tattooSobreMi,
  tattooCuidados,
  tattooCotizar,
  scenicWork,
  scenicCopy,
  pageContent,
  aftercareGuide,
  quoteGuide,
  trajectory,
];
