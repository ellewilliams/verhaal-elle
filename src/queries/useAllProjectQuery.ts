import { useStaticQuery, graphql } from "gatsby"
import { IGatsbyImageData } from "gatsby-plugin-image"

export type ProjectQueryNodes = {
  id: string
  featureImage: {
    asset: {
      gatsbyImageData: IGatsbyImageData
    }
    alt: string
  }
  slug: {
    current: string
  }
  heading: string
	location: string
}

interface ProjectQueryResult {
  allSanityProject: {
    nodes: ProjectQueryNodes[]
  }
}

export const useAllProjectQuery = (): ProjectQueryResult => {
  const data = useStaticQuery(graphql`
    query {
      allSanityProject(sort: { orderRank: ASC }) {
        nodes {
					order
          id
          featureImage {
            asset {
              gatsbyImageData(
                layout: FULL_WIDTH
                aspectRatio: 0.75
                placeholder: NONE
                formats: [AUTO, WEBP]
              )
            }
            alt
          }
          slug {
            current
          }
          heading
					location
        }
      }
    }
  `)

  return data
}
