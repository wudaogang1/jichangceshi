export const capabilityGroups = [
  {
    label: '客户端',
    options: [
      ['clash', 'Clash 系列'],
      ['shadowrocket', 'Shadowrocket'],
      ['sing-box', 'sing-box'],
      ['official-app', '官方客户端'],
    ],
  },
  {
    label: '节点地区',
    options: [
      ['hong-kong', '香港'],
      ['taiwan', '台湾'],
      ['japan', '日本'],
      ['singapore', '新加坡'],
      ['united-states', '美国'],
    ],
  },
  {
    label: '订阅与套餐',
    options: [
      ['subscription', '订阅导入'],
      ['no-expiry', '不限时流量包'],
    ],
  },
  {
    label: '支持平台',
    options: [
      ['openai', 'OpenAI（ChatGPT）'],
      ['claude', 'Claude'],
      ['netflix', 'Netflix（奈飞）'],
      ['youtube', 'YouTube'],
      ['disney', 'Disney+'],
    ],
  },
]

export const platformPresets = [
  { label: 'OpenAI（ChatGPT）和 Claude', features: ['openai', 'claude'], summary: '查看同时收录这两项 AI 服务的机场' },
  { label: 'Netflix（奈飞）和 YouTube', features: ['netflix', 'youtube'], summary: '比较两项视频服务的支持情况和播放记录' },
  { label: '同时筛选四个平台', features: ['openai', 'claude', 'netflix', 'youtube'], summary: '按机场汇总，具体节点和测试结果见测评' },
]

const labels = new Map(capabilityGroups.flatMap(({ options }) => options))
const regions = ['hong-kong', 'taiwan', 'japan', 'singapore', 'united-states']
const commonImports = ['clash', 'shadowrocket', 'sing-box', 'subscription']

// Platform filters include editorial listings and recorded node tests.
// Each review explains which actions were verified on the tested nodes.
const providers = new Map(Object.entries({
  andy: ['clash', 'shadowrocket', 'subscription', 'no-expiry'],
  baoyun: [...commonImports, ...regions],
  jinyun: ['clash', 'shadowrocket', 'subscription', 'no-expiry'],
  jiuyun: [...commonImports, 'no-expiry', ...regions],
  liyun: [...commonImports, 'no-expiry'],
  pandacloud: ['clash', 'shadowrocket', 'subscription'],
  xiaomingcloud: [...commonImports, ...regions],
  jisucloud: [...commonImports, 'no-expiry'],
  jisu123: [...commonImports, 'no-expiry'],
  'yihao-one': ['clash', 'shadowrocket', 'subscription', 'no-expiry'],
  wenlianyun: [...commonImports, 'no-expiry'],
  miaomiaoyun: [...commonImports, 'no-expiry'],
  guangnianti: ['official-app', 'openai', ...regions],
  shanshuiyun: ['clash', 'shadowrocket', 'subscription', 'no-expiry', 'youtube', 'claude', ...regions],
  xxyun: ['official-app', 'no-expiry', 'openai', 'netflix', 'youtube', 'claude', 'disney', ...regions],
  huanqiuti: ['subscription', 'no-expiry', ...regions],
  shenxing: ['subscription', 'no-expiry', ...regions],
  liulianyun: ['clash', 'no-expiry', ...regions],
  dalaoyun: ['clash', 'no-expiry', ...regions],
  shandianshu: ['clash', 'no-expiry', ...regions],
  yunjiexian: ['clash', 'no-expiry', ...regions],
  firefly: ['no-expiry', ...regions],
  flybit: [...commonImports, 'no-expiry', ...regions],
  cocoduck: ['clash', 'shadowrocket', 'official-app', 'subscription'],
  bianyunnode: [...regions],
  guangsuyun: ['clash', 'shadowrocket', 'official-app', 'no-expiry', ...regions],
  kuaili: ['clash', ...regions],
  quanqiuyun: ['clash', 'shadowrocket', 'official-app', 'no-expiry', ...regions],
  sujie: [...regions],
  u1s1: ['official-app', 'no-expiry', ...regions],
  wangjikuaiche: ['clash', 'shadowrocket', 'subscription', 'no-expiry', 'openai', 'claude', 'netflix', 'youtube', ...regions],
  weituyun: ['no-expiry', ...regions],
  wuyou: ['no-expiry', ...regions],
}).map(([slug, capabilities]) => [`/posts/${slug}`, new Set(capabilities)]))

export function matchesCapabilities(path, selected) {
  const available = providers.get(path)
  return selected.every((capability) => available?.has(capability))
}

export function capabilitySearchText(path) {
  return capabilityLabels(path).join(' ')
}

export function capabilityLabels(path, selected) {
  const available = providers.get(path)
  if (!available) return []

  const capabilities = selected?.length ? selected.filter((capability) => available.has(capability)) : available
  return Array.from(capabilities, (capability) => labels.get(capability))
}
