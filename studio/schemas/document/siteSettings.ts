// Defaults mirrored from /website.js (the Studio can't import that CommonJS file).
const siteMeta = {
  title: "Verhaal",
  description: "Verhaal is an architecture and interior studio founded in 2016 by Neydine Bak and Dewald Struwig in Sydney, Australia.",
}

export default {
  name: "siteSettings",
  type: "document",
  title: "Site Settings",
  fields: [
    {
      name: "title",
      title: "Site Title",
      type: "string",
      validation: (Rule: { required: () => void; }) => Rule.required(),
    },
    {
      name: "description",
      title: "Site Description",
      type: "text",
      validation: (Rule: { required: () => void; }) => Rule.required(),
    },
    {
      name: "email",
      title: "Contact Email",
      type: "string",
      validation: (Rule: { required: () => void; }) => Rule.required(),
    },
    {
      name: "number",
      title: "Contact Number + Address",
      type: "text",
      validation: (Rule: { required: () => void; }) => Rule.required(),
    },
    {
      name: "address",
      title: "Location",
      type: "text",
      validation: (Rule: { required: () => void; }) => Rule.required(),
    },
    {
      name: "facebookUrl",
      title: "Facebook Link",
      type: "string",
      validation: (Rule: { uri: (arg0: { scheme: string[]; }) => any; }) => Rule.uri({
        scheme: ['http', 'https']
      }),
    },
    {
      name: "instagramUrl",
      title: "Instagram Link",
      type: "string",
      validation: (Rule: { uri: (arg0: { scheme: string[]; }) => any; }) => Rule.uri({
        scheme: ['http', 'https']
      }),
    }
  ],
  initialValue: {
    title: siteMeta.title,
    description: siteMeta.description,
  },
  preview: {
    prepare: () => {
      return {
        title: "Settings"
      }
    }
  }
}
