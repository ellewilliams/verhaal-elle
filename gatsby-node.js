const path = require('path')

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
      allSanityProject(sort: { orderRank: ASC }) {
        nodes {
          id
          slug {
            current
          }
        }
      }
    }
  `)
  const nodes = projects.data.allSanityProject.nodes
  nodes.forEach((node, index) => {
    const next = nodes[(index + 1) % nodes.length]
    createPage({
      path: `projects/${node.slug.current}`,
      component: path.resolve('./src/templates/project.tsx'),
      context: {
        id: node.id,
        nextSlug: next.slug.current,
      },
    })
  })
}

// SVG markup.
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
