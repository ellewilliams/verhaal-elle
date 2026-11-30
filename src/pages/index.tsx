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
      {displayHeading.asset.svgMarkup ? (
        <div
          className="display-heading"
          role="img"
          aria-label={displayHeading.alt}
          dangerouslySetInnerHTML={{ __html: displayHeading.asset.svgMarkup }}
        />
      ) : (
        <img className="display-heading" src={displayHeading.asset.url} alt={displayHeading.alt} />
      )}
      {carouselBlocks.map((block) => {
        const image = block.image?.asset?.gatsbyImageData
        if (!image) return null

        return (
          <GatsbyImage
            key={block._key}
            className="home-image"
            image={image}
            alt={block.image?.alt || ""}
            objectFit="cover"
            loading="eager"
          />
        )
      })}
    </Layout>
  )
}

export default IndexPage
