<script setup>
import { computed, ref } from 'vue'
import { RouteLink } from 'vuepress/client'
import { clientDownloads, clientPlatforms } from './clientDownloads.js'

const selected = ref('')
const platforms = [{ id: '', label: '全部' }, ...clientPlatforms]
const downloads = computed(() => selected.value
  ? clientDownloads.filter((client) => client.availability[selected.value]).map((client) => ({
      ...client,
      ...client.availability[selected.value],
    }))
  : clientDownloads)
</script>

<template>
  <div class="client-downloads">
    <header class="downloads-hero">
      <nav aria-label="工具箱位置">
        <RouteLink to="/tools/">网络工具箱</RouteLink>
        <span aria-hidden="true">/</span>
        <span aria-current="page">客户端下载</span>
      </nav>
      <h1>客户端下载</h1>
      <p>选择设备系统，打开官方发布渠道，再按设置教程导入订阅。</p>
    </header>

    <section class="downloads-panel" aria-labelledby="download-platforms">
      <div class="downloads-filter">
        <h2 id="download-platforms">选择系统</h2>
        <div class="downloads-platforms" role="group" aria-labelledby="download-platforms">
          <button
            v-for="{ id, label } in platforms"
            :key="id"
            class="site-button"
            type="button"
            :aria-pressed="selected === id"
            @click="selected = id"
          >{{ label }}</button>
        </div>
        <p class="downloads-count" role="status">{{ downloads.length }} 个客户端</p>
      </div>

      <div class="downloads-grid">
        <article v-for="client in downloads" :key="client.name" class="download-card">
          <h3>{{ client.name }}</h3>
          <p class="download-platform-list">{{ client.platforms }}</p>
          <p>{{ client.description }}</p>
          <p v-if="client.note" class="download-instructions">{{ client.note }}</p>
          <div class="download-actions">
            <a
              class="site-button site-button-primary no-external-link-icon"
              :href="client.download"
              :aria-label="`${client.name} ${client.downloadLabel}`"
              target="_blank"
              rel="noopener noreferrer"
            >{{ client.downloadLabel }} <span aria-hidden="true">↗</span></a>
            <RouteLink class="site-button" :to="client.tutorial">{{ client.tutorialLabel }}</RouteLink>
          </div>
        </article>
      </div>
    </section>

    <p class="downloads-security">导入前请确认订阅格式，妥善保存订阅链接和二维码。<RouteLink to="/posts/subscription-security">查看订阅链接安全指南</RouteLink></p>
  </div>
</template>

<style scoped>
:global(.client-downloads-page .vp-page > [vp-content]) {
  inline-size: min(calc(100% - 2 * var(--site-gutter)), var(--site-width));
  margin-block-start: clamp(1rem, 3vw, 1.65rem);
  padding: 0;
  border: 0;
  background: transparent;
}

.client-downloads :is(h1, h2, h3, p) {
  margin: 0;
  padding: 0;
  border: 0;
}

.downloads-hero {
  padding: clamp(1.15rem, 5vw, 2.6rem);
  border: 1px solid var(--site-c-border);
  border-radius: 16px;
  background: radial-gradient(ellipse at 94% 0%, var(--vp-c-accent-soft), transparent 72%), var(--site-c-card);
}

.downloads-hero nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  color: var(--site-c-muted);
  font-size: 0.84rem;
}

.downloads-hero h1 {
  margin: 0.58rem 0 0.65rem;
  font-size: clamp(1.9rem, 4.4vw, 3rem);
  line-height: 1.2;
}

.downloads-hero p,
.download-card p,
.downloads-security {
  color: var(--site-c-muted);
}

.downloads-panel {
  margin-block: 1.3rem;
}

.downloads-filter {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem 1rem;
  margin-block-end: 0.85rem;
  padding: 0.9rem;
  border: 1px solid var(--site-c-border);
  border-radius: 12px;
  background: var(--site-c-card);
}

.downloads-filter h2 {
  color: var(--site-c-ink);
  font-size: 1rem;
}

.downloads-platforms,
.download-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
}

.downloads-platforms .site-button {
  min-block-size: 2.65rem;
  font: inherit;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
}

.downloads-platforms [aria-pressed='true'] {
  border-color: var(--vp-c-accent);
  background: var(--vp-c-accent-soft);
  color: var(--vp-c-accent);
}

.downloads-filter .downloads-count {
  margin-inline-start: auto;
  color: var(--site-c-muted);
  font-size: 0.84rem;
}

.downloads-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 0.85rem;
}

.download-card {
  display: flex;
  min-inline-size: 0;
  flex-direction: column;
  gap: 0.65rem;
  padding: clamp(1rem, 2.5vw, 1.3rem);
  border: 1px solid var(--site-c-border);
  border-radius: 12px;
  background: var(--site-c-card);
}

.download-card h3 {
  color: var(--site-c-ink);
  font-size: 1.3rem;
}

.download-card h3:first-child + p {
  margin-block-start: 0;
}

.download-card .download-platform-list {
  color: var(--vp-c-accent);
  font-size: 0.84rem;
  font-weight: 700;
}

.download-card .download-instructions {
  color: var(--site-c-ink);
  font-size: 0.88rem;
}

.download-actions {
  margin-block-start: auto;
  padding-block-start: 0.45rem;
}

.download-actions .site-button:not(.header-anchor) {
  text-decoration: none;
}

.client-downloads .downloads-security {
  font-size: 0.88rem;
}

@media (max-width: 600px) {
  .downloads-platforms {
    inline-size: 100%;
  }

  .downloads-filter .downloads-count {
    margin-inline-start: 0;
  }
}
</style>
