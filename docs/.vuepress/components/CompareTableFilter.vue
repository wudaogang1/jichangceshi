<script setup>
import { computed, onMounted, ref, shallowRef, watchEffect } from 'vue'
import ProviderCapabilityFilters from './ProviderCapabilityFilters.vue'
import { matchesCapabilities } from './providerCapabilities.js'

const props = defineProps({
  label: { type: String, required: true },
  providerColumn: { type: Number, default: 1 },
  priceColumn: { type: Number, default: 3 },
})

const tableContent = ref(null)
const rows = shallowRef([])
const keyword = ref('')
const maxAmount = ref('')
const selectedCapabilities = ref([])
const normalizeName = (name) => name.normalize('NFKC').toLowerCase().replace(/\s+/g, '')
const providerPaths = computed(() => [...new Set(rows.value.map((row) => row.path).filter(Boolean))])

const matchingRows = computed(() => {
  const name = normalizeName(keyword.value)
  const price = maxAmount.value === '' ? null : Number(maxAmount.value)
  const capabilities = selectedCapabilities.value

  return rows.value.filter((row) =>
    row.name.includes(name)
    && (price === null || (row.amount !== null && row.amount <= price))
    && (!capabilities.length || (row.path !== '' && matchesCapabilities(row.path, capabilities))),
  )
})

onMounted(() => {
  // Keep the article table as the single source for both SSR and filtering.
  const table = tableContent.value.querySelector('table')
  if (!table) return

  rows.value = Array.from(table.tBodies).flatMap((tbody) => Array.from(tbody.rows, (element) => {
    const provider = element.cells[props.providerColumn]
    const link = provider?.querySelector('a[href^="/posts/"]')
    const name = link?.textContent.trim() ?? provider?.firstChild?.textContent?.trim() ?? ''
    const path = link?.pathname.replace(/\/$/, '').replace(/\.html$/, '') ?? ''
    const price = element.cells[props.priceColumn]?.textContent.trim() ?? ''
    const amounts = [...price.matchAll(/[¥￥]\s*(\d[\d,]*(?:\.\d+)?)/gu)]
      .map(([, amount]) => Number(amount.replaceAll(',', '')))

    return { element, name: normalizeName(name), path, amount: amounts.length ? Math.min(...amounts) : null }
  }))
})

watchEffect(() => {
  const matches = new Set(matchingRows.value)
  for (const row of rows.value) row.element.hidden = !matches.has(row)
})

function resetFilters() {
  keyword.value = ''
  maxAmount.value = ''
  selectedCapabilities.value = []
}
</script>

<template>
  <div class="comparison-table-filter">
    <fieldset v-if="rows.length" class="comparison-filter-controls">
      <legend>{{ label }}筛选</legend>
      <div class="review-filter-bar">
        <label class="review-filter-field review-filter-search">
          <span>机场名称</span>
          <input v-model="keyword" type="search" placeholder="输入机场名称" autocomplete="off" />
        </label>
        <label class="review-filter-field">
          <span>最高标价（元）</span>
          <input v-model="maxAmount" type="number" inputmode="decimal" min="0" step="0.01" placeholder="不限" />
        </label>
        <button class="review-filter-reset" type="button" @click="resetFilters">清除筛选</button>
      </div>
      <p class="comparison-filter-note">按套餐列的最低标价筛选。付款周期见表格。</p>
      <ProviderCapabilityFilters v-model="selectedCapabilities" :paths="providerPaths" compact />
      <p class="review-filter-status" role="status">
        显示 {{ matchingRows.length }} / {{ rows.length }} 条记录
        <span v-if="!matchingRows.length"> · 未找到符合条件的套餐</span>
      </p>
    </fieldset>
    <div ref="tableContent" class="comparison-filter-table"><slot /></div>
  </div>
</template>

<style scoped>
.comparison-filter-controls {
  min-inline-size: 0;
  margin: 1.2rem 0 0;
  padding: 0.8rem 1rem;
  border: 1px solid var(--site-c-border);
  border-radius: 11px;
  background: var(--site-c-surface);
}

.comparison-filter-controls legend {
  padding-inline: 0.35rem;
  color: var(--site-c-ink);
  font-size: 0.9rem;
  font-weight: 700;
}

.comparison-filter-controls :deep(input[type='number']) {
  inline-size: min(100%, 10rem);
}

.comparison-filter-controls .comparison-filter-note {
  margin-block: 0.4rem 0.55rem;
  color: var(--site-c-muted);
  font-size: 0.84rem;
}

.comparison-filter-table :deep(table) {
  margin-block-start: 0.85rem;
}

.comparison-filter-table :deep(tr[hidden]) {
  display: none;
}
</style>
