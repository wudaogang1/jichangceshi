<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { RouteLink } from 'vuepress/client'
import { normalizeIp } from './ipDiagnostics.js'

const endpoint = 'https://edns.upset.dev/'
const expectedText = ref('')
const expected = ref([])
const compareError = ref('')
const observations = ref([])
const state = ref('idle')
const status = ref('等待开始检测。')
let request

const results = computed(() => observations.value.map((item) => ({
  ...item,
  match: expected.value.length
    ? (expected.value.includes(item.address) ? '与参考地址一致' : '未列在参考地址中')
    : '',
})))

function compare() {
  const values = expectedText.value.split(/[\s,，;；]+/u).filter(Boolean)
    .map((value) => normalizeIp(value.replace(/^\[([0-9a-f:.]+)\]$/iu, '$1')))

  if (values.some((value) => !value)) {
    compareError.value = '请输入有效的 IPv4 或 IPv6 地址，每行一项。'
    return
  }

  expected.value = [...new Set(values)]
  compareError.value = ''
}

function resetReference() {
  expectedText.value = ''
  expected.value = []
  compareError.value = ''
}

async function checkResolver() {
  if (request) return

  const controller = new AbortController()
  request = controller
  state.value = 'loading'
  status.value = '正在观测 DNS 解析器…'
  const timeout = setTimeout(() => controller.abort(), 10000)

  try {
    const response = await fetch(endpoint, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'follow',
      referrerPolicy: 'no-referrer',
      signal: controller.signal,
    })
    if (!response.ok) throw new Error('DNS service unavailable')

    const sample = await response.json()
    if (request !== controller) return

    const address = normalizeIp(sample?.dns?.ip)
    if (!address) {
      state.value = 'empty'
      status.value = '该次检测未返回解析器地址。可重试或使用外部检测页面。'
      return
    }

    const subnet = typeof sample.edns?.ip === 'string' && sample.edns.ip.trim() ? sample.edns.ip.trim() : ''
    const next = { address, subnet, id: (observations.value[0]?.id ?? 0) + 1 }
    observations.value = [next, ...observations.value].slice(0, 10)
    state.value = 'ready'
    status.value = `第 ${next.id} 次观测完成，递归解析器 ${address}。`
  } catch {
    if (request !== controller) return

    state.value = 'error'
    status.value = '暂时无法取得检测结果。请检查网络后重试，或使用外部检测页面。'
  } finally {
    clearTimeout(timeout)
    if (request === controller) request = undefined
  }
}

onBeforeUnmount(() => {
  request?.abort()
  request = undefined
})
</script>

<template>
  <div class="dns-resolver-tool">
    <header class="dns-tool-hero">
      <h1>DNS 泄漏检测</h1>
      <p>观测本次浏览器查询使用的递归解析器，并核对它是否属于你预期使用的网络。</p>
      <RouteLink to="/tools/">返回工具箱</RouteLink>
    </header>

    <div class="dns-tool-layout">
      <section class="dns-tool-panel" aria-labelledby="dns-probe-heading">
        <h2 id="dns-probe-heading">解析器观测</h2>
        <p id="dns-provider-notice">本站检测由 upset.dev 提供，外部检测由 DNSLeak.dev 提供。开始检测后，对应服务方可看到浏览器出口 IP 和递归解析器地址。</p>
        <div class="dns-tool-actions">
          <button class="site-button site-button-primary" type="button" :disabled="state === 'loading'" aria-describedby="dns-provider-notice" @click="checkResolver">
            {{ state === 'loading' ? '检测中…' : (state === 'idle' ? '开始检测' : '重新检测') }}
          </button>
          <a class="site-button" href="https://dnsleak.dev/" target="_blank" rel="noopener noreferrer" aria-describedby="dns-provider-notice">打开外部检测</a>
        </div>
        <p class="dns-tool-status" role="status" aria-live="polite">{{ status }}</p>

        <ul v-if="results.length" class="dns-tool-results" aria-label="最近 10 次成功观测">
          <li v-for="item in results" :key="item.id">
            <span class="dns-observation-number">第 {{ item.id }} 次</span>
            <div>
              <code>{{ item.address }}</code>
              <div class="dns-observation-detail">
                <span v-if="item.subnet">ECS 子网 {{ item.subnet }}</span>
                <span v-else>未见 ECS 子网</span>
                <span v-if="item.match">{{ item.match }}</span>
              </div>
            </div>
          </li>
        </ul>
        <p class="dns-tool-source"><a href="https://upset.dev/edns" target="_blank" rel="noopener noreferrer">upset.dev 观测原理</a> · <a href="https://dnsleak.dev/privacy" target="_blank" rel="noopener noreferrer">外部检测隐私说明</a></p>
      </section>

      <section class="dns-tool-panel" aria-labelledby="dns-compare-heading">
        <h2 id="dns-compare-heading">对照预期地址</h2>
        <p id="dns-compare-note">填写你已知的解析器地址。比较在浏览器内运行，可随时清空。</p>
        <form @submit.prevent="compare" @reset.prevent="resetReference">
          <label for="dns-expected-addresses">DNS 解析器 IPv4 或 IPv6</label>
          <textarea id="dns-expected-addresses" v-model="expectedText" rows="3" maxlength="1200" placeholder="每行输入一个地址" aria-describedby="dns-compare-note" :aria-invalid="compareError ? 'true' : undefined" spellcheck="false" autocomplete="off" />
          <div class="dns-reference-actions">
            <button class="site-button" type="submit">应用对照</button>
            <button class="site-button" type="reset" :disabled="!expectedText && !expected.length">清空</button>
          </div>
        </form>
        <p v-if="compareError" class="dns-tool-status" role="alert">{{ compareError }}</p>
        <p v-else class="dns-tool-status" role="status">{{ expected.length ? `已使用 ${expected.length} 个参考地址。` : '尚未设置参考地址。' }}</p>
      </section>
    </div>

    <section class="dns-tool-panel dns-tool-notes" aria-labelledby="dns-notes-heading">
      <h2 id="dns-notes-heading">如何阅读检测结果</h2>
      <ul>
        <li>每次检测使用一个新域名。连续观测可看到不同的解析器出口，也可能多次得到相同地址。</li>
        <li>解析器的对外地址可能与设备里填写的地址不同。结合 VPN、浏览器安全 DNS 和路由器设置判断是否发生了意外转发。</li>
        <li>ECS 是解析器向权威服务器提供的客户端网络前缀。结果只针对本次浏览器请求，无法据此确定 DoH、DoT 或 DNSSEC 的配置。</li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
:global(.dns-leak-test-page .vp-page > [vp-content]) {
  inline-size: min(var(--site-width), calc(100% - 2 * var(--site-gutter)));
  max-inline-size: none;
  padding: 0;
  border: 0;
  background: none;
}

.dns-resolver-tool {
  display: grid;
  gap: 1rem;
}

.dns-tool-hero,
.dns-tool-panel {
  padding: clamp(1rem, 3vw, 1.65rem);
  border: 1px solid var(--site-c-border);
  border-radius: 14px;
  background: var(--site-c-card);
  box-shadow: var(--site-shadow-sm);
}

.dns-tool-hero {
  padding: clamp(1.2rem, 4vw, 2.6rem);
  background: radial-gradient(ellipse at top right, var(--vp-c-accent-soft), transparent 65%), var(--site-c-card);
}

.dns-tool-hero h1,
.dns-tool-panel h2 {
  margin: 0;
  padding: 0;
  border: 0;
  line-height: 1.2;
}

.dns-tool-hero h1 {
  font-size: clamp(1.9rem, 4.1vw, 3rem);
  letter-spacing: -0.045em;
}

.dns-tool-panel h2 {
  font-size: 1.22rem;
}

.dns-tool-hero h1 + p,
.dns-tool-panel h2 + p {
  margin: 0.6rem 0;
  color: var(--site-c-muted);
}

.dns-tool-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
  align-items: start;
  gap: 1rem;
}

.dns-tool-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-block: 0.7rem;
}

.dns-tool-actions :is(a, button),
.dns-tool-panel form button {
  min-block-size: 2.6rem;
  text-decoration: none;
}

.dns-resolver-tool button:disabled {
  opacity: 0.62;
  cursor: default;
}

.dns-tool-actions button:disabled {
  cursor: wait;
}

.dns-tool-panel form {
  display: grid;
  gap: 0.35rem;
}

.dns-tool-panel form label {
  font-size: 0.83rem;
  font-weight: 650;
}

.dns-tool-panel textarea {
  inline-size: 100%;
  box-sizing: border-box;
  padding: 0.55rem 0.7rem;
  border: 1px solid var(--site-c-border);
  border-radius: 7px;
  resize: vertical;
  background: var(--site-c-surface);
  color: var(--site-c-ink);
  font: inherit;
  font-size: 0.9rem;
}

.dns-reference-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-block-start: 0.25rem;
}

.dns-tool-status,
.dns-tool-source {
  margin: 0.55rem 0 0;
  color: var(--site-c-muted);
  font-size: 0.82rem;
  overflow-wrap: anywhere;
}

.dns-tool-results {
  margin: 0.65rem 0;
  padding: 0;
  list-style: none;
  border-block-start: 1px solid var(--site-c-border);
}

.dns-tool-results li {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: baseline;
  gap: 0.7rem;
  padding-block: 0.45rem;
  border-block-end: 1px solid var(--site-c-border);
  overflow-wrap: anywhere;
}

.dns-observation-number,
.dns-observation-detail {
  color: var(--site-c-muted);
  font-size: 0.8rem;
}

.dns-observation-detail {
  display: flex;
  flex-wrap: wrap;
  gap: 0.15rem 0.7rem;
}

.dns-tool-notes ul {
  margin: 0.55rem 0 0;
  padding-inline-start: 1.15rem;
  color: var(--site-c-muted);
  font-size: 0.88rem;
}

@media (max-width: 700px) {
  .dns-tool-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
