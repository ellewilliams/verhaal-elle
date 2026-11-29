import {buildLegacyTheme, defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas'
import {structure, singletonTypes} from './structure'
import Logo from './components/Logo'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'ovv6mlxx'
const dataset = process.env.SANITY_STUDIO_DATASET || 'staging'

const theme = buildLegacyTheme({
  '--black': '#322e2f',
  '--white': '#edeae0',
  '--gray-base': '#322e2f',
  '--component-bg': '#edeae0',
  '--component-text-color': '#322e2f',
  '--brand-primary': '#322e2f',
  '--default-button-primary-color': '#322e2f',
  '--main-navigation-color': '#322e2f',
  '--main-navigation-color--inverted': '#edeae0',
  '--focus-color': '#322e2f',
})

export default defineConfig({
  name: 'default',
  title: dataset === 'production' ? 'Verhaal' : `Verhaal (${dataset})`,
  icon: Logo,
  projectId,
  dataset,
  theme,
  plugins: [structureTool({structure}), visionTool()],
  schema: {
    types: schemaTypes,
    // Singletons can't be created from the "New document" menu.
    templates: (templates) => templates.filter(({schemaType}) => !singletonTypes.has(schemaType)),
  },
  document: {
    // Singletons can't be duplicated or deleted.
    actions: (actions, {schemaType}) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : actions,
  },
})
