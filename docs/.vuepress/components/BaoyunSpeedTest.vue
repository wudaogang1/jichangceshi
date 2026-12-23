<script setup>
import { onBeforeUnmount, ref } from 'vue'

// Measure the same HTTPS host in local previews and on the live site.
const testFile = 'https://jichangceshi.com/images/shenxing-logo.png'
const expectedBytes = 987299
const pngHeader = [137, 80, 78, 71, 13, 10, 26, 10]
const running = ref(false)
const speed = ref('')
const message = ref('')
let controller

async function measure() {
  if (running.value) {
    controller.abort()
    return
  }

  const url = new URL(testFile)
  url.searchParams.set('test', Math.random().toString(36).slice(2))
  controller = new AbortController()
  const { signal } = controller
  let timedOut = false
  const timeout = window.setTimeout(() => {
    timedOut = true
    controller.abort()
  }, 30000)

  running.value = true
  speed.value = ''
  message.value = '正在下载测速文件…'
  try {
    const start = performance.now()
    const response = await fetch(url, {
      signal,
      cache: 'no-store',
      credentials: 'omit',
      mode: 'cors',
      redirect: 'error',
      referrerPolicy: 'no-referrer',
    })
    if (response.status !== 200 || !/^image\/png(?:;|$)/i.test(response.headers.get('content-type') || '')) {
      controller.abort()
      message.value = '本站测速文件暂时不可用，请稍后再试。'
      return
    }
    const size = response.headers.get('content-length')
    if (size && Number(size) !== expectedBytes) {
      controller.abort()
      message.value = '测速文件大小已改变，本次不计速。'
      return
    }
    const bytes = new Uint8Array(await response.arrayBuffer())
    const elapsed = performance.now() - start
    if (bytes.byteLength !== expectedBytes || !pngHeader.every((value, i) => value === bytes[i])) {
      message.value = '测速文件校验失败，本次不计速，请稍后再试。'
      return
    }
    if (elapsed <= 0) {
      message.value = '浏览器未能记录下载耗时，请重试。'
      return
    }
    speed.value = ((bytes.byteLength * 8) / (elapsed * 1000)).toFixed(2)
    message.value = `当前浏览器下载均速 · 总耗时 ${elapsed.toFixed(1)} 毫秒`
  } catch {
    if (signal.aborted) {
      message.value = timedOut ? '下载超过 30 秒，请检查网络或切换节点后重试。' : '已取消测速。'
    } else {
      message.value = '下载失败，请检查网络连接和分流设置后重试。'
    }
  } finally {
    window.clearTimeout(timeout)
    running.value = false
  }
}

onBeforeUnmount(() => controller?.abort())
</script>

<template>
  <div class="download-test">
    <strong>测一测你的下载速度</strong>
    <p>点击后从 jichangceshi.com 下载约 0.94 MiB 的文件。测速结果只在当前页面显示。</p>
    <p>要测宝云，请先选好节点，在客户端确认本站流量走这条线路。如果本站走直连，测到的就是直连速度。</p>
    <div class="test-controls">
      <button type="button" @click="measure">
        {{ running ? '取消测速' : message ? '重新测速' : '开始测速' }}
      </button>
      <div role="status" aria-atomic="true">
        <strong v-if="speed" class="test-speed">{{ speed }} Mbps</strong>
        {{ message }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.download-test {
  margin-block: 1.25rem;
  padding: clamp(0.85rem, 3vw, 1.25rem);
  border: 1px solid var(--site-c-border);
  border-radius: 12px;
  background: var(--site-c-surface);
  color: var(--site-c-ink);
}

.download-test p,
.test-controls {
  margin: 0.4rem 0 0;
  color: var(--site-c-muted);
  font-size: 0.92rem;
  line-height: 1.65;
}

.test-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
  margin-top: 0.9rem;
  font-variant-numeric: tabular-nums;
}

.test-controls button {
  min-height: 44px;
  padding: 0.45rem 1.1rem;
  border: 0;
  border-radius: 8px;
  background: var(--vp-c-accent-bg);
  color: var(--vp-c-accent-text);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.test-controls button:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 3px;
}

.test-controls [role="status"] {
  flex: 1 1 14rem;
  min-width: 0;
  overflow-wrap: anywhere;
}

.test-speed {
  display: block;
  color: var(--vp-c-accent);
  font-size: 1.2rem;
}
</style>
