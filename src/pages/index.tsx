import * as React from "react"
import Layout from "../components/layout"
import SEO from "../components/seo"
import { GatsbyImage, IGatsbyImageData } from "gatsby-plugin-image"
import { useIndexPageQuery } from "../queries/useIndexPageQuery"
import { shiftLenis, syncLenis } from "../utils/smoothScroll"

// Responsive images.
const MAX_IMAGE_WIDTH = 2560

const capSrcSet = (srcSet: string) =>
  srcSet
    .split(/,(?=\s*https?:\/\/)/)
    .filter((candidate) => parseInt(candidate.trim().split(/\s+/)[1] ?? "0", 10) <= MAX_IMAGE_WIDTH)
    .join(",")

const responsiveImage = (image: IGatsbyImageData): IGatsbyImageData => {
  const ratio = image.width / image.height
  const sizes = [`(max-width: 767px) ${Math.round(Math.max(1, ratio) * 100)}vw`]
  if (ratio > 4 / 3) {
    sizes.push(`(max-aspect-ratio: 4/3) ${Math.round(ratio * 75)}vw`)
    sizes.push(`(max-aspect-ratio: ${Math.round(ratio * 1000)}/1000) ${Math.round(ratio * 100)}vh`)
  }
  sizes.push("100vw")
  const value = sizes.join(", ")

  return {
    ...image,
    images: {
      ...image.images,
      fallback: image.images.fallback && {
        ...image.images.fallback,
        srcSet: image.images.fallback.srcSet && capSrcSet(image.images.fallback.srcSet),
        sizes: value,
      },
      sources: image.images.sources?.map((source) => ({ ...source, srcSet: capSrcSet(source.srcSet), sizes: value })),
    },
  }
}

// Smooth scroll loop.
const LOOP_COPIES = [0, 1, 2]

const useSmoothLoopingScroll = (count: number) => {
  React.useEffect(() => {
    if (count === 0) return

    let loopHeight = 0

    const measure = () => {
      const images = document.querySelectorAll<HTMLElement>(".home-image")
      const first = images[0]
      const second = images[count]
      loopHeight =
        first && second ? second.getBoundingClientRect().top - first.getBoundingClientRect().top : 0
    }

    measure()
    if (loopHeight > 0) {
      window.scrollTo({ top: loopHeight, behavior: "instant" as ScrollBehavior })

      if (document.readyState !== "complete") {
        let interacted = false
        const markInteracted = () => (interacted = true)
        const events = ["wheel", "touchstart", "keydown", "pointerdown"]
        events.forEach((name) => window.addEventListener(name, markInteracted, { once: true, passive: true }))
        window.addEventListener(
          "load",
          () => {
            events.forEach((name) => window.removeEventListener(name, markInteracted))
            if (!interacted) window.scrollTo({ top: loopHeight, behavior: "instant" as ScrollBehavior })
          },
          { once: true }
        )
      }
    }

    const lenis = syncLenis()
    if (!lenis) return

    const unsubscribe = lenis.on("scroll", () => {
      if (loopHeight <= 0 || !document.querySelector(".page-home .home-image")) return
      if (document.querySelector(".content-wrapper.menu--framed")) return
      if (lenis.animatedScroll >= loopHeight * 2) shiftLenis(lenis, -loopHeight)
      else if (lenis.animatedScroll < loopHeight) shiftLenis(lenis, loopHeight)
    })

    window.addEventListener("resize", measure)
    return () => {
      window.removeEventListener("resize", measure)
      unsubscribe()
    }
  }, [count])
}

const IndexPage = () => {
  const { sanityIndexPage } = useIndexPageQuery()
  const blocks = (sanityIndexPage.carouselBlocks ?? []).filter((block) => block.image?.asset?.gatsbyImageData)
  const displayHeading = sanityIndexPage.displayHeading

  useSmoothLoopingScroll(blocks.length)

  const tagline = displayHeading.asset.svgMarkup ? (
    <div
      className="display-heading"
      role="img"
      aria-label={displayHeading.alt}
      dangerouslySetInnerHTML={{ __html: displayHeading.asset.svgMarkup }}
    />
  ) : (
    <img className="display-heading" src={displayHeading.asset.url} alt={displayHeading.alt} />
  )

  return (
    <Layout className="home" overlay={tagline}>
      <SEO title="Verhaal: Stories, Formed." noTemplate />
      {LOOP_COPIES.map((copy) =>
        blocks.map((block, index) => (
          <GatsbyImage
            key={`${block._key}-${copy}`}
            className="home-image"
            aria-hidden={copy > 0 ? true : undefined}
            image={responsiveImage(block.image!.asset!.gatsbyImageData)}
            alt={copy > 0 ? "" : block.image?.alt || ""}
            objectFit="cover"
            loading="eager"
            {...{ fetchpriority: copy === 0 && index === 0 ? "high" : "auto" }}
          />
        ))
      )}
    </Layout>
  )
}

export default IndexPage
