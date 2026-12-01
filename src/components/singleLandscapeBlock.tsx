import * as React from "react"
import { GatsbyImage, IGatsbyImageData } from "gatsby-plugin-image"
import { withSizes } from "../utils/imageSizes"

interface SingleLandscapeBlockProps {
  imageAlt: string
  image: {
    asset: {
      gatsbyImageData: IGatsbyImageData
    }
  }
}

export const SingleLandscapeBlock = ({ image, imageAlt }: SingleLandscapeBlockProps) =>
  image?.asset ? (
    <GatsbyImage
      image={withSizes(image.asset.gatsbyImageData, "100vw")}
      alt={imageAlt}
      className="project-landscape"
    />
  ) : null
