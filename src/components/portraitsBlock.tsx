import * as React from "react"
import { GatsbyImage, IGatsbyImageData } from "gatsby-plugin-image"
import { withSizes } from "../utils/imageSizes"

type Image = {
  asset: {
    gatsbyImageData: IGatsbyImageData
  }
}

interface PortraitsBlockProps {
  imageAlt: string
  imageLeft?: Image
  imageRight?: Image
}

export const PortraitsBlock = ({ imageLeft, imageRight, imageAlt }: PortraitsBlockProps) => (
  <div className="project-portraits">
    {[imageLeft, imageRight].map((image, index) =>
      image?.asset ? (
        <GatsbyImage
          key={index}
          image={withSizes(image.asset.gatsbyImageData, "50vw")}
          alt={imageAlt}
          className="project-portrait"
        />
      ) : null
    )}
  </div>
)
