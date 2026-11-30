import type { SchemaTypeDefinition } from "sanity"

// Image.
import figure from "./image/figure"

// Objects.
import landscapeBlock from "./object/landscapeBlock"
import portraitsBlock from "./object/portraitsBlock"
import singleLandscapeBlock from "./object/singleLandscapeBlock"
import featureBlock from "./object/featureBlock"
import people from "./object/people"
import article from "./object/article"
import award from "./object/award"
// Documents.
import siteSettings from "./document/siteSettings"
import indexPage from "./document/homePage"
import aboutPage from "./document/aboutPage"
import pressPage from "./document/pressPage"
import project from "./document/project"

export const schemaTypes = [
  // Image.
  figure,
  // Object.
  featureBlock,
  portraitsBlock,
  landscapeBlock,
  singleLandscapeBlock,
  people,
  article,
  award,
  // Document.
  siteSettings,
  indexPage,
  aboutPage,
  pressPage,
  project,
] as unknown as SchemaTypeDefinition[]
