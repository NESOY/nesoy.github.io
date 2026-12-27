import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import FrontmatterLinks from "./quartz/components/FrontmatterLinks"

const config = await loadQuartzConfig()
export default config

const baseLayout = await loadQuartzLayout()
export const layout = await loadQuartzLayout({
  defaults: {
    beforeBody: [...(baseLayout.defaults.beforeBody ?? []), FrontmatterLinks()],
  },
})
