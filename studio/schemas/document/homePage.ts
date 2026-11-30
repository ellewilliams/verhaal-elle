export default {
  name: "indexPage",
  type: "document",
  title: "Home Page",
  fields: [
    {
      name: "displayHeading",
      title: "Display Heading",
      type: "figure",
      validation: (Rule: { required: () => void; }) => Rule.required(),
    },
    {
      name: "carouselBlocks",
      title: "Images",
      description: "Full-width images, stacked down the page in this order",
      type: "array",
      of: [{ type: "landscapeBlock" }],
    }
  ],
  preview: {
    prepare: () => ({ title: "Home Page" }),
  },
}
