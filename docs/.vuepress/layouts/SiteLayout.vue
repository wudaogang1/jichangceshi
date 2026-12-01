<script setup>
import { computed, ref } from 'vue'
import { Content, onContentUpdated, RouteLink } from 'vuepress/client'
import {
  useData,
  useNavbarConfig,
  useScrollPromise,
  useSidebarItems,
} from '@vuepress/theme-default/client'
import VPAutoLink from '@vuepress/theme-default/components/VPAutoLink.vue'
import VPFadeSlideYTransition from '@vuepress/theme-default/components/VPFadeSlideYTransition.vue'
import VPNavbar from '@vuepress/theme-default/components/VPNavbar.vue'
import VPPage from '@vuepress/theme-default/components/VPPage.vue'
import VPSidebar from '@vuepress/theme-default/components/VPSidebar.vue'
import ProviderReviewSummary from '../components/ProviderReviewSummary.vue'
import SiteFooter from '../components/SiteFooter.vue'
import { reviewByPath } from '../components/reviewCatalog.js'

const { frontmatter, page, themeLocale } = useData()
const navbarItems = useNavbarConfig()
const sidebarItems = useSidebarItems()
const scrollPromise = useScrollPromise()
const drawerOpen = ref(false)
const drawerToggle = ref(null)
const currentReview = computed(() => reviewByPath.get(page.value.path))

const showNavbar = computed(() => frontmatter.value.navbar ?? themeLocale.value.navbar ?? true)
const containerClasses = computed(() => [
  frontmatter.value.pageClass,
  {
    'no-navbar': !showNavbar.value,
    'no-sidebar': !sidebarItems.value.length,
    'sidebar-open': drawerOpen.value,
    'external-link-icon': frontmatter.value.externalLinkIcon ?? themeLocale.value.externalLinkIcon ?? true,
  },
])

onContentUpdated(() => {
  drawerOpen.value = false
})

function closeDrawerWithEscape() {
  if (!drawerOpen.value) return

  drawerOpen.value = false
  drawerToggle.value?.focus()
}

let touchStart
function startSwipe({ changedTouches: [touch] }) {
  touchStart = touch
}

function endSwipe({ changedTouches: [touch] }) {
  if (!touchStart || !touch) return

  const deltaX = touch.clientX - touchStart.clientX
  const deltaY = touch.clientY - touchStart.clientY
  if (Math.abs(deltaX) > Math.max(40, Math.abs(deltaY))) {
    if (deltaX < 0) drawerOpen.value = false
    if (deltaX > 0 && touchStart.clientX <= 80) drawerOpen.value = true
  }
  touchStart = undefined
}
</script>

<template>
  <div
    class="vp-theme-container site-layout"
    :class="containerClasses"
    vp-container
    @keydown.esc="closeDrawerWithEscape"
    @touchstart.passive="startSwipe"
    @touchend.passive="endSwipe"
  >
    <VPNavbar v-if="showNavbar">
      <template #before>
        <button
          ref="drawerToggle"
          class="site-drawer-toggle"
          type="button"
          :aria-label="drawerOpen ? '关闭目录' : '打开目录'"
          :aria-expanded="drawerOpen"
          aria-controls="site-sidebar"
          @click="drawerOpen = !drawerOpen"
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
      </template>
    </VPNavbar>
    <div class="vp-sidebar-mask" @click="drawerOpen = false"></div>
    <VPSidebar id="site-sidebar">
      <template #top>
        <nav v-if="showNavbar" class="site-mobile-nav" aria-label="站点导航">
          <template v-for="item in navbarItems" :key="item.text">
            <details v-if="'children' in item">
              <summary>{{ item.text }}</summary>
              <VPAutoLink
                v-for="link in item.children"
                :key="link.text"
                :config="link"
                @click="drawerOpen = false"
              />
            </details>
            <VPAutoLink v-else :config="item" @click="drawerOpen = false" />
          </template>
        </nav>
        <RouteLink v-if="sidebarItems.length" class="site-sidebar-title" to="/posts/">内容索引</RouteLink>
      </template>
    </VPSidebar>
    <VPFadeSlideYTransition
      @before-enter="scrollPromise.resolve"
      @before-leave="scrollPromise.pending"
    >
      <main v-if="frontmatter.home" class="vp-home">
        <div vp-content><Content /></div>
      </main>
      <VPPage v-else :key="page.path">
        <template #content-top>
          <ProviderReviewSummary v-if="currentReview" :review="currentReview" />
        </template>
        <template #bottom>
          <SiteFooter />
        </template>
      </VPPage>
    </VPFadeSlideYTransition>
  </div>
</template>
