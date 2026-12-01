---
title: DNS 泄漏检测｜浏览器 DNS 解析器与 ECS 查询
description: 主动检测浏览器 DNS 查询实际到达权威服务器时使用的递归解析器，查看 EDNS Client Subnet 信号，并在本地与预期解析器地址对照。
date: 2026-12-01
updated: 2026-12-01
lang: zh-CN
pageClass: dns-leak-test-page
---

<script setup>
import DnsResolverTest from '../../.vuepress/components/DnsResolverTest.vue'
</script>

<DnsResolverTest />
