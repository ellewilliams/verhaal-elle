export default {
  name: 'landscapeBlock',
  title: 'Landscape Block',
  type: 'object',
  fields: [
    {
      name: 'image',
      type: 'figure',
      title: 'Image',
      description: "Landscape image",
      validation: (Rule: { required: () => void; }) => Rule.required(),
    },
  ],
  preview: {
    select: {
      media: 'image',
      alt: 'image.alt',
    },
    prepare: ({ media, alt }: { media?: object, alt?: string }) => ({
      title: alt || "Landscape Block",
      media,
    }),
  },
}
