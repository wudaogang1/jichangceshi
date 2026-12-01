<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { RouteLink } from 'vuepress/client'
import { describeCountry, lookupIpAttributes, lookupIpSignals, normalizeHostname, normalizeIp, resolveHostnameAddresses } from './ipDiagnostics.js'

const props = defineProps({
  purity: Boolean,
})

const input = ref('')
const state = ref('idle')
const result = ref(null)
const resolution = ref(null)
const selectedAddress = ref('')
let activeRequest

const feedback = computed(() => ({
  invalid: props.purity ? '请输入有效的 IPv4 或 IPv6 地址，或留空查询当前出口。' : '请输入有效的 IP 地址或公网域名，或留空查询当前出口。',
  pending: props.purity ? '正在查询归属与出口记录…' : '正在查询 IP 与归属…',
  error: '暂未获取到公网 IP。请确认网络可访问查询服务后重试。',
  'dns-empty': '未查到该域名的 A 或 AAAA 地址。',
  'dns-unavailable': '域名解析服务暂不可用或结果不完整，请稍后重试。',
  done: '查询完成。',
}[state.value] ?? ''))

const locationMessages = {
  'not-found': 'Country.is 未收录该地址的属性。',
  'rate-limited': 'Country.is 请求频率达到上限，请稍后重试。',
  unavailable: 'Country.is 暂不可用，地址属性待查询。',
}

const torLabels = {
  listed: '命中 Tor 出口名单',
  'not-listed': '本次查询未命中',
  unsupported: '当前名单查询支持 IPv4',
  unavailable: '暂未取得查询结果',
}

onUnmounted(() => activeRequest?.abort())

function resetInput() {
  state.value = 'idle'
  result.value = null
  resolution.value = null
  selectedAddress.value = ''
}

async function runLookup(useSelection = false) {
  if (state.value === 'pending') return
  const rawInput = input.value.trim()
  let ip = normalizeIp(rawInput)
  const hostname = !ip && !props.purity ? normalizeHostname(rawInput) : null
  result.value = null
  if (!useSelection) resolution.value = null
  if (rawInput && !ip && !hostname) {
    state.value = 'invalid'
    return
  }

  const controller = new AbortController()
  activeRequest = controller
  state.value = 'pending'
  try {
    if (hostname) {
      if (!useSelection) {
        resolution.value = await resolveHostnameAddresses(hostname, { signal: controller.signal })
        selectedAddress.value = resolution.value.addresses[0] ?? ''
      }
      if (!selectedAddress.value) {
        state.value = resolution.value.status === 'available' ? 'dns-empty' : 'dns-unavailable'
        return
      }
      ip = selectedAddress.value
    }

    const attributes = await lookupIpAttributes({ ip, signal: controller.signal })
    const signals = props.purity ? await lookupIpSignals(attributes.ip, { signal: controller.signal }) : null
    if (controller.signal.aborted) return
    result.value = { attributes, signals, custom: Boolean(ip) }
    state.value = 'done'
  } catch {
    if (!controller.signal.aborted) state.value = 'error'
  } finally {
    activeRequest = undefined
  }
}
</script>

<template>
  <div class="ip-diagnostics">
    <RouteLink class="ip-tool-back" to="/tools/">← 返回工具箱</RouteLink>
    <header class="ip-tool-heading">
      <h1>{{ purity ? 'IP 纯净度检测' : '公网 IP 查询' }}</h1>
      <p v-if="purity">核对地址归属、反向 DNS 和 Tor 出口名单，了解当前 IP 的公开记录。</p>
      <p v-else>查询当前浏览器出口、指定 IP 或域名解析地址，查看地区、ASN 和网络组织。</p>
    </header>

    <form class="ip-tool-panel ip-tool-form" :aria-label="purity ? 'IP 纯净度检测' : '公网 IP 查询'" @submit.prevent="runLookup()">
      <label for="ip-tool-address">{{ purity ? 'IP 地址' : 'IP 地址或域名' }} <span>可选</span></label>
      <div class="ip-tool-controls">
        <input
          id="ip-tool-address"
          v-model="input"
          type="text"
          :maxlength="purity ? 64 : 254"
          :placeholder="purity ? '留空查询当前公网 IP' : '例如 1.1.1.1 或 example.com，留空查当前出口'"
          autocomplete="off"
          autocapitalize="off"
          :spellcheck="false"
          :disabled="state === 'pending'"
          :aria-invalid="state === 'invalid' ? true : undefined"
          aria-describedby="ip-tool-privacy ip-tool-feedback"
          @input="resetInput"
        />
        <button class="site-button site-button-primary" type="submit" :disabled="state === 'pending'">
          {{ purity ? '查询出口记录' : '查询 IP' }}
        </button>
      </div>
      <p id="ip-tool-privacy" class="ip-tool-note">
        点击查询后，Country.is 会收到浏览器的出口 IP 和本次查询的地址。当前出口查询在主服务不可用时会尝试 ipify。
        <template v-if="purity">Google Public DNS 会收到反向 DNS 查询，Tor DNS 会处理名单查询。</template>
        <template v-else>填写域名时，浏览器会将域名发送给 Google Public DNS 解析，再查询所得 IP。</template>
      </p>
      <p id="ip-tool-feedback" class="ip-tool-feedback" role="status">{{ feedback }}</p>
    </form>

    <section v-if="resolution?.addresses.length" class="ip-tool-panel ip-tool-form" aria-labelledby="ip-tool-address-options">
      <h2 id="ip-tool-address-options">域名解析地址</h2>
      <p class="ip-tool-note">{{ resolution.name }} · Google Public DNS · {{ resolution.addresses.length }} 个地址</p>
      <p v-if="resolution.status === 'partial'" class="ip-tool-note">其中一类 DNS 查询没有返回可用结果。</p>
      <label for="ip-tool-resolved">选择解析地址</label>
      <div class="ip-tool-controls">
        <select id="ip-tool-resolved" v-model="selectedAddress" :disabled="state === 'pending'">
          <option v-for="address in resolution.addresses" :key="address" :value="address">{{ address }}</option>
        </select>
        <button class="site-button" type="button" :disabled="state === 'pending'" @click="runLookup(true)">查询所选地址</button>
      </div>
    </section>

    <section v-if="result" class="ip-tool-panel" aria-labelledby="ip-tool-result">
      <div class="ip-tool-result-heading">
        <div>
          <h2 id="ip-tool-result">{{ result.custom ? '查询地址' : '当前公网出口' }}</h2>
          <p class="ip-tool-result-address">{{ result.attributes.ip }}</p>
        </div>
        <strong class="ip-tool-ip-version">{{ result.attributes.version }}</strong>
      </div>
      <p v-if="result.attributes.addressSource" class="ip-tool-note">地址来源 {{ result.attributes.addressSource }}</p>
      <p v-if="locationMessages[result.attributes.locationStatus]" class="ip-tool-note">
        {{ locationMessages[result.attributes.locationStatus] }}
      </p>
      <dl class="ip-tool-details">
        <div><dt>国家或地区</dt><dd>{{ describeCountry(result.attributes.country) || '暂无数据' }}</dd></div>
        <div><dt>城市</dt><dd>{{ result.attributes.city || '暂无数据' }}</dd></div>
        <div><dt>地区代码</dt><dd>{{ result.attributes.region || '暂无数据' }}</dd></div>
        <div><dt>自治系统编号</dt><dd>{{ result.attributes.asn || '暂无数据' }}</dd></div>
        <div><dt>网络组织</dt><dd>{{ result.attributes.company || '暂无数据' }}</dd></div>
        <template v-if="result.signals">
          <div>
            <dt>反向 DNS（PTR）</dt>
            <dd v-if="result.signals.hostnames.length">{{ result.signals.hostnames.join('、') }}</dd>
            <dd v-else>{{ result.signals.ptrStatus === 'available' ? '无公开 PTR 记录' : '暂未取得查询结果' }}</dd>
          </div>
          <div>
            <dt>Tor 出口名单</dt>
            <dd>{{ torLabels[result.signals.torStatus] }}</dd>
          </div>
        </template>
      </dl>
    </section>

    <section class="ip-tool-panel ip-tool-explainer" aria-labelledby="ip-tool-sources">
      <h2 id="ip-tool-sources">如何阅读这些记录</h2>
      <p>国家、地区和城市是地理数据库的估计。ASN 和网络组织描述 IP 所属的网络。</p>
      <p v-if="purity">PTR 是地址管理方发布的主机名。Tor 名单只覆盖已观测的 Tor 出口。住宅、机房、VPN 与平台信誉需要相应的独立资料。</p>
      <div class="ip-tool-links">
        <a href="https://country.is/" target="_blank" rel="noopener noreferrer">Country.is 数据说明</a>
        <a v-if="purity" href="https://blog.torproject.org/changes-tor-exit-list-service/" target="_blank" rel="noopener noreferrer">Tor 出口名单说明</a>
        <a href="https://developers.google.com/speed/public-dns/docs/doh/json" target="_blank" rel="noopener noreferrer">Google Public DNS 接口说明</a>
        <RouteLink v-if="purity" to="/tools/ip-check/">公网 IP 查询</RouteLink>
        <RouteLink v-else to="/tools/ip-purity-check/">查看 IP 出口记录</RouteLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
:global(.ip-diagnostics-page .vp-page > [vp-content]) {
  inline-size: min(calc(100% - 2 * var(--site-gutter)), 990px);
  margin-block-start: clamp(1rem, 3vw, 1.65rem);
  padding: 0;
  border: 0;
  background: transparent;
}

.ip-diagnostics {
  display: grid;
  gap: 0.9rem;
  min-inline-size: 0;
}

.ip-diagnostics :is(h1, h2, p, dl, dd) {
  margin: 0;
  padding: 0;
  border: 0;
}

.ip-tool-back {
  justify-self: start;
  font-size: 0.875rem;
  font-weight: 650;
}

.ip-tool-heading {
  padding: clamp(1.15rem, 4.5vw, 2.3rem);
  border: 1px solid #2c5151;
  border-radius: 15px;
  background: linear-gradient(112deg, #122c33, #184245);
}

.ip-diagnostics .ip-tool-heading h1 {
  margin-block-end: 0.55rem;
  color: #f4fffd;
  font-size: clamp(1.8rem, 4vw, 3rem);
  line-height: 1.2;
}

.ip-diagnostics .ip-tool-heading p {
  color: #c3dbda;
  font-size: 0.92rem;
}

.ip-tool-panel {
  min-inline-size: 0;
  padding: clamp(1rem, 3vw, 1.45rem);
  border: 1px solid var(--site-c-border);
  border-radius: 12px;
  background: var(--site-c-card);
}

.ip-tool-form label {
  display: block;
  margin-block-end: 0.4rem;
  font-weight: 700;
}

.ip-tool-form label span {
  margin-inline-start: 0.25rem;
  color: var(--site-c-muted);
  font-size: 0.82rem;
  font-weight: 500;
}

.ip-tool-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.ip-tool-controls :is(input, select) {
  box-sizing: border-box;
  flex: 1 1 12rem;
  inline-size: 100%;
  min-inline-size: 0;
  min-block-size: 2.75rem;
  padding: 0.4rem 0.65rem;
  border: 1px solid var(--site-c-border);
  border-radius: 8px;
  background: var(--site-c-surface);
  color: var(--site-c-ink);
  font: inherit;
}

.ip-tool-controls :is(input, select):focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 2px;
}

.ip-tool-controls .site-button {
  justify-content: center;
  min-block-size: 2.75rem;
  font-family: inherit;
  cursor: pointer;
}

.ip-tool-controls .site-button:disabled {
  opacity: 0.65;
  cursor: progress;
}

.ip-tool-panel .ip-tool-note,
.ip-tool-panel .ip-tool-feedback {
  margin-block-start: 0.65rem;
  color: var(--site-c-muted);
  font-size: 0.84rem;
  line-height: 1.65;
}

.ip-tool-panel .ip-tool-note + label {
  margin-block-start: 0.65rem;
}

.ip-tool-panel .ip-tool-feedback {
  min-block-size: 1.3em;
  color: var(--vp-c-accent);
}

.ip-tool-result-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.ip-tool-result-heading > div {
  min-inline-size: 0;
}

.ip-diagnostics .ip-tool-panel h2 {
  color: var(--site-c-ink);
  font-size: 1.15rem;
  line-height: 1.4;
}

.ip-diagnostics .ip-tool-result-address {
  margin-block-start: 0.28rem;
  color: var(--site-c-ink);
  font-family: ui-monospace, 'SF Mono', Consolas, monospace;
  font-size: clamp(1.03rem, 2.6vw, 1.6rem);
  font-weight: 650;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.ip-tool-ip-version {
  padding: 0.15rem 0.55rem;
  border-radius: 7px;
  background: var(--vp-c-accent-soft);
  color: var(--vp-c-accent);
  font-size: 0.82rem;
  white-space: nowrap;
}

.ip-diagnostics .ip-tool-details {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
  gap: 0.65rem;
  margin-block-start: 0.85rem;
}

.ip-tool-details > div {
  min-inline-size: 0;
  padding: 0.65rem 0.8rem;
  border: 1px solid var(--site-c-border);
  border-radius: 8px;
  background: var(--site-c-surface);
}

.ip-tool-details dt {
  color: var(--site-c-muted);
  font-size: 0.87rem;
}

.ip-tool-details dd {
  color: var(--site-c-ink);
  font-weight: 630;
  overflow-wrap: anywhere;
}

.ip-diagnostics .ip-tool-explainer p {
  margin-block-start: 0.45rem;
  color: var(--site-c-muted);
  font-size: 0.9rem;
}

.ip-tool-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1rem;
  margin-block-start: 0.7rem;
  font-size: 0.87rem;
}

@media (max-width: 440px) {
  .ip-tool-controls .site-button {
    inline-size: 100%;
  }
}
</style>
