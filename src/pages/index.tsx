import * as React from "react"
import Layout from "../components/layout"
import SEO from "../components/seo"
import { GatsbyImage } from "gatsby-plugin-image"
import { useIndexPageQuery } from "../queries/useIndexPageQuery"

// The images are rendered twice. Once you scroll into the second copy, the page jumps
// back by exactly one copy's height, so scrolling down loops forever without a seam.
const useInfiniteScrollLoop = (count: number) => {
  React.useEffect(() => {
    if (count === 0) return

    let loopHeight = 0
    let ticking = false

    const measure = () => {
      const images = document.querySelectorAll<HTMLElement>(".home-image")
      const first = images[0]
      const second = images[count]
      loopHeight =
        first && second ? second.getBoundingClientRect().top - first.getBoundingClientRect().top : 0
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        if (loopHeight > 0 && window.scrollY >= loopHeight) {
          window.scrollTo({ top: window.scrollY - loopHeight, behavior: "instant" as ScrollBehavior })
        }
      })
    }

    measure()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", measure)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", measure)
    }
  }, [count])
}

const IndexPage = () => {
  const { sanityIndexPage } = useIndexPageQuery()
  const blocks = (sanityIndexPage.carouselBlocks ?? []).filter((block) => block.image?.asset?.gatsbyImageData)
  const displayHeading = sanityIndexPage.displayHeading

  useInfiniteScrollLoop(blocks.length)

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
      {[0, 1].map((copy) =>
        blocks.map((block) => (
          <GatsbyImage
            key={`${block._key}-${copy}`}
            className="home-image"
            aria-hidden={copy === 1 ? true : undefined}
            image={block.image!.asset!.gatsbyImageData}
            alt={copy === 1 ? "" : block.image?.alt || ""}
            objectFit="cover"
            loading="eager"
          />
        ))
      )}
    </Layout>
  )
}

export default IndexPage
