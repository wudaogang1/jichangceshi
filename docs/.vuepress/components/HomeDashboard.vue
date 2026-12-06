<script setup>
import { computed, ref } from 'vue'
import { RouteLink } from 'vuepress/client'
import ProviderCapabilityFilters from './ProviderCapabilityFilters.vue'
import ProviderLogo from './ProviderLogo.vue'
import ProviderSiteLink from './ProviderSiteLink.vue'
import SiteFooter from './SiteFooter.vue'
import { platformPresets } from './providerCapabilities.js'
import { findReviews, pinnedReviews, reviewBudgets, reviewCatalog as reviews, reviewSorts } from './reviewCatalog.js'

const previewCount = 6
const moreReviews = reviews.slice(previewCount, 12)
const providerPaths = reviews.map(({ path }) => path)
const selectedCapabilities = ref([])
const keyword = ref('')
const maxPrice = ref('')
const sort = ref('recent')

const hasFilters = computed(() =>
  Boolean(keyword.value.trim() || maxPrice.value || sort.value !== 'recent' || selectedCapabilities.value.length),
)
const visibleReviews = computed(() => hasFilters.value
  ? findReviews({
      keyword: keyword.value, maxPrice: maxPrice.value, sort: sort.value, capabilities: selectedCapabilities.value,
    })
  : reviews.slice(0, previewCount))

function resetFilters() {
  selectedCapabilities.value = []
  keyword.value = ''
  maxPrice.value = ''
  sort.value = 'recent'
}

const choices = [
  ...platformPresets.map(({ label, summary, features }) => ({
    name: label, summary, path: `/rankings/?features=${features.join(',')}`,
  })),
  { name: '月付 ¥10 及以下', summary: '比较预算内的入门套餐', path: '/rankings/?budget=10&sort=price-asc' },
  { name: 'Clash 系列', summary: '已记录 Clash 系列客户端入口或样本', path: '/rankings/?features=clash' },
  { name: '不限时流量包', summary: '测评记录包含不限时套餐', path: '/rankings/?features=no-expiry' },
]

const tools = [
  { name: 'IP 查询', platform: '网络检查', mark: 'IP', tone: 'mint', summary: '查看公网出口地址或查询 IP 与域名', path: '/tools/ip-check/' },
  { name: '本站响应时间', platform: '连接测试', mark: '↔', tone: 'blue', summary: '测量浏览器请求到本站的耗时', path: '/tools/#toolbox-response' },
  { name: '客户端下载与教程', platform: '安装指南', mark: '↓', tone: 'violet', summary: '按操作系统查找官方下载和导入说明', path: '/tools/download/' },
  { name: '机场测速方法', platform: '实测指南', mark: '↗', tone: 'amber', summary: '记录延迟、丢包、抖动和晚高峰稳定性', path: '/posts/airport-speed-test' },
]

const evidence = [
  { name: '月度报告', summary: '按月份查找新发布与复核的测评', path: '/reports/' },
  { name: '优惠记录', summary: '查看已记录优惠码、适用条件和核对日期', path: '/deals/' },
  { name: '风险记录', summary: '核对兼容限制、购买条款与已记载的异常', path: '/risks/' },
  { name: '站内动态', summary: '查看新发布的测评、教程与内容修订', path: '/news/' },
]

const topics = [
  { name: '机场是什么、怎么选', summary: '订阅、节点、协议与客户端的关系', path: '/topics/airport' },
  { name: 'VPN 与机场怎么选', summary: '比较隐私、线路和设备支持', path: '/posts/vpn' },
  { name: '翻墙术语与安全入门', summary: '工具类型、来源与安全检查', path: '/topics/fanqiang' },
  { name: '加速器到底加速什么', summary: '区分游戏加速、企业 VPN 与代理', path: '/topics/accelerator' },
]

const questions = [
  { title: '机场排行的顺序代表什么？', answer: '网际快车、XXYUN 符合筛选条件时依次置顶。其余机场默认按测评更新时间排列，也可按入门月付排序。', path: '/about#排行与筛选口径', linkText: '查看排序口径' },
  { title: '怎么找支持指定客户端和节点地区的机场？', answer: '在排行中同时勾选客户端和地区，例如 Clash 系列与日本。列表会保留具有两类记录的服务，再按月付预算缩小范围。', path: '/rankings/', linkText: '打开功能筛选' },
  { title: '解锁和稳定性该怎么核对？', answer: '先看测评中的节点样本与记录日期，再用自己的设备和常用网络做短周期验证。重点记录晚高峰延迟、丢包和连接失败。', path: '/posts/airport-speed-test', linkText: '查看实测步骤' },
]
</script>

<template>
  <div class="home-dashboard">
    <section class="dashboard-hero" aria-labelledby="main-title">
      <div class="dashboard-hero-copy">
        <h1 id="main-title">机场排行与<span>订阅测评</span></h1>
        <nav v-if="pinnedReviews.length" class="dashboard-pinned" aria-label="置顶测评">
          <span>置顶测评</span>
          <RouteLink v-for="review in pinnedReviews" :key="review.path" :to="review.path">
            <ProviderLogo :path="review.path" />{{ review.name }}
          </RouteLink>
        </nav>
        <p>按月付价格、客户端和节点地区筛选机场，也可查看各家对 OpenAI（ChatGPT）、Claude、Netflix（奈飞）和 YouTube 的支持情况。</p>
        <div class="dashboard-hero-actions">
          <RouteLink class="site-button site-button-primary" to="/rankings/">查看完整排行 <span aria-hidden="true">→</span></RouteLink>
          <RouteLink class="site-button" to="/reports/">阅读月度报告</RouteLink>
        </div>
      </div>
      <dl class="dashboard-hero-metrics">
        <div>
          <dt>已收录机场</dt>
          <dd>{{ reviews.length }} <span>家</span></dd>
        </div>
        <div>
          <dt>套餐价格榜样本</dt>
          <dd>33 <span>家</span></dd>
        </div>
      </dl>
    </section>

    <div class="dashboard-columns">
      <section class="dashboard-panel dashboard-reviews" aria-labelledby="dashboard-reviews-title">
        <div class="dashboard-panel-head">
          <div>
            <h2 id="dashboard-reviews-title">机场测评</h2>
            <p>网际快车、XXYUN 符合筛选条件时依次置顶。月付为测评记录的入门原价。</p>
          </div>
          <RouteLink class="dashboard-text-link" to="/rankings/">完整排行 <span aria-hidden="true">→</span></RouteLink>
        </div>
        <form class="dashboard-review-filters" role="search" aria-label="首页测评筛选" @submit.prevent @reset.prevent="resetFilters">
          <ProviderCapabilityFilters v-model="selectedCapabilities" :paths="providerPaths" compact />
          <div class="review-filter-bar">
            <label class="review-filter-field review-filter-search">
              <span>搜索机场</span>
              <input v-model="keyword" type="search" placeholder="输入机场名称或功能" aria-controls="dashboard-review-results" />
            </label>
            <label class="review-filter-field">
              <span>月付预算</span>
              <select v-model="maxPrice" aria-controls="dashboard-review-results">
                <option value="">不限预算</option>
                <option v-for="amount in reviewBudgets" :key="amount" :value="String(amount)">¥{{ amount }} 及以下</option>
              </select>
            </label>
            <label class="review-filter-field">
              <span>排序</span>
              <select v-model="sort" aria-controls="dashboard-review-results">
                <option v-for="option in reviewSorts" :key="option.value" :value="option.value">{{ option.label }}</option>
              </select>
            </label>
          </div>
          <div class="dashboard-filter-meta">
            <p class="review-filter-status" role="status">
              {{ hasFilters ? `符合条件 ${visibleReviews.length} 家` : `显示前 ${visibleReviews.length} 家，可筛选 ${reviews.length} 家` }}
            </p>
            <button type="reset" class="review-filter-reset" :disabled="!keyword && !hasFilters">重置筛选</button>
          </div>
        </form>
        <table id="dashboard-review-results" class="dashboard-review-table" aria-labelledby="dashboard-reviews-title">
          <thead>
            <tr><th scope="col">机场</th><th scope="col">入门月付</th><th scope="col">更新日期</th><th scope="col">测评</th></tr>
          </thead>
          <tbody>
            <tr v-for="review in visibleReviews" :key="review.path">
              <th scope="row">
                <ProviderSiteLink class="dashboard-provider" :review="review" />
              </th>
              <td>
                <span class="dashboard-price">¥{{ review.price }}</span>
                <small v-if="review.priceNote" class="dashboard-price-note">{{ review.priceNote }}</small>
                <time class="dashboard-date-mobile" :datetime="review.date" :aria-label="'更新于 ' + review.date">{{ review.date }}</time>
              </td>
              <td><time :datetime="review.date">{{ review.date }}</time></td>
              <td><RouteLink class="dashboard-report-link" :to="review.path" :aria-label="'查看' + review.name + '测评'">查看 <span aria-hidden="true">↗</span></RouteLink></td>
            </tr>
            <tr v-if="!visibleReviews.length" class="dashboard-no-reviews">
              <td colspan="4">没有符合条件的测评。可以减少所选功能或重置筛选。</td>
            </tr>
          </tbody>
        </table>
        <div v-if="!hasFilters" class="dashboard-more">
          <span>更多测评</span>
          <RouteLink v-for="review in moreReviews" :key="review.path" :to="review.path">{{ review.name }}</RouteLink>
          <RouteLink to="/posts/#单项测评">文章索引 <span aria-hidden="true">→</span></RouteLink>
        </div>
      </section>

      <aside class="dashboard-aside" aria-label="精选筛选与测评方法">
        <section class="dashboard-panel dashboard-choices">
          <div class="dashboard-panel-head"><h2>按需求找机场</h2></div>
          <RouteLink v-for="choice in choices" :key="choice.path" class="dashboard-choice" :to="choice.path">
            <span><strong>{{ choice.name }}</strong><small>{{ choice.summary }}</small></span>
            <span class="dashboard-choice-arrow" aria-hidden="true">↗</span>
          </RouteLink>
        </section>
        <section class="dashboard-method">
          <h2>测评方法</h2>
          <p>套餐和节点数据以记录日期为准。测评会标明信息来源、适用条件和尚待核验的项目。</p>
          <RouteLink class="dashboard-text-link" to="/about">查看证据口径 <span aria-hidden="true">→</span></RouteLink>
        </section>
        <section class="dashboard-panel dashboard-submission">
          <h2>提交测评线索</h2>
          <p>欢迎提供套餐、客户端和服务变动的可核对资料。</p>
          <RouteLink class="dashboard-text-link" to="/submit/">提交入口 <span aria-hidden="true">→</span></RouteLink>
        </section>
      </aside>
    </div>

    <section class="dashboard-section" aria-labelledby="dashboard-tools-title">
      <div class="dashboard-section-head">
        <h2 id="dashboard-tools-title">网络工具箱</h2>
        <RouteLink class="dashboard-text-link" to="/tools/">全部工具 <span aria-hidden="true">→</span></RouteLink>
      </div>
      <div class="dashboard-tool-grid">
        <RouteLink v-for="tool in tools" :key="tool.path" class="dashboard-tool dashboard-panel" :to="tool.path">
          <span class="dashboard-mark" :data-tone="tool.tone" aria-hidden="true">{{ tool.mark }}</span>
          <span><small>{{ tool.platform }}</small><strong>{{ tool.name }}</strong></span>
          <span class="dashboard-tool-summary">{{ tool.summary }}</span>
        </RouteLink>
      </div>
    </section>

    <section class="dashboard-section" aria-labelledby="dashboard-records-title">
      <div class="dashboard-section-head"><h2 id="dashboard-records-title">报告与记录</h2></div>
      <div class="dashboard-topic-grid">
        <RouteLink v-for="record in evidence" :key="record.path" class="dashboard-choice dashboard-panel" :to="record.path">
          <span><strong>{{ record.name }}</strong><small>{{ record.summary }}</small></span>
          <span class="dashboard-choice-arrow" aria-hidden="true">↗</span>
        </RouteLink>
      </div>
    </section>

    <section class="dashboard-section" aria-labelledby="dashboard-topics-title">
      <div class="dashboard-section-head">
        <h2 id="dashboard-topics-title">概念指南</h2>
        <RouteLink class="dashboard-text-link" to="/topics/">四类工具对照 <span aria-hidden="true">→</span></RouteLink>
      </div>
      <div class="dashboard-topic-grid">
        <RouteLink v-for="topic in topics" :key="topic.path" class="dashboard-choice dashboard-panel" :to="topic.path">
          <span><strong>{{ topic.name }}</strong><small>{{ topic.summary }}</small></span>
          <span class="dashboard-choice-arrow" aria-hidden="true">↗</span>
        </RouteLink>
      </div>
    </section>

    <section class="dashboard-section" aria-labelledby="dashboard-questions-title">
      <div class="dashboard-section-head"><h2 id="dashboard-questions-title">常见问题</h2></div>
      <div class="dashboard-panel dashboard-faq">
        <details v-for="question in questions" :key="question.title">
          <summary>{{ question.title }}</summary>
          <p>{{ question.answer }} <RouteLink :to="question.path">{{ question.linkText }}</RouteLink></p>
        </details>
      </div>
    </section>
    <SiteFooter />
  </div>
</template>
