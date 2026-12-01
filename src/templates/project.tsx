import React from "react"
import { graphql } from "gatsby"
import Layout from "../components/layout"
import SEO from "../components/seo"
import { PortraitsBlock } from "../components/portraitsBlock"
import { SingleLandscapeBlock } from "../components/singleLandscapeBlock"
import { Pagination } from "../components/pagination"
import { projectImageAlt } from "../utils/projectImageAlt"
import { prefersLightText } from "../utils/colour"

const ProjectTitle = ({ heading, location }: { heading: string; location?: string }) => {
  if (!location) return <h1 className="project-title">{heading}</h1>
  const stacked = `${heading} ${location}`.trim().split(/\s+/).length > 2

  return (
    <h1 className="project-title">
      {stacked ? (
        <>
          {heading},{" "}
          <br className="project-title-break" />
          {location}
        </>
      ) : (
        `${heading}, ${location}`
      )}
    </h1>
  )
}

export default function Project(props: any) {
  const { data, pageContext } = props
  const { next, previous } = pageContext
  const project = data.sanityProject
  const blocks = project.block ?? []
  const imageAlt = projectImageAlt(project.heading, project.location)
  const lightText = prefersLightText(project.colour)

  return (
    <Layout className="project" theme={lightText ? "dark" : undefined}>
      <SEO title={project.heading} />
      <section
        className={`project-hero${lightText ? " project-hero--dark" : ""}`}
        style={project.colour ? { backgroundColor: project.colour } : undefined}
      >
        <ProjectTitle heading={project.heading} location={project.location} />
      </section>
      <div className="project-blocks" data-header-light>
        {blocks.map((block: any) => {
          if (block._type === "portraitsBlock") {
            return <PortraitsBlock {...block} imageAlt={imageAlt} key={block._key} />
          }

          if (block._type === "singleLandscapeBlock") {
            return <SingleLandscapeBlock {...block} imageAlt={imageAlt} key={block._key} />
          }

          return null
        })}
      </div>
      <div className="container-fluid project-info">
        <div className="row justify-content-center align-items-center">
          <div className="col-sm-10 col-lg-8">
            <p className="text-center description">{project.description}</p>
            <p className="text-center details">{project.projectDetails}</p>
          </div>
        </div>
      </div>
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
      colour
      description
      projectDetails
      block {
        ... on SanityPortraitsBlock {
          _key
          _type
          imageLeft {
            asset {
              gatsbyImageData(
                layout: FULL_WIDTH
                aspectRatio: 0.6667
                placeholder: NONE
                formats: [AUTO, WEBP]
              )
            }
          }
          imageRight {
            asset {
              gatsbyImageData(
                layout: FULL_WIDTH
                aspectRatio: 0.6667
                placeholder: NONE
                formats: [AUTO, WEBP]
              )
            }
          }
        }
        ... on SanitySingleLandscapeBlock {
          _key
          _type
          image {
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
`
