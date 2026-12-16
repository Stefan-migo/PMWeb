import type { SchemaTypeDefinition } from "sanity";
import { aftercareGuide } from "./aftercareGuide";
import { artwork } from "./artwork";
import { pageContent } from "./pageContent";
import { quoteGuide } from "./quoteGuide";
import { scenicCopy } from "./scenicCopy";
import { scenicWork } from "./scenicWork";
import { tattoo } from "./tattoo";
import { tattooCopy } from "./tattooCopy";
import { trajectory } from "./trajectory";

export const schemaTypes: SchemaTypeDefinition[] = [
  artwork,
  tattoo,
  tattooCopy,
  scenicWork,
  scenicCopy,
  pageContent,
  aftercareGuide,
  quoteGuide,
  trajectory,
];
