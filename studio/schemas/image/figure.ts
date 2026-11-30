export default {
  name: "figure",
  title: "Image",
  type: "image",
  options: {
    hotspot: true,
  },
  fields: [
    {
      name: "alt",
      type: "string",
      title: "Alternative text",
      description: "Important for SEO and accessiblity.",
      options: {
        isHighlighted: true,
      },
    },
  ],
  preview: {
    select: {
      imageUrl: "asset.url",
      title: "caption",
    },
    prepare: (selection: { imageUrl: any }) => {
      const { imageUrl } = selection
      return {
        imageUrl: imageUrl,
        title: "Image"
      }
    }
  },
}
