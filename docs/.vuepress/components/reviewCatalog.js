import { capabilitySearchText, matchesCapabilities } from './providerCapabilities.js'

export const reviewBudgets = [10, 15, 20, 30]
export const reviewSorts = [
  { value: 'recent', label: '最近更新' },
  { value: 'price-asc', label: '月付从低到高' },
  { value: 'price-desc', label: '月付从高到低' },
]

const displayPriority = new Map([
  ['/posts/wangjikuaiche', 1],
  ['/posts/xxyun', 2],
])

export function compareReviewPriority(a, b) {
  const unpinned = displayPriority.size + 1
  return (displayPriority.get(a.path) ?? unpinned) - (displayPriority.get(b.path) ?? unpinned)
}

export const reviewCatalog = [
  {
    name: 'FlyBit', path: '/posts/flybit',
    price: 15, focus: '128 GiB 月付 · 36 元不限时流量包', date: '2026-12-09',
  },
  {
    name: '小明Cloud', path: '/posts/xiaomingcloud',
    price: 5, focus: '200GB 月付 · 365 天流量包', date: '2026-11-20',
  },
  {
    name: '安迪 AnDy Cloud', path: '/posts/andy',
    price: 5, focus: '100GB 月付 · 一次性 1000GB 流量包', date: '2026-11-18',
  },
  {
    name: '宝云', path: '/posts/baoyun',
    price: 4, focus: '200GB 月付验券 ¥3.20 · 五地连接测试', date: '2026-12-23',
  },
  {
    name: '九云', path: '/posts/jiuyun',
    price: 6, focus: '150GB 月付 · 不限时流量包', date: '2026-11-16',
  },
  {
    name: '熊猫Cloud', path: '/posts/pandacloud',
    price: 6, focus: '300GB 月付 · 一次性流量包', date: '2026-11-16',
  },
  {
    name: '鲤云', path: '/posts/liyun',
    price: 5, focus: '100GB 月付 · 不限时流量包', date: '2026-11-16',
  },
  {
    name: '锦云', path: '/posts/jinyun',
    price: 6, focus: '50GB 月付 · 不限时流量包', date: '2026-11-15',
  },
  {
    name: '极速Cloud', path: '/posts/jisucloud',
    price: 15, priceNote: '仅限新人', focus: '200GB 体验 · 常规月付 ¥30 起', date: '2026-11-18',
  },
  {
    name: '极速123', path: '/posts/jisu123',
    price: 15.99, focus: '流量倍率 · 首单优惠', date: '2026-11-17',
  },
  {
    name: '一号 One', path: '/posts/yihao-one',
    price: 7, focus: '7 款套餐 · 18 个付款选项', date: '2026-11-15',
  },
  {
    name: '稳连云', path: '/posts/wenlianyun',
    price: 8, focus: '100GB 月付 · 客户端导入', date: '2026-11-15',
  },
  {
    name: '秒秒云', path: '/posts/miaomiaoyun',
    price: 9, focus: '7 款套餐 · 客户端支持', date: '2026-11-14',
  },
  {
    name: '光年梯', path: '/posts/guangnianti',
    price: 18, focus: '110GB 月付 · 四地节点测速', date: '2026-11-13',
  },
  {
    name: '山水云', path: '/posts/shanshuiyun',
    price: 12, focus: '100GB 月付 · 五地节点记录', date: '2026-11-12',
  },
  {
    name: 'XXYUN', path: '/posts/xxyun',
    price: 9.99, focus: '100GB 月付 · 官方客户端', date: '2026-11-09',
  },
  {
    name: '环球梯', path: '/posts/huanqiuti',
    price: 15, focus: '60GB 月付 · 五地节点测速', date: '2026-11-07',
  },
  {
    name: '神行加速', path: '/posts/shenxing',
    price: 19.88, focus: '100GB 月付 · 节点延迟与测速', date: '2026-11-07',
  },
  {
    name: '榴莲云', path: '/posts/liulianyun',
    price: 15, focus: '50GB 月付 · 节点分布与测速', date: '2026-11-07',
  },
  {
    name: '大佬云', path: '/posts/dalaoyun',
    price: 15, priceNote: '限时档', focus: '50GB 月付 · 流量与客户端', date: '2026-11-07',
  },
  {
    name: '闪电鼠', path: '/posts/shandianshu',
    price: 15, priceNote: '限时档', focus: '50GB 月付 · 流量与节点', date: '2026-11-05',
  },
  {
    name: '云界线', path: '/posts/yunjiexian',
    price: 19.88, focus: '130GB 月付 · 首单优惠', date: '2026-11-05',
  },
  {
    name: 'Firefly', path: '/posts/firefly',
    price: 25, focus: '150GB 月付 · 节点与客户端', date: '2026-08-06',
  },
  {
    name: 'COCODUCK', path: '/posts/cocoduck',
    price: 17, focus: '100GB 月付 · 客户端教程', date: '2026-08-04',
  },
  {
    name: '光速云', path: '/posts/guangsuyun',
    price: 17, focus: '110GB 月付 · 一次性流量包', date: '2026-08-06',
  },
  {
    name: '全球云', path: '/posts/quanqiuyun',
    price: 20, focus: '120GB 月付 · BGP 与独享线路方案', date: '2026-08-06',
  },
  {
    name: '边缘节点', path: '/posts/bianyunnode',
    price: 15, priceNote: '限时体验档', focus: '50GB 月付 · 套餐与节点记录', date: '2026-08-04',
  },
  {
    name: '快狸', path: '/posts/kuaili',
    price: 15, focus: '50GB 月付 · 客户端教程', date: '2026-08-04',
  },
  {
    name: '速界', path: '/posts/sujie',
    price: 15, focus: '50GB 月付 · 流量与节点', date: '2026-08-04',
  },
  {
    name: 'U1s1', path: '/posts/u1s1',
    price: 24.5, focus: '150GB 月付验券 ¥19.60 · 288GB 不限时包', date: '2026-12-03',
  },
  {
    name: '网际快车', path: '/posts/wangjikuaiche',
    price: 28, priceNote: '30 天 · 每日清零', focus: '60GB/天 · 日享与一次性流量包', date: '2026-12-06',
    platformNote: 'OpenAI、Claude 对话待验证。奈飞预告和 YouTube 视频已播放。',
  },
  {
    name: '唯兔云', path: '/posts/weituyun',
    price: 14.9, priceNote: '节假日限时档', focus: '限时 100GB 月付 · 常规月付 ¥19.90 起', date: '2026-08-04',
  },
  {
    name: '无忧链接', path: '/posts/wuyou',
    price: 19, focus: '100GB 月付 · 节点状态与技术支持', date: '2026-08-04',
  },
].sort((a, b) => compareReviewPriority(a, b) || b.date.localeCompare(a.date))

export const pinnedReviews = reviewCatalog.filter(({ path }) => displayPriority.has(path))
export const reviewByPath = new Map(reviewCatalog.map((review) => [review.path, review]))

export function findReviews({ keyword = '', maxPrice = '', sort = 'recent', capabilities = [] }) {
  const terms = keyword.normalize('NFKC').toLowerCase().trim().split(/\s+/).filter(Boolean)
  const results = reviewCatalog.filter(({ name, focus, price, priceNote, path }) => {
    if (maxPrice && price > Number(maxPrice)) return false
    if (!matchesCapabilities(path, capabilities)) return false

    const text = `${name} ${focus} ${priceNote ?? ''} ${capabilitySearchText(path)}`.normalize('NFKC').toLowerCase()
    return terms.every((term) => text.includes(term))
  })
  if (sort === 'price-asc' || sort === 'price-desc') {
    const direction = sort === 'price-asc' ? 1 : -1
    results.sort((a, b) => compareReviewPriority(a, b) || direction * (a.price - b.price))
  }
  return results
}
