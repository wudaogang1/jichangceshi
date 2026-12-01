<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { RouteLink, withBase } from 'vuepress/client'

const ipEndpoint = 'https://api64.ipify.org?format=json'
const probeCount = 5
const activeRequests = new Set()
let disposed = false

const clients = [
  {
    name: 'Clash Mi',
    platforms: 'iOS、Android、Windows、macOS、Linux',
    download: 'https://clashmi.app/download',
    downloadLabel: '官方下载',
    tutorial: '/posts/clash-mi',
  },
  {
    name: 'v2rayN',
    platforms: 'Windows、macOS、Linux',
    download: 'https://github.com/2dust/v2rayN/releases',
    downloadLabel: 'GitHub 发布页',
    tutorial: '/posts/v2rayn',
  },
  {
    name: 'Shadowrocket',
    platforms: 'iPhone、iPad',
    download: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    downloadLabel: 'App Store',
    tutorial: '/posts/shadowrocket',
  },
]

const online = ref(null)
const ipResult = ref({ state: 'idle' })
const responseResult = ref({ state: 'idle' })
const completedProbes = ref(0)

function updateConnectionStatus() {
  online.value = navigator.onLine
}

onMounted(() => {
  updateConnectionStatus()
  window.addEventListener('online', updateConnectionStatus)
  window.addEventListener('offline', updateConnectionStatus)
})

onUnmounted(() => {
  disposed = true
  window.removeEventListener('online', updateConnectionStatus)
  window.removeEventListener('offline', updateConnectionStatus)
  for (const controller of activeRequests) controller.abort()
})

async function requestResource(url, read, timeout) {
  const controller = new AbortController()
  activeRequests.add(controller)
  const deadline = window.setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      referrerPolicy: 'no-referrer',
    })
    if (!response.ok) throw new Error('Unexpected HTTP status')
    return await read(response)
  } finally {
    window.clearTimeout(deadline)
    activeRequests.delete(controller)
  }
}

function identifyIpVersion(address) {
  if (typeof address !== 'string') return ''
  if (/^(?:\d{1,3}\.){3}\d{1,3}$/u.test(address) && address.split('.').every((octet) => Number(octet) <= 255)) {
    return 'IPv4'
  }
  if (/^[0-9a-f:.]+$/iu.test(address) && address.includes(':')) {
    // The URL parser checks IPv6 notation, including compressed and mapped forms.
    new URL('https://[' + address + ']/')
    return 'IPv6'
  }
  return ''
}

async function lookupPublicIp() {
  if (ipResult.value.state === 'pending') return
  ipResult.value = { state: 'pending' }

  try {
    const { ip } = await requestResource(ipEndpoint, (response) => response.json(), 7000)
    const version = identifyIpVersion(ip)
    if (!version) throw new Error('Invalid IP address')
    ipResult.value = { state: 'done', ip, version }
  } catch {
    ipResult.value = { state: 'error' }
  }
}

async function measureResponse() {
  if (responseResult.value.state === 'pending') return
  responseResult.value = { state: 'pending' }
  completedProbes.value = 0

  const url = new URL(withBase('/images/logo.svg'), window.location.origin)
  const run = Date.now()
  const samples = []

  for (let attempt = 0; attempt < probeCount && !disposed; attempt += 1) {
    url.searchParams.set('network-probe', run + '-' + attempt)
    const started = performance.now()

    try {
      const body = await requestResource(url, (response) => response.text(), 2500)
      const elapsed = performance.now() - started
      if (body.trimStart().startsWith('<svg')) samples.push(elapsed)
    } catch {
      // Keep the rest of the samples when one request fails or times out.
    }
    completedProbes.value = attempt + 1
  }

  if (disposed) return
  if (!samples.length) {
    responseResult.value = { state: 'error' }
    return
  }

  samples.sort((first, second) => first - second)
  const length = samples.length
  const median = (samples[Math.floor((length - 1) / 2)] + samples[Math.floor(length / 2)]) / 2
  responseResult.value = {
    state: 'done',
    median: median.toFixed(1),
    minimum: samples[0].toFixed(1),
    maximum: samples[length - 1].toFixed(1),
    successes: length,
  }
}
</script>

<template>
  <div class="network-toolbox">
    <header class="toolbox-heading">
      <div>
        <h1>网络工具箱</h1>
        <p>查看公网出口，测量本站响应时间，获取常用客户端的官方下载与设置教程。</p>
      </div>
      <p class="toolbox-connection" role="status">
        <span class="toolbox-connection-dot" :class="{ online }" aria-hidden="true"></span>
        <span>浏览器连接状态</span>
        <strong>{{ online === null ? '读取中' : online ? '在线' : '离线' }}</strong>
      </p>
    </header>

    <div class="toolbox-test-grid">
      <section class="toolbox-panel" aria-labelledby="toolbox-ip">
        <h2 id="toolbox-ip">公网出口 IP</h2>
        <p>查看本次浏览器请求使用的公网 IPv4 或 IPv6 地址。</p>
        <div class="toolbox-result" role="status">
          <template v-if="ipResult.state === 'done'">
            <strong class="toolbox-address">{{ ipResult.ip }}</strong>
            <span>{{ ipResult.version }} · ipify</span>
          </template>
          <p v-else-if="ipResult.state === 'pending'">正在查询公网 IP…</p>
          <p v-else-if="ipResult.state === 'error'">查询失败。请检查网络能否访问 ipify，再试一次。</p>
          <p v-else>等待查询</p>
        </div>
        <p class="toolbox-note">
          点击查询会向 ipify 发起一次请求，对方可见本次请求的出口 IP。结果仅在当前页面显示。
          <a href="https://www.ipify.org/" target="_blank" rel="noopener noreferrer">了解 ipify</a>
        </p>
        <button
          class="site-button site-button-primary"
          type="button"
          :disabled="ipResult.state === 'pending'"
          @click="lookupPublicIp"
        >{{ ipResult.state === 'done' ? '重新查询' : '查询公网 IP' }}</button>
      </section>

      <section class="toolbox-panel" aria-labelledby="toolbox-response">
        <h2 id="toolbox-response">本站响应时间</h2>
        <p>从浏览器发出请求到读完本站小型静态资源，连续测量 {{ probeCount }} 次。</p>
        <div class="toolbox-result" role="status">
          <dl v-if="responseResult.state === 'done'" class="toolbox-metrics">
            <div>
              <dt>中位耗时</dt>
              <dd>{{ responseResult.median }} <span>ms</span></dd>
            </div>
            <div>
              <dt>最快至最慢</dt>
              <dd>{{ responseResult.minimum }}–{{ responseResult.maximum }} <span>ms</span></dd>
            </div>
            <div>
              <dt>成功请求</dt>
              <dd>{{ responseResult.successes }}/{{ probeCount }}</dd>
            </div>
          </dl>
          <p v-else-if="responseResult.state === 'pending'">正在测量 {{ completedProbes }}/{{ probeCount }}…</p>
          <p v-else-if="responseResult.state === 'error'">{{ probeCount }} 次请求均失败。请检查连接后重试。</p>
          <p v-else>等待测量</p>
        </div>
        <p class="toolbox-note">结果描述浏览器访问本站的 HTTP 耗时。测量节点延迟、丢包或带宽可参考 <RouteLink to="/posts/airport-speed-test">机场测速方法</RouteLink>。</p>
        <button
          class="site-button site-button-primary"
          type="button"
          :disabled="responseResult.state === 'pending'"
          @click="measureResponse"
        >{{ responseResult.state === 'done' ? '重新测量' : '测量本站响应' }}</button>
      </section>
    </div>

    <section class="toolbox-downloads" aria-labelledby="toolbox-clients">
      <div class="toolbox-section-heading">
        <h2 id="toolbox-clients">客户端下载与教程</h2>
        <RouteLink to="/posts/subscription-security">订阅链接安全指南</RouteLink>
      </div>
      <div class="toolbox-client-grid">
        <article v-for="client in clients" :key="client.name" class="toolbox-panel toolbox-client">
          <h3>{{ client.name }}</h3>
          <p>{{ client.platforms }}</p>
          <div class="toolbox-client-links">
            <a :href="client.download" :aria-label="client.name + ' ' + client.downloadLabel" target="_blank" rel="noopener noreferrer">
              {{ client.downloadLabel }}
            </a>
            <RouteLink :to="client.tutorial" :aria-label="client.name + ' 设置教程'">设置教程 <span aria-hidden="true">→</span></RouteLink>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
:global(.network-toolbox-page .vp-page > [vp-content]) {
  inline-size: min(calc(100% - 2 * var(--site-gutter)), var(--site-width));
  margin-block-start: clamp(1rem, 3vw, 1.65rem);
  padding: 0;
  border: 0;
  background: transparent;
}

.network-toolbox {
  color: var(--site-c-ink);
}

.network-toolbox :is(h1, h2, h3, p) {
  margin: 0;
  padding: 0;
  border: 0;
}

.toolbox-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;
  padding: clamp(1.15rem, 5vw, 2.6rem);
  border: 1px solid #2c5151;
  border-radius: 16px;
  background: linear-gradient(115deg, #122c33, #184245);
  color: #f4fffd;
}

.network-toolbox .toolbox-heading h1 {
  margin-bottom: 0.55rem;
  color: inherit;
  font-size: clamp(1.85rem, 4.2vw, 3.2rem);
  font-weight: 790;
  letter-spacing: -0.04em;
  line-height: 1.2;
}

.network-toolbox .toolbox-heading h1 + p {
  margin-top: 0;
  color: #c3dbda;
  font-size: 0.96rem;
}

.toolbox-heading .toolbox-connection {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.75rem;
  border: 1px solid rgb(195 219 218 / 29%);
  border-radius: 8px;
  color: #e4f2f0;
  font-size: 0.83rem;
}

.toolbox-connection-dot {
  inline-size: 0.55rem;
  block-size: 0.55rem;
  border-radius: 50%;
  background: #c4a885;
}

.toolbox-connection-dot.online {
  background: #82dcc6;
}

.toolbox-connection strong {
  color: inherit;
}

.toolbox-test-grid,
.toolbox-client-grid {
  display: grid;
  gap: 1rem;
}

.toolbox-test-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-block-start: 1rem;
}

.toolbox-panel {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-inline-size: 0;
  padding: clamp(1rem, 2.5vw, 1.55rem);
  border: 1px solid var(--site-c-border);
  border-radius: 13px;
  background: var(--site-c-card);
}

.network-toolbox .toolbox-panel h2,
.network-toolbox .toolbox-section-heading h2 {
  color: var(--site-c-ink);
  font-size: clamp(1.18rem, 2vw, 1.4rem);
  line-height: 1.3;
  scroll-margin-top: calc(var(--navbar-height) + 1rem);
}

.network-toolbox .toolbox-panel :is(h2, h3) + p {
  margin-block-start: 0.45rem;
}

.toolbox-panel p {
  color: var(--site-c-muted);
  font-size: 0.9rem;
  line-height: 1.65;
}

.toolbox-result {
  display: grid;
  align-content: center;
  align-self: stretch;
  gap: 0.15rem;
  min-block-size: 3.5rem;
  padding: 0.7rem 0.85rem;
  margin-block: 0.9rem 0.75rem;
  border: 1px solid var(--site-c-border);
  border-radius: 8px;
  background: var(--site-c-surface);
  color: var(--site-c-muted);
  font-size: 0.83rem;
}

.toolbox-address {
  color: var(--site-c-ink);
  font-family: ui-monospace, 'SF Mono', Consolas, monospace;
  font-size: clamp(0.96rem, 2vw, 1.27rem);
  overflow-wrap: anywhere;
}

.toolbox-metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem 1.35rem;
  margin: 0;
}

.toolbox-metrics dd {
  margin: 0;
  color: var(--site-c-ink);
  font-size: 1.12rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.toolbox-metrics dd span {
  font-size: 0.77rem;
}

.toolbox-panel .toolbox-note {
  margin-block-end: 0.9rem;
  font-size: 0.84rem;
}

.toolbox-panel .site-button {
  min-block-size: 2.75rem;
  margin-block-start: auto;
  font-family: inherit;
  cursor: pointer;
}

.toolbox-panel .site-button:disabled {
  opacity: 0.62;
  cursor: progress;
}

.toolbox-downloads {
  margin-block-start: clamp(1.65rem, 4vw, 2.45rem);
}

.toolbox-section-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.4rem 1rem;
  margin-block-end: 0.65rem;
}

.toolbox-section-heading > a {
  font-size: 0.87rem;
}

.toolbox-client-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.toolbox-client h3 {
  color: var(--site-c-ink);
  font-size: 1.1rem;
}

.toolbox-client-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 0.9rem;
  margin-block-start: 0.7rem;
}

.toolbox-client-links a {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  min-block-size: 2rem;
  font-size: 0.88rem;
  font-weight: 650;
}

@media (max-width: 719px) {
  .toolbox-test-grid,
  .toolbox-client-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
