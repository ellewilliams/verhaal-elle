import type { SchemaTypeDefinition } from "sanity"

// Image.
import figure from "./image/figure"

// Objects.
import landscapeBlock from "./object/landscapeBlock"
import portraitBlock from "./object/portraitBlock"
import portraitsBlock from "./object/portraitsBlock"
import singleLandscapeBlock from "./object/singleLandscapeBlock"
import featureBlock from "./object/featureBlock"
import people from "./object/people"
import artist from "./object/artist"
import article from "./object/article"
import award from "./object/award"
import oneImageVideoArtistBlock from "./object/oneImageVideoArtistBlock"
import twoImageVideoArtistBlock from "./object/twoImageVideoArtistBlock"
import threeImagesArtistBlock from "./object/threeImagesArtistBlock"
// Documents.
import siteSettings from "./document/siteSettings"
import indexPage from "./document/homePage"
import aboutPage from "./document/aboutPage"
import artistPage from "./document/artistPage"
import pressPage from "./document/pressPage"
import project from "./document/project"

// The v2-era schema files are plain object literals, so they are cast rather than wrapped in defineType().
export const schemaTypes = [
  // Image.
  figure,
  // Object.
  featureBlock,
  portraitBlock,
  portraitsBlock,
  landscapeBlock,
  singleLandscapeBlock,
  people,
  artist,
  article,
  award,
  oneImageVideoArtistBlock,
  twoImageVideoArtistBlock,
  threeImagesArtistBlock,
  // Document.
  siteSettings,
  indexPage,
  aboutPage,
  artistPage,
  pressPage,
  project,
] as unknown as SchemaTypeDefinition[]
