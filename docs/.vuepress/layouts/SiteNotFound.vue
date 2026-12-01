<script setup>
import { RouteLink } from 'vuepress/client'
import SiteFooter from '../components/SiteFooter.vue'
</script>

<template>
  <main class="site-not-found">
    <section class="site-not-found-card">
      <span class="site-not-found-code">404</span>
      <h1>页面不存在或已经移动</h1>
      <p>可以从首页继续浏览，或在内容目录中查找测评与指南。</p>
      <div class="site-not-found-actions">
        <RouteLink class="site-button site-button-primary" to="/">返回首页</RouteLink>
        <RouteLink class="site-button" to="/posts/">浏览内容目录</RouteLink>
      </div>
    </section>
    <SiteFooter />
  </main>
</template>
