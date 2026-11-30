const path = require('path')

// Mapbox
exports.onCreateWebpackConfig = ({ stage, loaders, actions }) => {
  if (stage === "build-html") {
    actions.setWebpackConfig({
      module: {
        rules: [
          {
            test: /@mapbox/,
            use: loaders.null(),
          },
          {
            test: /mapbox-gl/,
            use: loaders.null(),
          },
        ],
      },
    })
  }
}

// Locomotive
exports.onCreateWebpackConfig = ({ stage, loaders, actions }) => {
  if (stage === "build-html" || stage === "develop-html") {
    actions.setWebpackConfig({
      module: {
        rules: [
          {
            test: /locomotive-scroll/,
            use: loaders.null(),
          },
        ],
      },
    })
  }
}

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions

  const projects = await graphql(`
    {
      allSanityProject {
        edges {
          next {
            id
            slug {
              current
            }
            featureImage {
              asset {
                gatsbyImageData(
                  placeholder: NONE
                  formats: [AUTO, WEBP]
                )
              }
              alt
            }
            heading
						location
          }
          previous {
            id
            slug {
              current
            }
            featureImage {
              asset {
                gatsbyImageData(
                  placeholder: NONE
                  formats: [AUTO, WEBP]
                )
              }
              alt
            }
            heading
          }
          node {
            id
            slug {
              current
            }
          }
        }
      }
    }
  `)
  projects.data.allSanityProject.edges.forEach(({ node, next, previous }) => {
    createPage({
      path: `projects/${node.slug.current}`,
      component: path.resolve('./src/templates/project.tsx'),
      context: {
        id: node.id,
        next: next,
        previous: previous,
      },
    })
  })
}

// Inline SVG markup for Sanity image assets, fetched at build time, so SVGs (e.g. the
// home page display heading) can be recoloured with CSS. Fetching server-side avoids
// the Sanity CDN's CORS check that blocks CSS masks / client-side fetches.
const svgCache = new Map()
exports.createResolvers = ({ createResolvers }) => {
  createResolvers({
    SanityImageAsset: {
      svgMarkup: {
        type: "String",
        resolve: async (source) => {
          if (source.extension !== "svg" || !source.url) return null
          if (!svgCache.has(source.url)) {
            svgCache.set(
              source.url,
              fetch(source.url)
                .then((res) => (res.ok ? res.text() : null))
                .catch(() => null)
            )
          }
          return svgCache.get(source.url)
        },
      },
    },
  })
}
