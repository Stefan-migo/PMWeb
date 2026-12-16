import type { SchemaTypeDefinition } from "sanity";
import { artwork } from "./artwork";
import { pageContent } from "./pageContent";
import { scenicWork } from "./scenicWork";
import { tattoo } from "./tattoo";

export const schemaTypes: SchemaTypeDefinition[] = [artwork, tattoo, scenicWork, pageContent];
