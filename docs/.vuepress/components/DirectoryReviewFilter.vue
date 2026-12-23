<script setup>
import { computed, ref } from 'vue'
import { RouteLink } from 'vuepress/client'
import ProviderCapabilityFilters from './ProviderCapabilityFilters.vue'
import ProviderLogo from './ProviderLogo.vue'
import { capabilitySearchText, matchesCapabilities } from './providerCapabilities.js'
import { compareReviewPriority } from './reviewCatalog.js'

const reviews = [
  ['FlyBit', 'flybit', '8 款套餐价格、`flybit` 九折验券、客户端与选购视频', 'FlyBit 机场测评'],
  ['U1s1', 'u1s1', '四款月付用小写 `u1s1` 验券、年付成本、五地节点与官方客户端', 'U1s1 机场深度测评'],
  ['小明Cloud', 'xiaomingcloud', '6 款套餐、设备限制、流量有效期与节点状态', '小明Cloud测评'],
  ['安迪 AnDy Cloud', 'andy', '6 款套餐、`ergs25` 六项验券、流量重置与客户端导入', '安迪机场测评'],
  ['极速Cloud', 'jisucloud', '12 款套餐、`ikds88` 五项验券、流量重置与客户端导入', '极速Cloud测评'],
  ['极速123', 'jisu123', '6倍流量折算、套餐比较、`kxzj888` 验券与使用限制', '极速123测评'],
  ['宝云', 'baoyun', '19 个付款选项验券、500GB 有效期与五地节点下载测速', '宝云机场评测'],
  ['九云', 'jiuyun', '套餐价格、优惠码、节点状态与订阅导入', '九云机场评测'],
  ['熊猫Cloud', 'pandacloud', '套餐价格、`88888` 验券与订阅导入', '熊猫Cloud机场评测'],
  ['鲤云', 'liyun', '用户中心的 7 款套餐标价、18 个付款选项、验券提示与客户端入口', '鲤云机场套餐价格与优惠码'],
  ['锦云', 'jinyun', '8 款套餐、19 个付款选项、`2026888` 验券与客户端导入', '锦云机场套餐价格与优惠码'],
  ['一号 One', 'yihao-one', '7 款套餐、18 个付款选项、`yihao` 公告与客户端导入', '一号 One 机场套餐价格与优惠码'],
  ['稳连云', 'wenlianyun', '6 款套餐、付款周期、`wenlian` 验券说明与客户端入口', '稳连云套餐价格与优惠码'],
  ['秒秒云', 'miaomiaoyun', '7 款套餐、已验券价格、客户端支持与订阅建议', '秒秒云套餐价格与优惠码'],
  ['光年梯', 'guangnianti', '套餐价格、`sell75` 首单优惠和节点表现；常规套餐仅支持官方客户端', '光年梯机场测评'],
  ['山水云', 'shanshuiyun', '8 款套餐、2026888 优惠码、五地节点与第三方测速', '山水云机场测评'],
  ['环球梯', 'huanqiuti', '12 款套餐、HQ66 优惠码与五地节点测速', '环球梯机场测评'],
  ['神行加速', 'shenxing', '套餐价格、优惠码、节点延迟与下载测速', '神行加速评测'],
  ['榴莲云', 'liulianyun', '套餐价格、优惠码、节点分布与测速', '榴莲云机场测评'],
  ['大佬云', 'dalaoyun', '套餐价格、流量与客户端', '大佬云机场测评'],
  ['闪电鼠', 'shandianshu', '套餐价格、流量与节点', '闪电鼠机场测评'],
  ['云界线', 'yunjiexian', '套餐价格、节点分布、首单优惠与折后价格', '云界线机场测评'],
  ['边缘节点', 'bianyunnode', '套餐、单位流量成本、节点状态、客户端', '边缘节点套餐与节点测评'],
  ['COCODUCK', 'cocoduck', '套餐、客户端、教程与购买规则', 'COCODUCK 套餐与客户端测评'],
  ['Firefly', 'firefly', '套餐、节点状态、客户端与技术支持', 'Firefly 套餐与节点测评'],
  ['光速云', 'guangsuyun', '套餐、节点协议、客户端与页面状态', '光速云套餐与节点测评'],
  ['快狸', 'kuaili', '套餐、单位流量成本、节点与客户端', '快狸套餐与节点测评'],
  ['全球云', 'quanqiuyun', '套餐、节点、客户端与页面数据差异', '全球云套餐与节点测评'],
  ['速界', 'sujie', '套餐、节点、客户端与流量差异', '速界套餐与流量测评'],
  ['网际快车', 'wangjikuaiche', '日享套餐、长期流量包、节点倍率与四个平台的节点实测', '网际快车套餐与平台测评'],
  ['唯兔云', 'weituyun', '套餐、节点状态、客户端与优惠信息', '唯兔云套餐与节点测评'],
  ['无忧链接', 'wuyou', '套餐、节点状态、客户端与技术支持', '无忧链接套餐与节点测评'],
  ['XXYUN', 'xxyun', '套餐、客户端限制、节点与后台差异', 'XXYUN 套餐与客户端测评'],
].map(([name, slug, coverage, linkText]) => ({
  name,
  path: `/posts/${slug}`,
  coverage,
  linkText,
  coverageParts: coverage.split('`'),
  searchText: normalizeSearch(`${name} ${slug} ${linkText} ${coverage} ${capabilitySearchText(`/posts/${slug}`)}`),
})).sort(compareReviewPriority)

const coverageOptions = [
  { value: 'price', label: '价格与付款', pattern: /价格|付款|流量成本/u },
  { value: 'coupon', label: '优惠与验券', pattern: /优惠|验券/u },
  { value: 'network', label: '节点与测速', pattern: /节点|测速/u },
  { value: 'client', label: '客户端', pattern: /客户端/u },
]

const keyword = ref('')
const coverage = ref('')
const selectedCapabilities = ref([])
const providerPaths = reviews.map(({ path }) => path)
const searchInput = ref(null)
const matchingReviews = computed(() => {
  const terms = keyword.value.trim().split(/\s+/u).map(normalizeSearch)
  const rule = coverageOptions.find((option) => option.value === coverage.value)?.pattern

  return reviews.filter((review) =>
    (!rule || rule.test(review.coverage)) &&
    terms.every((term) => review.searchText.includes(term)) &&
    matchesCapabilities(review.path, selectedCapabilities.value),
  )
})

function normalizeSearch(value) {
  return value.normalize('NFKC').toLowerCase().replace(/[\s`]/gu, '')
}

function clearFilters() {
  keyword.value = ''
  coverage.value = ''
  selectedCapabilities.value = []
  searchInput.value?.focus()
}
</script>

<template>
  <div class="directory-review-filter">
    <form class="directory-review-controls" role="search" aria-label="筛选单项测评" @submit.prevent>
      <ProviderCapabilityFilters v-model="selectedCapabilities" :paths="providerPaths" />
      <div class="review-filter-bar">
        <label class="review-filter-field review-filter-search">
          <span>搜索测评</span>
          <input ref="searchInput" v-model="keyword" type="search" placeholder="名称、功能或优惠码">
        </label>
        <label class="review-filter-field">
          <span>覆盖内容</span>
          <select v-model="coverage">
            <option value="">全部内容</option>
            <option v-for="option in coverageOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
        </label>
        <button class="review-filter-reset" type="button" :disabled="!keyword && !coverage && !selectedCapabilities.length" @click="clearFilters">
          清空筛选
        </button>
        <p class="review-filter-status" role="status">显示 {{ matchingReviews.length }} / {{ reviews.length }} 篇测评</p>
      </div>
    </form>

    <div v-if="matchingReviews.length" class="directory-table" role="region" aria-labelledby="单项测评" tabindex="0">
      <table>
        <thead>
          <tr>
            <th scope="col">服务</th>
            <th scope="col">测评入口</th>
            <th scope="col">页面主要覆盖</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="review in matchingReviews" :key="review.path">
            <th scope="row">
              <span class="provider-name-with-logo"><ProviderLogo :path="review.path" />{{ review.name }}</span>
            </th>
            <td>
              <RouteLink :to="review.path">{{ review.linkText }}</RouteLink>
            </td>
            <td>
              <template v-for="(part, index) in review.coverageParts" :key="index">
                <code v-if="index % 2">{{ part }}</code><template v-else>{{ part }}</template>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else class="directory-review-empty">没有符合条件的测评。可以减少所选功能或清空筛选。</p>
  </div>
</template>
