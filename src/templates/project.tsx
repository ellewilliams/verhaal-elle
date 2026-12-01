import React from "react"
import { graphql } from "gatsby"
import Layout from "../components/layout"
import SEO from "../components/seo"
import { PortraitsBlock } from "../components/portraitsBlock"
import { SingleLandscapeBlock } from "../components/singleLandscapeBlock"
import { FeatureBlock } from "../components/featureBlock"
import { Pagination } from "../components/pagination"

export default function Project(props: any) {
  const { data, pageContext } = props
  const { next, previous } = pageContext
  const project = data.sanityProject
  const blocks = project.block ?? []

  return (
    <Layout className="project">
      <SEO title={project.heading} />
      <div className="container-fluid">
        <div className="row justify-content-center align-items-center">
          <div className="col-sm-10 col-lg-8">
            <h1 className="text-center heading">{project.heading}</h1>
            <p className="text-center description">{project.description}</p>
            <p className="text-center details">{project.projectDetails}</p>
          </div>
        </div>
      </div>
      {blocks.length > 0 && blocks.map((block: any) => {
        if (block._type === "portraitsBlock") {
          return (
            <PortraitsBlock {...block} key={block._key} />
          )
        }

        if (block._type === "singleLandscapeBlock") {
          return (
            <SingleLandscapeBlock {...block} key={block._key} />
          )
        }

        if (block._type === "featureBlock") {
          return (
            <FeatureBlock {...block} key={block._key} />
          )
        }
      })}
      <Pagination next={next} previous={previous} />
    </Layout>
  )
}

export const query = graphql`
  query($id: String!) {
    sanityProject(id: { eq: $id }) {
      id
      slug {
        current
      }
      heading
			location
      description
      projectDetails
      block {
        ... on SanityFeatureBlock {
          _key
          _type
          description
          imageLeft {
            asset {
              gatsbyImageData(
                placeholder: NONE
                formats: [AUTO, WEBP]
                width: 800
              )
            }
            alt
          }
          imageLeftSquare {
            asset {
              gatsbyImageData(
                placeholder: NONE
                formats: [AUTO, WEBP]
                aspectRatio: 1
                width: 800
              )
            }
            alt
          }
          imageRight {
            asset {
              gatsbyImageData(
                placeholder: NONE
                formats: [AUTO, WEBP]
                width: 800
              )
            }
            alt
          }
          reverseLayout
        }
        ... on SanityPortraitsBlock {
          _key
          _type
          reverseImages
          imageLeft {
            alt
            asset {
              gatsbyImageData(
                placeholder: NONE
                formats: [AUTO, WEBP]
                width: 800
              )
            }
          }
          imageRight {
            alt
            asset {
              gatsbyImageData(
                placeholder: NONE
                formats: [AUTO, WEBP]
                width: 800
              )
            }
          }
        }
        ... on SanitySingleLandscapeBlock {
          _key
          _type
          image {
            alt
            asset {
              gatsbyImageData(
                placeholder: NONE
                formats: [AUTO, WEBP]
                width: 1200
              )
            }
          }
        }
      }
    }
  }
`
