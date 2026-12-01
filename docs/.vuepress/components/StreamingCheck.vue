<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { RouteLink } from 'vuepress/client'
import { lookupIpAttributes } from './ipDiagnostics.js'
import { streamingServices } from './streamingServices.js'

const selected = ref(streamingServices.map(({ id }) => id))
const results = ref({})
const exit = ref(null)
const exitState = ref('idle')
const isChecking = ref(false)
const hasRun = ref(false)
const runTargets = ref(0)
const deadlineMs = 12000
const regionNames = new Intl.DisplayNames('zh-CN', { type: 'region', fallback: 'none' })
let activeRun

const completed = computed(() => Object.values(results.value).filter((state) => state !== 'checking').length)
const region = computed(() => {
  const country = exit.value?.country
  if (!country || !/^[A-Z]{2}$/u.test(country) || country === 'ZZ') return null
  const name = regionNames.of(country)
  return name ? { code: country, name } : null
})

const networkLabels = {
  idle: '等待检测',
  checking: '请求中',
  responded: '收到 HTTP 响应',
  inconclusive: '未能判断',
  skipped: '本轮未选',
}

const coverageLabels = {
  supported: '官方覆盖',
  unlisted: '未列于官方清单',
  unavailable: '官方列为不可用',
  partial: '部分地区需确认',
  manual: '请查官方说明',
  account: '请在账户中核对',
}

function networkState(service) {
  return results.value[service.id] ?? (hasRun.value ? 'skipped' : 'idle')
}

function coverageState(service) {
  if (service.id === 'tiktok') return 'account'
  return region.value ? service.availability(region.value.code) : null
}

async function checkService(service, signal) {
  try {
    // A cross-origin response confirms a response to the probe, including possible error pages.
    await fetch(service.url, {
      method: 'HEAD',
      mode: 'no-cors',
      cache: 'no-store',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal,
    })
    if (activeRun?.signal === signal) results.value[service.id] = 'responded'
  } catch {
    if (activeRun?.signal === signal) results.value[service.id] = 'inconclusive'
  }
}

async function checkExit(signal) {
  try {
    const address = await lookupIpAttributes({ signal })
    if (activeRun?.signal !== signal) return
    exit.value = address
    exitState.value = 'done'
  } catch {
    if (activeRun?.signal === signal) exitState.value = 'error'
  }
}

async function runChecks() {
  if (!selected.value.length || isChecking.value) return
  const targets = streamingServices.filter(({ id }) => selected.value.includes(id))
  const controller = new AbortController()
  activeRun = controller
  const timer = setTimeout(() => controller.abort(), deadlineMs)

  isChecking.value = true
  hasRun.value = true
  exit.value = null
  exitState.value = 'checking'
  runTargets.value = targets.length
  results.value = Object.fromEntries(targets.map(({ id }) => [id, 'checking']))

  try {
    await Promise.all([
      checkExit(controller.signal),
      ...targets.map((service) => checkService(service, controller.signal)),
    ])
  } finally {
    clearTimeout(timer)
    if (activeRun === controller) {
      isChecking.value = false
      activeRun = undefined
    }
  }
}

onUnmounted(() => {
  const controller = activeRun
  activeRun = undefined
  controller?.abort()
})
</script>

<template>
  <div class="stream-check">
    <header class="stream-hero">
      <RouteLink to="/tools/">← 网络工具箱</RouteLink>
      <h1>流媒体与 AI 检测</h1>
      <p>查看当前浏览器的出口地区，核对平台的官方覆盖范围和网页响应。</p>
    </header>

    <section class="stream-controls" aria-labelledby="stream-controls-title">
      <div class="stream-test">
        <h2 id="stream-controls-title">选择检测平台</h2>
        <fieldset class="stream-choices" :disabled="isChecking" aria-labelledby="stream-controls-title">
          <label v-for="service in streamingServices" :key="service.id" class="stream-choice">
            <input v-model="selected" type="checkbox" :value="service.id">
            <span>{{ service.name }}</span>
          </label>
        </fieldset>
        <div class="stream-actions">
          <button class="site-button site-button-primary" type="button" :disabled="isChecking || !selected.length" @click="runChecks">
            {{ isChecking ? '检测中…' : hasRun ? '重新检测' : '开始检测' }}
          </button>
          <p aria-live="polite">
            <template v-if="isChecking">已完成 {{ completed }}/{{ runTargets }} 项平台请求</template>
            <template v-else-if="hasRun">本轮已完成 {{ completed }} 项平台检测</template>
            <template v-else-if="!selected.length">请至少选择一个平台</template>
          </p>
        </div>
        <p class="stream-note">点击后，浏览器会请求你选择的平台和 Country.is（必要时用 ipify 查询公网 IP）。平台请求不携带账号 Cookie。</p>
      </div>

      <div class="stream-exit">
        <h2>出口地区</h2>
        <div class="stream-exit-result" role="status">
          <template v-if="exitState === 'done'">
            <strong>{{ region ? region.name + ' · ' + region.code : '地区未知' }}</strong>
            <span v-if="exit?.ip">{{ exit.ip }}</span>
          </template>
          <p v-else-if="exitState === 'checking'">正在查询出口地区…</p>
          <p v-else-if="exitState === 'error'">未获取到出口信息，仍可查看平台探测结果。</p>
          <p v-else>开始检测后显示</p>
        </div>
        <p class="stream-note">地区来自出口 IP 的归属记录。按域名分流时，各平台看到的出口可能不同。</p>
      </div>
    </section>

    <section class="stream-platforms" aria-labelledby="stream-platforms-title">
      <div class="stream-results-heading">
        <h2 id="stream-platforms-title">平台检测结果</h2>
        <p>网页响应仅代表探测收到了回复。登录、片库与播放以平台内的实际体验为准。</p>
      </div>
      <div class="stream-grid">
        <article v-for="service in streamingServices" :key="service.id" class="stream-service">
          <div class="stream-service-heading">
            <span class="stream-mark" :class="'stream-mark-' + service.id" aria-hidden="true">{{ service.mark }}</span>
            <div>
              <h3>{{ service.name }}</h3>
              <p>{{ service.group }}</p>
            </div>
          </div>
          <dl class="stream-metrics">
            <div>
              <dt>官方地区</dt>
              <dd :class="{ good: coverageState(service) === 'supported' }">
                {{ coverageLabels[coverageState(service)] ?? (hasRun && exitState !== 'checking' ? '地区未知' : '等待出口地区') }}
              </dd>
            </div>
            <div>
              <dt>网页响应</dt>
              <dd :class="{ good: networkState(service) === 'responded' }">{{ networkLabels[networkState(service)] }}</dd>
            </div>
          </dl>
          <div class="stream-service-links">
            <a :href="service.policy" :aria-label="service.name + ' ' + service.policyLabel" target="_blank" rel="noopener noreferrer">{{ service.policyLabel }}</a>
            <a :href="service.url" :aria-label="'打开 ' + service.name + ' 官网'" target="_blank" rel="noopener noreferrer">打开官网</a>
          </div>
        </article>
      </div>
      <p class="stream-note stream-method">地区资料核对于 2026-12-01。请求超时或被浏览器拦截时，网页响应显示为「未能判断」。</p>
    </section>
  </div>
</template>

<style lang="scss" scoped>
:global(.streaming-check-page .vp-page > [vp-content]) {
  inline-size: min(calc(100% - 2 * var(--site-gutter)), var(--site-width));
  margin-block-start: clamp(1rem, 3vw, 1.65rem);
  padding: 0;
  border: 0;
  background: transparent;
}

.stream-check { color: var(--site-c-ink); }

.stream-check :is(h1, h2, h3, p, dl, dd) {
  margin: 0;
  padding: 0;
  border: 0;
}

.stream-hero {
  padding: clamp(1.15rem, 5vw, 2.5rem);
  border: 1px solid #2c5151;
  border-radius: 16px;
  background: linear-gradient(115deg, #122c33, #184245);
  color: #f4fffd;
}

.stream-hero a { color: #a8e9d6; font-size: 0.86rem; }

.stream-hero h1 {
  margin-block: 0.5rem 0.6rem;
  color: inherit;
  font-size: clamp(1.85rem, 4.2vw, 3.2rem);
  font-weight: 790;
  letter-spacing: -0.04em;
  line-height: 1.2;
}

.stream-hero p { color: #c3dbda; }

.stream-controls {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 0.9rem;
  margin-block: 1rem 1.8rem;
}

.stream-test,
.stream-exit,
.stream-service {
  min-inline-size: 0;
  padding: clamp(0.95rem, 2.5vw, 1.4rem);
  border: 1px solid var(--site-c-border);
  border-radius: 12px;
  background: var(--site-c-card);
}

.stream-check h2 {
  color: var(--site-c-ink);
  font-size: clamp(1.12rem, 2vw, 1.35rem);
  line-height: 1.3;
}

.stream-choices {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  min-inline-size: 0;
  margin: 0.8rem 0;
  padding: 0;
  border: 0;
}

.stream-choice {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.28rem 0.5rem;
  border: 1px solid var(--site-c-border);
  border-radius: 7px;
  font-size: 0.86rem;
  cursor: pointer;
}

.stream-choice input { margin: 0; accent-color: var(--vp-c-accent); }

.stream-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.75rem;
}

.stream-actions p,
.stream-check .stream-note {
  color: var(--site-c-muted);
  font-size: 0.84rem;
  line-height: 1.55;
}

.stream-actions button { cursor: pointer; }
.stream-actions button:disabled { cursor: default; opacity: 0.64; }

.stream-check .stream-note { margin-block-start: 0.7rem; }

.stream-exit-result {
  display: grid;
  gap: 0.23rem;
  min-block-size: 4.15rem;
  align-content: center;
  margin-block-start: 0.8rem;
  padding: 0.6rem 0.8rem;
  border: 1px solid var(--site-c-border);
  border-radius: 8px;
  background: var(--site-c-surface);
  color: var(--site-c-muted);
  font-size: 0.9rem;
  overflow-wrap: anywhere;
}

.stream-exit-result strong { color: var(--site-c-ink); font-size: 1.05rem; }
.stream-exit-result span { font-variant-numeric: tabular-nums; }

.stream-check .stream-results-heading h2 + p {
  margin-block-start: 0.35rem;
  color: var(--site-c-muted);
  font-size: 0.9rem;
}

.stream-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.85rem;
  margin-block-start: 0.85rem;
}

.stream-service-heading { display: flex; align-items: center; gap: 0.65rem; }

.stream-service-heading h3 {
  color: var(--site-c-ink);
  font-size: 1.05rem;
  line-height: 1.3;
}

.stream-check .stream-service-heading h3 + p {
  margin-block-start: 0.1rem;
  color: var(--site-c-muted);
  font-size: 0.8rem;
  line-height: 1.4;
}

.stream-mark {
  display: grid;
  place-items: center;
  flex: 0 0 2.35rem;
  block-size: 2.35rem;
  border-radius: 8px;
  background: #14655e;
  color: #fff;
  font-size: 0.83rem;
  font-weight: 750;
}

.stream-mark-netflix { background: #a51d34; }
.stream-mark-claude { background: #914b34; }
.stream-mark-tiktok { background: #223540; }
.stream-mark-disney { background: #225a91; }
.stream-mark-max { background: #594398; }

.stream-check .stream-metrics {
  display: grid;
  gap: 0.2rem;
  margin-block: 0.7rem;
}

.stream-metrics > div {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.15rem 0.4rem;
  padding: 0.38rem 0.5rem;
  border-radius: 6px;
  background: var(--site-c-surface);
  color: var(--site-c-muted);
  font-size: 0.82rem;
  line-height: 1.45;
}

.stream-metrics dd { font-weight: 680; }
.stream-metrics dd.good { color: var(--vp-c-accent); }

.stream-service-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.2rem 0.75rem;
  font-size: 0.81rem;
}

@media (max-width: 860px) {
  .stream-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 570px) {
  .stream-controls,
  .stream-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
