export const projectImageAlt = (heading?: string, location?: string) =>
  [heading, "a Verhaal project"].filter(Boolean).join(", ") + (location ? ` in ${location}` : "")
