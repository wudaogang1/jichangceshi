<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouteLink } from 'vuepress/client'
import updates from '@temp/editorial/news-updates.js'
import ProviderLogo from './ProviderLogo.vue'

const filtersReady = ref(false)
const keyword = ref('')
const category = ref('')
const month = ref('')
const categories = [...new Set(updates.map((update) => update.category))]
const months = [...new Set(updates.map((update) => update.updated.slice(0, 7)))]
const normalize = (value) => value.trim().normalize('NFKC').toLowerCase()

const visibleUpdates = computed(() => {
  const query = normalize(keyword.value)

  return updates.filter((update) =>
    (!category.value || update.category === category.value)
    && (!month.value || update.updated.startsWith(month.value))
    && normalize(`${update.title} ${update.description}`).includes(query),
  )
})

onMounted(() => { filtersReady.value = true })

function resetFilters() {
  keyword.value = ''
  category.value = ''
  month.value = ''
}
</script>

<template>
  <section class="news-updates" aria-label="文章更新列表">
    <form v-if="filtersReady" class="news-controls" role="search" aria-label="筛选站内动态" @submit.prevent @reset.prevent="resetFilters">
      <div class="review-filter-bar">
        <label class="review-filter-field review-filter-search">
          <span>关键词</span>
          <input v-model="keyword" type="search" placeholder="搜索标题或摘要" autocomplete="off" />
        </label>
        <label class="review-filter-field">
          <span>内容类别</span>
          <select v-model="category">
            <option value="">全部类别</option>
            <option v-for="option in categories" :key="option" :value="option">{{ option }}</option>
          </select>
        </label>
        <label class="review-filter-field">
          <span>更新月份</span>
          <select v-model="month">
            <option value="">全部月份</option>
            <option v-for="option in months" :key="option" :value="option">{{ option }}</option>
          </select>
        </label>
        <button class="review-filter-reset" type="reset" :disabled="!keyword && !category && !month">重置筛选</button>
      </div>
    </form>

    <p class="review-filter-status news-count" role="status">显示 {{ visibleUpdates.length }} / {{ updates.length }} 篇文章</p>

    <ol v-if="visibleUpdates.length" class="news-list">
      <li v-for="update in visibleUpdates" :key="update.path" class="news-entry">
        <div class="news-date">
          <time :datetime="update.updated">{{ update.updated }}</time>
          <span>{{ update.published === update.updated ? '发布' : '更新' }}</span>
        </div>
        <article class="news-item">
          <span class="news-category">{{ update.category }}</span>
          <h2>
            <RouteLink :to="update.path" :class="{ 'provider-name-with-logo': update.category === '机场测评' }">
              <ProviderLogo v-if="update.category === '机场测评'" :path="update.path" />
              <span>{{ update.title }} <span class="news-arrow" aria-hidden="true">↗</span></span>
            </RouteLink>
          </h2>
          <p v-if="update.description">{{ update.description }}</p>
        </article>
      </li>
    </ol>
    <p v-else class="news-empty">没有找到符合条件的动态。</p>
  </section>
</template>

<style scoped>
.news-updates {
  margin-block-start: 1.7rem;
}

.news-controls {
  padding: 1rem;
  border: 1px solid var(--site-c-border);
  border-radius: 12px;
  background: var(--site-c-surface);
}

.news-count {
  margin-block: 0.75rem 0.55rem;
}

.news-list {
  margin: 0;
  padding: 0;
  border-block-start: 1px solid var(--site-c-border);
  list-style: none;
}

.news-entry {
  display: grid;
  grid-template-columns: 7rem minmax(0, 1fr);
  gap: 1rem;
  padding-block: 1.1rem;
  border-block-end: 1px solid var(--site-c-border);
}

.news-date {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  color: var(--site-c-muted);
  font-size: 0.82rem;
  line-height: 1.45;
}

.news-date time {
  color: var(--site-c-ink);
  font-weight: 690;
  font-variant-numeric: tabular-nums;
}

.news-category {
  display: inline-block;
  padding: 0.12rem 0.42rem;
  border-radius: 5px;
  background: var(--vp-c-accent-soft);
  color: var(--vp-c-accent);
  font-size: 0.73rem;
  font-weight: 710;
}

.news-item h2 {
  margin: 0.42rem 0 0;
  padding: 0;
  border: 0;
  font-size: clamp(1.04rem, 2vw, 1.21rem);
  line-height: 1.55;
}

.news-item h2 a:not(.header-anchor) {
  color: var(--site-c-ink);
  font-weight: 730;
  text-decoration: none;
}

.news-item h2 a:hover,
.news-item .news-arrow {
  color: var(--vp-c-accent);
}

.news-item p {
  margin: 0.3rem 0 0;
  color: var(--site-c-muted);
  font-size: 0.89rem;
  line-height: 1.65;
}

.news-empty {
  margin-block: 1rem;
  padding: 1rem;
  border: 1px solid var(--site-c-border);
  border-radius: 10px;
  color: var(--site-c-muted);
}

@media (max-width: 520px) {
  .news-controls {
    padding: 0.75rem;
  }

  .news-entry {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.45rem;
    padding-block: 0.95rem;
  }

  .news-date {
    flex-direction: row;
    align-items: center;
    gap: 0.55rem;
  }
}
</style>
