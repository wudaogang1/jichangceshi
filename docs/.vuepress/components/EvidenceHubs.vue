<script setup>
import { computed, ref } from 'vue'
import { RouteLink } from 'vuepress/client'
import updates from '@temp/editorial/news-updates.js'
import ProviderLogo from './ProviderLogo.vue'
import { deals, risks } from './evidenceHubRecords.js'

const { view } = defineProps({
  view: { type: String, required: true },
})

const page = {
  reports: {
    title: '机场测评月度报告',
    description: '按月份回看本站新增与更新的机场测评，查找对应的套餐、客户端与节点证据。',
    dataset: '测评动态',
    note: '以文章标注的发布日期和最近更新日期归档。链接指向当前文章版本。',
    link: '/news/',
    linkLabel: '查看全部站内动态',
  },
  deals: {
    title: '机场优惠记录',
    description: '查看本站核对过的优惠码、适用条件和当时的报价。支付前以所选套餐的当前结算页为准。',
    dataset: '优惠记录',
    note: '列表为历史核查记录。公告、验券结果与最终应付金额按证据分别标注。',
    link: '/about#排行与筛选口径',
    linkLabel: '查看记录口径',
  },
  risks: {
    title: '机场风险与使用限制',
    description: '购买前核对测评中记录的有效期、续费退款、客户端兼容与节点状态。',
    dataset: '风险记录',
    note: '这里列出有来源的条款差异与历史节点快照。服务当前状态应以当时可查的资料为准。',
    link: '/posts/airport-speed-test',
    linkLabel: '机场测速与排查方法',
  },
}[view]

const isArchive = view === 'reports'
const isDeals = view === 'deals'
const keyword = ref('')
const category = ref('')
const search = ref(null)

const events = updates.filter(({ category }) => category === '机场测评')
  .flatMap(({ path, title, description, published, updated }) => {
    const article = { path, title, detail: description }
    const history = [{ ...article, date: updated, type: published === updated ? '发布' : '更新' }]

    if (published && published !== updated) {
      history.push({ ...article, date: published, type: '发布' })
    }

    return history
  })
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'zh-CN'))

const records = isArchive ? events : (isDeals ? deals : risks)
const groupByMonth = new Map()
for (const event of events) {
  const month = event.date.slice(0, 7)
  if (!groupByMonth.has(month)) groupByMonth.set(month, [])
  groupByMonth.get(month).push(event)
}
const categories = isArchive
  ? [...groupByMonth.keys()]
  : [...new Set(records.map(({ type }) => type))]

const normalize = (value) => value.normalize('NFKC').trim().toLowerCase()

const filteredRecords = computed(() => {
  const query = normalize(keyword.value)

  return records.filter(({ date, type, name, slug, code, title, detail }) =>
    (!category.value || (isArchive ? date.startsWith(category.value) : type === category.value))
    && (!query || normalize([name, slug, code, title, detail].filter(Boolean).join(' ')).includes(query)),
  )
})

const visibleMonths = computed(() => (category.value ? [category.value] : categories))

function monthLabel(month) {
  return `${month.slice(0, 4)} 年 ${Number(month.slice(5))} 月`
}

function archiveSummary(items) {
  const published = items.filter(({ type }) => type === '发布').length
  return `发布 ${published} 篇 · 更新 ${items.length - published} 篇`
}

function clearFilters() {
  keyword.value = ''
  category.value = ''
  search.value?.focus()
}
</script>

<template>
  <div class="evidence-hub-content">
    <header class="evidence-hub-hero">
      <div>
        <h1>{{ page.title }}</h1>
        <p>{{ page.description }}</p>
        <RouteLink :to="page.link">{{ page.linkLabel }} <span aria-hidden="true">→</span></RouteLink>
      </div>
      <dl>
        <div>
          <dt>收录{{ page.dataset }}</dt>
          <dd>{{ records.length }} <span>条</span></dd>
        </div>
        <div>
          <dt>{{ isArchive ? '归档月份' : '最近记录' }}</dt>
          <dd v-if="isArchive">{{ categories.length }} <span>个月</span></dd>
          <dd v-else><time :datetime="records[0].date">{{ records[0].date }}</time></dd>
        </div>
      </dl>
    </header>

    <div class="evidence-hub-note">{{ page.note }}</div>

    <section class="evidence-hub-results" aria-labelledby="evidence-hub-results-heading">
      <div class="evidence-hub-results-heading">
        <h2 id="evidence-hub-results-heading">{{ isArchive ? '按月份归档' : page.dataset }}</h2>
        <p class="review-filter-status" role="status">显示 {{ filteredRecords.length }} / {{ records.length }} 条</p>
      </div>
      <form class="review-filter-bar" :class="{ 'archive-filter': isArchive }" :aria-label="'筛选' + page.dataset" @submit.prevent>
        <label v-if="!isArchive" class="review-filter-field review-filter-search">
          <span>关键词</span>
          <input ref="search" v-model="keyword" type="search" :placeholder="isDeals ? '机场名称或优惠码' : '机场名称或风险关键词'" />
        </label>
        <label class="review-filter-field">
          <span>{{ isArchive ? '归档月份' : (isDeals ? '核查结果' : '风险类别') }}</span>
          <select v-model="category">
            <option value="">{{ isArchive ? '全部月份' : '全部记录' }}</option>
            <option v-for="item in categories" :key="item" :value="item">{{ isArchive ? monthLabel(item) : item }}</option>
          </select>
        </label>
        <button v-if="!isArchive" class="review-filter-reset" type="button" :disabled="!keyword && !category" @click="clearFilters">清空筛选</button>
      </form>

      <template v-if="isArchive">
        <section v-for="month in visibleMonths" :key="month" class="evidence-hub-month" :aria-label="monthLabel(month)">
          <div class="evidence-hub-month-heading">
            <h3><time :datetime="month">{{ monthLabel(month) }}</time></h3>
            <span>{{ archiveSummary(groupByMonth.get(month)) }}</span>
          </div>
          <ul class="evidence-hub-list">
            <li v-for="record in groupByMonth.get(month)" :key="`${record.path}-${record.date}`" class="evidence-hub-record">
              <div class="evidence-hub-meta">
                <time :datetime="record.date">{{ record.date }}</time>
                <span>{{ record.type }}</span>
              </div>
              <div class="evidence-hub-entry">
                <h4 class="provider-name-with-logo">
                  <ProviderLogo :path="record.path" />
                  <RouteLink :to="record.path">{{ record.title }}</RouteLink>
                </h4>
                <p>{{ record.detail }}</p>
              </div>
            </li>
          </ul>
        </section>
      </template>
      <ul v-else-if="filteredRecords.length" class="evidence-hub-list">
        <li v-for="record in filteredRecords" :key="`${record.slug}-${record.type}`" class="evidence-hub-record">
          <div class="evidence-hub-meta">
            <time :datetime="record.date">{{ record.date }}</time>
            <span>{{ record.type }}</span>
          </div>
          <div class="evidence-hub-entry">
            <h3>
              <span class="provider-name-with-logo">
                <ProviderLogo :path="`/posts/${record.slug}`" />{{ record.name }}
              </span>
              <span class="evidence-hub-record-title">{{ record.title }}</span>
            </h3>
            <p>{{ record.detail }}</p>
            <div class="evidence-hub-actions">
              <code v-if="record.code">{{ record.code }}</code>
              <RouteLink :to="`/posts/${record.slug}${record.section ? '#' + record.section : ''}`" :aria-label="'查看' + record.name + '记录原文'">记录原文 <span aria-hidden="true">↗</span></RouteLink>
            </div>
          </div>
        </li>
      </ul>
      <p v-else class="evidence-hub-empty">没有符合筛选条件的记录。</p>
    </section>
  </div>
</template>

<style scoped>
:global(.evidence-hub .vp-page > [vp-content]) {
  inline-size: min(var(--site-width), calc(100% - 2 * var(--site-gutter)));
  max-inline-size: none;
  padding: 0;
  border: 0;
  background: none;
}

.evidence-hub-content {
  display: grid;
  gap: 1.15rem;
  color: var(--site-c-ink);
}

.evidence-hub-hero,
.evidence-hub-results {
  border: 1px solid var(--site-c-border);
  border-radius: 15px;
  background: var(--site-c-card);
  box-shadow: var(--site-shadow-sm);
}

.evidence-hub-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.8fr) minmax(15rem, 1fr);
  align-items: center;
  gap: 1.4rem;
  padding: clamp(1.1rem, 3.35vw, 2.75rem);
  background:
    radial-gradient(ellipse at top right, var(--vp-c-accent-soft), transparent 65%),
    var(--site-c-card);
}

.evidence-hub-hero h1 {
  margin: 0;
  padding: 0;
  font-size: clamp(1.7rem, 4vw, 3rem);
  line-height: 1.17;
  letter-spacing: -0.045em;
}

.evidence-hub-hero h1 + p {
  max-inline-size: 43rem;
  margin: 0.85rem 0;
  color: var(--site-c-muted);
  font-size: 0.97rem;
  line-height: 1.75;
}

.evidence-hub-hero a,
.evidence-hub-actions a {
  display: inline-flex;
  gap: 0.4rem;
  align-items: center;
  min-block-size: 2rem;
  color: var(--vp-c-accent);
  font-size: 0.86rem;
  font-weight: 700;
}

.evidence-hub-hero dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.55rem;
  margin: 0;
}

.evidence-hub-hero dl div {
  padding: 0.75rem;
  border: 1px solid var(--site-c-border);
  border-radius: 9px;
  background: var(--site-c-card);
}

.evidence-hub-hero dt {
  color: var(--site-c-muted);
  font-size: 0.76rem;
  font-weight: 660;
  line-height: 1.4;
}

.evidence-hub-hero dd {
  margin: 0.2rem 0 0;
  font-size: clamp(1.15rem, 2.5vw, 1.7rem);
  font-variant-numeric: tabular-nums;
  font-weight: 760;
  line-height: 1.3;
}

.evidence-hub-hero dd :is(span, time) {
  font-size: 0.82rem;
}

.evidence-hub-note {
  padding: 0.7rem 0.9rem;
  border-inline-start: 3px solid var(--vp-c-accent);
  border-radius: 0 7px 7px 0;
  background: var(--vp-c-accent-soft);
  color: var(--site-c-ink);
  font-size: 0.84rem;
  line-height: 1.55;
}

.evidence-hub-results {
  min-inline-size: 0;
  padding: clamp(0.95rem, 2.75vw, 1.7rem);
}

.evidence-hub-results-heading,
.evidence-hub-month-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 0.85rem;
}

.evidence-hub-results :is(h2, h3, h4) {
  margin: 0;
  padding: 0;
  border: 0;
  line-height: 1.4;
}

.evidence-hub-results-heading h2 {
  font-size: 1.35rem;
}

.evidence-hub-results-heading h2 + p {
  margin: 0;
}

.evidence-hub-results form {
  margin-block: 0.7rem 1rem;
}

.evidence-hub-results .archive-filter {
  max-inline-size: 20rem;
}

.evidence-hub-month + .evidence-hub-month {
  margin-block-start: 1.4rem;
}

.evidence-hub-month-heading {
  padding: 0.65rem 0.8rem;
  border-radius: 7px 7px 0 0;
  background: var(--site-c-surface);
}

.evidence-hub-month-heading h3 {
  color: var(--vp-c-accent);
  font-size: 0.98rem;
}

.evidence-hub-month-heading span {
  color: var(--site-c-muted);
  font-size: 0.78rem;
}

.evidence-hub-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.evidence-hub-record {
  display: grid;
  grid-template-columns: minmax(5.7rem, 8.6rem) minmax(0, 1fr);
  align-items: start;
  gap: 0.85rem;
  padding: 0.9rem 0.75rem;
  border-block-start: 1px solid var(--site-c-border);
}

.evidence-hub-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.4rem;
  align-items: center;
  color: var(--site-c-muted);
  font-size: 0.76rem;
}

.evidence-hub-meta time {
  font-variant-numeric: tabular-nums;
  font-weight: 670;
}

.evidence-hub-meta span {
  display: inline-flex;
  align-items: center;
  padding: 0.12rem 0.4rem;
  border-radius: 5px;
  background: var(--vp-c-accent-soft);
  color: var(--vp-c-accent);
  line-height: 1.45;
}

.evidence-hub-entry :is(h3, h4) {
  font-size: 1.02rem;
  font-weight: 750;
}

.evidence-hub-record-title {
  display: block;
  margin-block-start: 0.24rem;
  color: var(--vp-c-accent);
  font-size: 0.9rem;
  font-weight: 680;
}

.evidence-hub-entry h4 a {
  color: var(--site-c-ink);
}

.evidence-hub-entry h4 a:hover {
  color: var(--vp-c-accent);
}

.evidence-hub-entry :is(h3, h4) + p,
.evidence-hub-empty {
  margin: 0.34rem 0 0;
  color: var(--site-c-muted);
  font-size: 0.84rem;
  line-height: 1.6;
}

.evidence-hub-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.9rem;
  margin-block-start: 0.3rem;
}

.evidence-hub-actions code {
  padding: 0.1rem 0.45rem;
  border: 1px dashed var(--site-c-border);
  border-radius: 5px;
  background: var(--site-c-surface);
  color: var(--site-c-ink);
  font-size: 0.85rem;
}

@media (max-width: 680px) {
  .evidence-hub-hero,
  .evidence-hub-record {
    grid-template-columns: minmax(0, 1fr);
  }

  .evidence-hub-record {
    gap: 0.36rem;
    padding-inline: 0.15rem;
  }

  .evidence-hub-actions a {
    min-block-size: 2.5rem;
  }
}
</style>
