// Migrate thumbnail.
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2025-01-01'})

type Project = {_id: string; featureImage?: {_type?: string; alt?: string}}

const projects = await client.fetch<Project[]>(
  `*[_type == "project" && defined(featureImage) && (featureImage._type != "image" || defined(featureImage.alt))]{_id, featureImage}`,
  {},
  {perspective: 'raw'},
)

const tx = client.transaction()
for (const project of projects) {
  tx.patch(project._id, {set: {'featureImage._type': 'image'}, unset: ['featureImage.alt']})
}
if (projects.length) await tx.commit()
console.log(`Converted ${projects.length} thumbnails to plain images without alt text in "${client.config().dataset}".`)
