// Migrate feature image to blocks.
import {getCliClient} from 'sanity/cli'
import {randomUUID} from 'node:crypto'

const client = getCliClient({apiVersion: '2025-01-01'})

type Figure = {_type?: string; asset?: {_ref: string}; [key: string]: unknown}
type Block = {_key: string; _type: string; image?: Figure}
type Project = {_id: string; heading?: string; featureImage?: Figure; block?: Block[]}

const projects = await client.fetch<Project[]>(
  `*[_type == "project"]{_id, heading, featureImage, block}`,
  {},
  {perspective: 'raw'},
)

let changed = 0
const tx = client.transaction()
for (const project of projects) {
  const ref = project.featureImage?.asset?._ref
  const blocks = project.block ?? []
  const first = blocks[0]
  if (!ref || (first?._type === 'singleLandscapeBlock' && first.image?.asset?._ref === ref)) continue

  const image = {...project.featureImage, _type: 'figure'}
  const block = {_key: randomUUID().replace(/-/g, '').slice(0, 12), _type: 'singleLandscapeBlock', image}
  tx.patch(project._id, {set: {block: [block, ...blocks]}})
  changed++
  console.log(`${project._id}  ${project.heading ?? ''}`)
}

if (changed) await tx.commit()
console.log(`\nAdded the feature image as the first block on ${changed} of ${projects.length} documents in "${client.config().dataset}".`)
