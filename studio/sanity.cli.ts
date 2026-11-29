import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'ovv6mlxx',
    dataset: process.env.SANITY_STUDIO_DATASET || 'staging',
  },
  // Deployed with `yarn deploy` to https://verhaal-staging.sanity.studio
  studioHost: 'verhaal-staging',
  deployment: {
    appId: 'dd0zzq8xle2necsyyxz7tasd',
  },
})
