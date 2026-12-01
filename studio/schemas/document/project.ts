import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list"
import { ColourSwatchInput } from "../../components/ColourSwatchInput"
import { projectColours } from "../colours"

export default {
  name: "project",
  type: "document",
  title: "Projects",
  fields: [
    {
      name: "featureImage",
      title: "Thumbnail",
      description: "Shown on the projects page grid",
      type: "image",
      options: { hotspot: true },
      validation: (Rule: { required: () => void; }) => Rule.required(),
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule: { required: () => void; }) => Rule.required(),
    },
		{
      name: "location",
      title: "Location",
      type: "string",
      validation: (Rule: { required: () => void; }) => Rule.required(),
    },
    {
      name: "colour",
      title: "Colour",
      description: "Background colour for the top of the project page",
      type: "string",
      options: { list: projectColours },
      components: { input: ColourSwatchInput },
    },
    {
      name: "description",
      title: "Description",
      type: "text",
    },
    {
      name: "projectDetails",
      title: "Project Details",
      type: "text",
    },
    {
      name: "block",
      title: "Content Blocks",
      description: "Repeatable content layout blocks",
      type: "array",
      of: [
        { type: "portraitsBlock" },
        { type: "singleLandscapeBlock" },
      ],
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'heading',
        maxLength: 200,
        slugify: (input: string) => input.toLowerCase().replace(/\s+/g, '-').slice(0, 200),
      },
      validation: (Rule: { required: () => void; }) => Rule.required(),
    },
    {
      name: "order",
      title: "Order",
      type: "number",
      hidden: true,
    },
    orderRankField({ type: "project" }),
  ],
  orderings: [orderRankOrdering],
  preview: {
    select: {
      media: "featureImage",
      title: "heading",
    },
  },
  prepare: (selection: { media: string, title: string }) => {
    const { media, title } = selection
    return {
      title: title,
      media: media,
    }
  }
}
