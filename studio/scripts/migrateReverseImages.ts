// Migrate reverse images.
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2025-01-01'})

type Block = {_key: string; _type: string; reverseImages?: boolean; imageLeft?: unknown; imageRight?: unknown}
type Project = {_id: string; block?: Block[]}

const projects = await client.fetch<Project[]>(
  `*[_type == "project" && count(block[defined(reverseImages)]) > 0]{_id, block}`,
  {},
  {perspective: 'raw'},
)

let swapped = 0
const tx = client.transaction()
for (const project of projects) {
  const block = (project.block ?? []).map(({reverseImages, ...rest}) => {
    if (!reverseImages) return rest
    swapped++
    const {imageLeft, imageRight, ...others} = rest
    return {...others, ...(imageRight ? {imageLeft: imageRight} : {}), ...(imageLeft ? {imageRight: imageLeft} : {})}
  })
  tx.patch(project._id, {set: {block}})
}
if (projects.length) await tx.commit()
console.log(`Removed reverseImages from ${projects.length} documents (${swapped} reversed pairs swapped) in "${client.config().dataset}".`)
