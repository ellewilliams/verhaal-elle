import React from "react"
import Layout from "../components/layout"
import SEO from "../components/seo"
import { Link } from "gatsby"
import { GatsbyImage, IGatsbyImageData } from "gatsby-plugin-image"
import { useAllProjectQuery, ProjectQueryNodes } from "../queries/useAllProjectQuery"
import { projectImageAlt } from "../utils/projectImageAlt"

// Tile image sizes.
const TILE_SIZES = "(max-width: 767px) 50vw, (min-width: 1800px) 25vw, 33vw"

const tileImage = (image: IGatsbyImageData): IGatsbyImageData => ({
  ...image,
  images: {
    ...image.images,
    fallback: image.images.fallback && { ...image.images.fallback, sizes: TILE_SIZES },
    sources: image.images.sources?.map((source) => ({ ...source, sizes: TILE_SIZES })),
  },
})

const ProjectsPage = () => {
  const { allSanityProject } = useAllProjectQuery()

  return (
    <Layout className="projects">
      <SEO title="Projects" />
      <div className="projects-grid" data-header-light>
        {allSanityProject.nodes.map((project: ProjectQueryNodes) => (
          <Link className="project-tile" to={project.slug.current} key={project.id}>
            <GatsbyImage
              image={tileImage(project.featureImage.asset.gatsbyImageData)}
              alt={projectImageAlt(project.heading, project.location)}
              className="project-tile-image"
            />
            <p className="project-tile-label">
              {[project.heading, project.location].filter(Boolean).join(", ")}
            </p>
          </Link>
        ))}
      </div>
    </Layout>
  )
}

export default ProjectsPage
