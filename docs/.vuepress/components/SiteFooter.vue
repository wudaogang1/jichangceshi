<script setup>
import { RouteLink } from 'vuepress/client'
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer-main">
      <div>
        <RouteLink to="/" class="site-footer-brand">
          <img src="/images/logo.svg" alt="" width="28" height="28" />
          <strong>机场测试</strong>
        </RouteLink>
        <p>独立整理中文代理订阅信息，价格与节点状态请以下单时页面为准。</p>
      </div>
      <nav aria-label="页尾导航">
        <RouteLink to="/rankings/">机场排行</RouteLink>
        <RouteLink to="/reports/">月度报告</RouteLink>
        <RouteLink to="/deals/">优惠记录</RouteLink>
        <RouteLink to="/risks/">风险记录</RouteLink>
        <RouteLink to="/tools/">网络工具箱</RouteLink>
        <RouteLink to="/news/">站内动态</RouteLink>
        <RouteLink to="/posts/airport-compare">机场对比</RouteLink>
        <RouteLink to="/posts/airport-price-ranking">套餐价格榜</RouteLink>
        <RouteLink to="/posts/">内容目录</RouteLink>
        <RouteLink to="/topics/">概念指南</RouteLink>
        <RouteLink to="/friends/">友情链接</RouteLink>
        <RouteLink to="/about">测评方法</RouteLink>
        <RouteLink to="/submit/">提交测评</RouteLink>
        <a href="https://t.me/sellvpn000" target="_blank" rel="noopener noreferrer">Telegram</a>
      </nav>
    </div>
  </footer>
</template>
