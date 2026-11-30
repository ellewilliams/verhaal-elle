import * as React from "react"
import Layout from "../components/layout"
import SEO from "../components/seo"
import { GatsbyImage } from "gatsby-plugin-image"
import { useIndexPageQuery } from "../queries/useIndexPageQuery"
import useDimensions from "react-use-dimensions"

const IndexPage = () => {
  const { sanityIndexPage } = useIndexPageQuery()
  const carouselBlocks = sanityIndexPage.carouselBlocks ?? []
  const displayHeading = sanityIndexPage.displayHeading
  const [marqueeWrapperRef, { height }] = useDimensions()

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
      <div
        className="container-fluid container-marquee p-0"
        ref={marqueeWrapperRef}
        style={{ height: height }}
      >
        <div className="marquee">
          {[...carouselBlocks, ...carouselBlocks].map((block, index) => {
            const image = block.image?.asset?.gatsbyImageData
            if (!image) return null

            return (
              <div className="container-fluid p-0" key={`${block._key}-${index}`}>
                <div className="row landscape">
                  <div className="mb-4 marquee-item col-8 offset-2 col-md-6 offset-md-3">
                    <GatsbyImage
                      image={image}
                      alt={block.image?.alt || ""}
                      objectFit="cover"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Layout>
  )
}

export default IndexPage
