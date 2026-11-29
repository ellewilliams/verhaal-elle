/**
 * One-off: copy the old numeric `order` (v2 order-documents plugin) into `orderRank`
 * (used by @sanity/orderable-document-list and the Gatsby projects query).
 *
 *   npx sanity exec scripts/migrateProjectOrder.ts --with-user-token
 *
 * Runs against the dataset in sanity.cli.ts (staging by default). To run it on
 * production when this branch goes live:
 *   SANITY_STUDIO_DATASET=production npx sanity exec scripts/migrateProjectOrder.ts --with-user-token
 */
import {getCliClient} from 'sanity/cli'
import {LexoRank} from 'lexorank'

const client = getCliClient({apiVersion: '2025-01-01'})

type Project = {_id: string; heading?: string; order?: number}

const projects = await client.fetch<Project[]>(
  `*[_type == "project"] | order(coalesce(order, 999999) asc, _createdAt asc){_id, heading, order}`,
  {},
  {perspective: 'raw'},
)

// Drafts share their published document's position.
const byBaseId = new Map<string, Project[]>()
for (const p of projects) {
  const baseId = p._id.replace(/^drafts\./, '')
  byBaseId.set(baseId, [...(byBaseId.get(baseId) ?? []), p])
}

let rank = LexoRank.min()
const tx = client.transaction()
for (const [, docs] of byBaseId) {
  rank = rank.genNext().genNext()
  for (const doc of docs) tx.patch(doc._id, {set: {orderRank: rank.toString()}})
  console.log(`${rank.toString()}  ${docs[0].heading ?? docs[0]._id}`)
}

await tx.commit({visibility: 'async'})
console.log(`\nSet orderRank on ${projects.length} documents (${byBaseId.size} projects) in "${client.config().dataset}".`)
