import { defineClientConfig } from 'vuepress/client'
import AffiliateDisclosure from './components/AffiliateDisclosure.vue'
import AirportInvite from './components/AirportInvite.vue'
import SiteLayout from './layouts/SiteLayout.vue'
import SiteNotFound from './layouts/SiteNotFound.vue'

export default defineClientConfig({
  enhance({ app, router }) {
    app.component('AffiliateDisclosure', AffiliateDisclosure)
    app.component('AirportInvite', AirportInvite)

    const scrollBehavior = router.options.scrollBehavior
    router.options.scrollBehavior = async (to, from, savedPosition) => {
      const position = await scrollBehavior(to, from, savedPosition)
      if (!position?.el || !to.hash) return position

      // Vue Router uses coordinates, so apply the same spacing as native anchors.
      const target = document.getElementById(to.hash.slice(1))
      const offset = target ? parseFloat(getComputedStyle(target).scrollMarginTop) : 0
      return offset ? { ...position, top: offset } : position
    }
  },
  layouts: {
    Layout: SiteLayout,
    NotFound: SiteNotFound,
  },
})
