/**
 * One-off: the home page carousel now only takes single-image landscape blocks.
 * - landscapeBlock: imageLeft (falling back to imageRight) becomes `image`
 * - portraitBlock: removed from the carousel
 * - carouselSpeed / carouselAutoPlay: removed (no carousel any more)
 *
 *   npx sanity exec scripts/migrateCarouselBlocks.ts --with-user-token
 *
 * Runs against the dataset in sanity.cli.ts (staging by default).
 */
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2025-01-01'})

type Block = {_key: string; _type: string; image?: unknown; imageLeft?: unknown; imageRight?: unknown}

const docs = await client.fetch<{_id: string; carouselBlocks?: Block[]}[]>(
  `*[_type == "indexPage"]{_id, carouselBlocks}`,
  {},
  {perspective: 'raw'},
)

for (const doc of docs) {
  const before = doc.carouselBlocks ?? []
  const after = before
    .filter((b) => b._type === 'landscapeBlock')
    .map(({_key, _type, image, imageLeft, imageRight}) => ({_key, _type, image: image ?? imageLeft ?? imageRight}))
    .filter((b) => b.image)

  await client.patch(doc._id).set({carouselBlocks: after}).unset(['carouselSpeed', 'carouselAutoPlay']).commit()
  console.log(`${doc._id}: ${before.length} blocks -> ${after.length} landscape blocks`)
}
