import * as React from "react"
import Layout from "../components/layout"
import SEO from "../components/seo"
import { GatsbyImage } from "gatsby-plugin-image"
import { useIndexPageQuery } from "../queries/useIndexPageQuery"

const IndexPage = () => {
  const { sanityIndexPage } = useIndexPageQuery()
  const carouselBlocks = sanityIndexPage.carouselBlocks ?? []
  const displayHeading = sanityIndexPage.displayHeading

  return (
    <Layout className="home">
      <SEO title="Verhaal: Stories, Formed." noTemplate />
      <div className="container-fluid container-display-heading">
        <div className="row justify-content-center align-items-center">
          <div className="col-lg-6 col-md-7 col-sm-10 col-10">
            <img src={displayHeading.asset.url} alt={displayHeading.alt} />
          </div>
        </div>
      </div>
      {carouselBlocks.map((block) => {
        const image = block.image?.asset?.gatsbyImageData
        if (!image) return null

        return (
          <GatsbyImage
            key={block._key}
            className="home-image"
            image={image}
            alt={block.image?.alt || ""}
            loading="eager"
          />
        )
      })}
    </Layout>
  )
}

export default IndexPage
