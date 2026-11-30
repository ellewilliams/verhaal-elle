import * as React from "react"
import Layout from "../components/layout"
import SEO from "../components/seo"
import { GatsbyImage } from "gatsby-plugin-image"
import { useIndexPageQuery } from "../queries/useIndexPageQuery"
import Lenis from "lenis"
import "lenis/dist/lenis.css"

// Smooth mouse-wheel scrolling (Lenis) plus an endless loop of the image stack.
// - Wheel input is eased; touch/trackpad stay native. Lenis turns smoothing off for
//   people with "reduce motion" enabled.
// - The images are rendered twice. Once you scroll into the second copy, the position
//   (Lenis's and the browser's) jumps back by one copy's height, which looks seamless.
const useSmoothLoopingScroll = (count: number) => {
  React.useEffect(() => {
    if (count === 0) return

    const lenis = new Lenis({ smoothWheel: true, syncTouch: false, lerp: 0.1, autoRaf: true })
    let loopHeight = 0

    const measure = () => {
      const images = document.querySelectorAll<HTMLElement>(".home-image")
      const first = images[0]
      const second = images[count]
      loopHeight =
        first && second ? second.getBoundingClientRect().top - first.getBoundingClientRect().top : 0
    }

    const unsubscribe = lenis.on("scroll", () => {
      if (loopHeight > 0 && lenis.animatedScroll >= loopHeight) {
        lenis.targetScroll -= loopHeight
        lenis.animatedScroll -= loopHeight
        window.scrollTo({ top: lenis.animatedScroll, behavior: "instant" as ScrollBehavior })
      }
    })

    measure()
    window.addEventListener("resize", measure)
    return () => {
      window.removeEventListener("resize", measure)
      unsubscribe()
      lenis.destroy()
    }
  }, [count])
}

const IndexPage = () => {
  const { sanityIndexPage } = useIndexPageQuery()
  const blocks = (sanityIndexPage.carouselBlocks ?? []).filter((block) => block.image?.asset?.gatsbyImageData)
  const displayHeading = sanityIndexPage.displayHeading

  useSmoothLoopingScroll(blocks.length)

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
