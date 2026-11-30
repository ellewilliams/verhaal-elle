import { useStaticQuery, graphql } from "gatsby"
import { IGatsbyImageData } from "gatsby-plugin-image"

interface QueryResult {
  sanityIndexPage: {
    displayHeading: {
      alt: string
      asset: {
        url: string
        svgMarkup?: string | null
      }
    }
    carouselBlocks: {
      _key: string
      _type: "landscapeBlock"
      image?: {
        alt?: string
        asset?: { gatsbyImageData: IGatsbyImageData }
      }
    }[]
  }
}

export const useIndexPageQuery = (): QueryResult => {
  const data = useStaticQuery(graphql`
    query {
      sanityIndexPage {
        displayHeading {
          alt
          asset {
            url
            svgMarkup
          }
        }
        carouselBlocks {
          ... on SanityLandscapeBlock {
            _key
            _type
            image {
              alt
              asset {
                gatsbyImageData(
                  layout: FULL_WIDTH
                  placeholder: NONE
                  formats: [AUTO, WEBP]
                )
              }
            }
          }
        }
      }
    }
  `)

  return data
}
