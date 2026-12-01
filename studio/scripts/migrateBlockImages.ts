// Migrate block images.
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2025-01-01'})

type Img = {_type?: string; alt?: string; [key: string]: unknown}
type Block = {_key: string; _type: string; [key: string]: unknown}
type Project = {_id: string; block?: Block[]}

const FIELDS: Record<string, string[]> = {singleLandscapeBlock: ['image'], portraitsBlock: ['imageLeft', 'imageRight']}

const plain = (img: Img) => {
  const {alt, ...rest} = img
  return {...rest, _type: 'image'}
}
const needsChange = (img?: Img) => !!img && (img._type !== 'image' || img.alt !== undefined)

const projects = await client.fetch<Project[]>(`*[_type == "project" && defined(block)]{_id, block}`, {}, {perspective: 'raw'})

let docs = 0
let images = 0
const tx = client.transaction()
for (const project of projects) {
  let changed = false
  const block = (project.block ?? []).map((b) => {
    const next: Block = {...b}
    for (const field of FIELDS[b._type] ?? []) {
      const img = b[field] as Img | undefined
      if (needsChange(img)) {
        next[field] = plain(img as Img)
        changed = true
        images++
      }
    }
    return next
  })
  if (changed) {
    tx.patch(project._id, {set: {block}})
    docs++
  }
}
if (docs) await tx.commit()
console.log(`Converted ${images} block images in ${docs} documents to plain images without alt text in "${client.config().dataset}".`)
