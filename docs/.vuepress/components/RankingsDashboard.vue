<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { RouteLink, useRoute } from 'vuepress/client'
import ProviderCapabilityFilters from './ProviderCapabilityFilters.vue'
import ProviderLogo from './ProviderLogo.vue'
import { capabilityGroups, capabilityLabels } from './providerCapabilities.js'
import { findReviews, reviewBudgets, reviewCatalog, reviewSorts } from './reviewCatalog.js'

const route = useRoute()
const knownCapabilities = new Set(capabilityGroups.flatMap(({ options }) => options.map(([id]) => id)))
const providerPaths = reviewCatalog.map(({ path }) => path)
const lowestPrice = Math.min(...reviewCatalog.map(({ price }) => price))
const presets = [
  { label: '低月付', budget: '10', sort: 'price-asc' },
  { label: 'Clash 系列', features: ['clash'] },
  { label: '不限时流量包', features: ['no-expiry'] },
  { label: 'Netflix 解锁样本', features: ['netflix'] },
]

const keyword = ref('')
const maxPrice = ref('')
const sort = ref('recent')
const features = ref([])
const page = ref(1)
const heading = ref(null)
const shareUrl = ref('')
const shareMessage = ref('')
const pageSize = 10

const filters = computed(() => ({
  keyword: keyword.value,
  maxPrice: maxPrice.value,
  sort: sort.value,
  capabilities: features.value,
}))
const matches = computed(() => findReviews(filters.value))
const pageCount = computed(() => Math.max(1, Math.ceil(matches.value.length / pageSize)))
const offset = computed(() => (page.value - 1) * pageSize)
const visible = computed(() => matches.value.slice(offset.value, offset.value + pageSize))
const hasFilters = computed(() => Boolean(keyword.value || maxPrice.value || features.value.length || sort.value !== 'recent'))

watch(filters, () => {
  page.value = 1
  shareUrl.value = ''
  shareMessage.value = ''
}, { flush: 'sync' })

function applyPreset({ budget = '', sort: nextSort = 'recent', features: nextFeatures = [] } = {}) {
  keyword.value = ''
  maxPrice.value = budget
  sort.value = nextSort
  features.value = [...nextFeatures]
  page.value = 1
}

function readQuery(query) {
  const { q, budget, sort: querySort, features: queryFeatures } = query
  const nextFeatures = typeof queryFeatures === 'string' ? queryFeatures.split(',') : []
  applyPreset({
    budget: reviewBudgets.some((amount) => `${amount}` === budget) ? budget : '',
    sort: reviewSorts.some(({ value }) => value === querySort) ? querySort : 'recent',
    features: [...new Set(nextFeatures.filter((id) => knownCapabilities.has(id)))],
  })
  keyword.value = typeof q === 'string' ? q : ''
}

onMounted(() => readQuery(route.query))
watch(() => route.query, readQuery)

async function changePage(next) {
  page.value = next
  await nextTick()
  heading.value?.scrollIntoView({ block: 'start', behavior: 'instant' })
  heading.value?.focus({ preventScroll: true })
}

async function shareFilters() {
  const url = new URL(route.path, window.location.origin)
  if (keyword.value.trim()) url.searchParams.set('q', keyword.value.trim())
  if (maxPrice.value) url.searchParams.set('budget', maxPrice.value)
  if (sort.value !== 'recent') url.searchParams.set('sort', sort.value)
  if (features.value.length) url.searchParams.set('features', features.value.join(','))

  const link = url.href
  shareUrl.value = ''
  shareMessage.value = ''
  try {
    await navigator.clipboard.writeText(link)
    shareMessage.value = '已复制当前筛选链接'
  } catch {
    shareUrl.value = link
    shareMessage.value = '可手动复制下方链接'
  }
}
</script>

<template>
  <div class="rankings-dashboard">
    <header class="rankings-hero">
      <div>
        <h1>机场排行</h1>
        <p>按月付预算、客户端、节点地区和解锁样本筛选本站测评。选中的功能可组合使用。</p>
        <div class="rankings-hero-links">
          <RouteLink to="/posts/airport-compare">完整套餐价格表 <span aria-hidden="true">→</span></RouteLink>
          <RouteLink to="/posts/airport-price-ranking">月付与不限时价格榜 <span aria-hidden="true">→</span></RouteLink>
          <RouteLink to="/about#信息来源与证据分级">数据与排序口径 <span aria-hidden="true">→</span></RouteLink>
        </div>
      </div>
      <dl>
        <div><dt>已收录</dt><dd>{{ reviewCatalog.length }} <span>家</span></dd></div>
        <div><dt>记录月付低至</dt><dd>¥{{ lowestPrice }}</dd></div>
        <div><dt>最近测评更新</dt><dd class="rankings-latest"><time :datetime="reviewCatalog[0].date">{{ reviewCatalog[0].date }}</time></dd></div>
      </dl>
    </header>

    <section class="rankings-filter panel" aria-labelledby="rankings-filter-title">
      <h2 id="rankings-filter-title">搜索与分类筛选</h2>
      <form role="search" aria-label="机场排行筛选" @submit.prevent>
        <div class="review-filter-bar">
          <label class="review-filter-field review-filter-search">
            <span>机场或功能</span>
            <input v-model="keyword" type="search" placeholder="例如 小明Cloud、Clash 或 Netflix" aria-controls="rankings-results" />
          </label>
          <label class="review-filter-field">
            <span>月付预算</span>
            <select v-model="maxPrice" aria-controls="rankings-results">
              <option value="">不限预算</option>
              <option v-for="amount in reviewBudgets" :key="amount" :value="String(amount)">¥{{ amount }} 及以下</option>
            </select>
          </label>
          <label class="review-filter-field">
            <span>排序</span>
            <select v-model="sort" aria-controls="rankings-results">
              <option v-for="option in reviewSorts" :key="option.value" :value="option.value">{{ option.label }}</option>
            </select>
          </label>
        </div>
        <div class="rankings-presets" role="group" aria-label="快捷筛选">
          <span>快捷筛选</span>
          <button v-for="preset in presets" :key="preset.label" type="button" @click="applyPreset(preset)">{{ preset.label }}</button>
        </div>
        <ProviderCapabilityFilters v-model="features" :paths="providerPaths" />
        <div class="rankings-filter-actions">
          <p class="review-filter-status" role="status">符合条件 {{ matches.length }} 家，共收录 {{ reviewCatalog.length }} 家</p>
          <div>
            <button type="button" class="review-filter-reset" :disabled="!hasFilters" @click="applyPreset()">重置筛选</button>
            <button type="button" class="review-filter-reset" @click="shareFilters">分享筛选</button>
          </div>
        </div>
        <p v-if="shareMessage" class="review-filter-status rankings-share-status" role="status">{{ shareMessage }}</p>
        <input v-if="shareUrl" class="rankings-share-input" aria-label="当前筛选链接" :value="shareUrl" readonly @focus="$event.target.select()" />
      </form>
    </section>

    <section id="rankings-results" class="rankings-results panel" aria-labelledby="rankings-results-title">
      <div class="rankings-results-heading">
        <div>
          <h2 id="rankings-results-title" ref="heading" tabindex="-1">机场列表</h2>
          <p>月付是测评记录的入门原价或 30 天付款金额。序号随当前排序变化。</p>
        </div>
        <RouteLink to="/posts/#单项测评">全部文章 <span aria-hidden="true">→</span></RouteLink>
      </div>
      <table class="rankings-table" aria-labelledby="rankings-results-title">
        <thead>
          <tr>
            <th scope="col">序号</th>
            <th scope="col">机场</th>
            <th scope="col">月付</th>
            <th scope="col" class="rankings-capability-column">功能记录</th>
            <th scope="col" class="rankings-date-column">更新日期</th>
            <th scope="col">入口</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(review, index) in visible" :key="review.path">
            <td class="rankings-index">{{ offset + index + 1 }}</td>
            <th scope="row">
              <div class="rankings-provider">
                <ProviderLogo :path="review.path" />
                <div>
                  <RouteLink :to="review.path">{{ review.name }}</RouteLink>
                  <small>{{ review.focus }}</small>
                </div>
              </div>
            </th>
            <td><strong class="rankings-price">¥{{ review.price }}</strong><small v-if="review.priceNote" class="rankings-price-note">{{ review.priceNote }}</small></td>
            <td class="rankings-capability-column">
              <div class="rankings-tags">
                <span v-for="label in capabilityLabels(review.path, features).slice(0, 3)" :key="label">{{ label }}</span>
              </div>
            </td>
            <td class="rankings-date-column"><time :datetime="review.date">{{ review.date }}</time></td>
            <td><RouteLink class="dashboard-report-link" :to="review.path" :aria-label="'查看' + review.name + '测评'">测评 <span aria-hidden="true">↗</span></RouteLink></td>
          </tr>
          <tr v-if="!visible.length"><td class="rankings-empty" colspan="6">没有符合条件的机场。可调整预算或减少所选功能。</td></tr>
        </tbody>
      </table>
      <nav v-if="pageCount > 1" class="rankings-pager" aria-label="机场排行分页">
        <button type="button" :disabled="page === 1" @click="changePage(page - 1)">上一页</button>
        <button v-for="number in pageCount" :key="number" type="button" :aria-current="page === number ? 'page' : undefined" :aria-label="'第 ' + number + ' 页'" @click="changePage(number)">{{ number }}</button>
        <button type="button" :disabled="page === pageCount" @click="changePage(page + 1)">下一页</button>
      </nav>
    </section>
  </div>
</template>
