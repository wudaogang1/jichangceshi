---
title: 宝云机场怎么样？2026 年 12 月套餐价格、优惠码与节点实测
description: 宝云 200GB 月付标价 4 元，输入 baoyun 后预览价 3.20 元。实测五地 25 条线路，10 条通过连接检查。指定 Wi-Fi 后，美国备用线路三次下载的速度中位数为 7.62 Mbps。附套餐对比和测速记录。
date: 2026-11-16
updated: 2026-12-23
author: jichangceshi
lang: zh-CN
cover: /images/baoyun-coupon-2026-12-23.jpg
pageClass: baoyun-review
faqs:
  - question: 宝云的 8 折优惠码能用于续费吗？
    answer: 从已有的 365 天 500GB 订阅进入续费页，输入 baoyun 后提示无法使用，总计仍为 16.90 元。其他套餐的续费资格尚未确认。
  - question: 宝云 28 元年付是每月 100GB 还是 128GB？
    answer: 12 月 23 日复核时，商品卡和结算页都标明每月 100GB。11 月的详情曾写 128GB，本次未购买年付套餐核对到账额度。
  - question: 宝云可以用 ChatGPT 和 Claude 吗？
    answer: 首轮通过五地 1 号节点访问 ChatGPT 首页和 Claude 登录页，10 次请求都在收到网页前超时。后续测速没有复测这两个平台，登录和对话功能也未验证。
---

<script setup>
import BaoyunSpeedTest from '../.vuepress/components/BaoyunSpeedTest.vue'
</script>

# 宝云机场怎么样？2026 年 12 月套餐价格、优惠码与节点实测

宝云「福宝」每月 200GB，标价 4 元，输入优惠码 `baoyun` 后，月付预览价为 **3.20 元**。同档年付预览价 38.40 元，折算每月也是 3.20 元。按本次报价，年付没有额外折扣。

**如果 1 号线路连不上，可以先试同地区的备用线路。** 我们用已有的 500GB 流量包复测，指定 Wi-Fi 接口后，五地 1 号线路的 15 次下载都没能完成，备用线路则完成了 12 次。美国备用的下载速度中位数最高，为 **7.62 Mbps**。

[下载测速](#下载测速) · [查套餐价格](#宝云套餐价格) · [比较两种 500GB](#同样是-500gb-怎么买) · [对比小明Cloud](#宝云和小明cloud-怎么选)

<AirportInvite provider="baoyun">宝云注册入口</AirportInvite>

<AffiliateDisclosure />

## 宝云节点实测

面板里有 26 个 VLESS 条目。去掉一条写着「永久官网」的提示，香港、日本、新加坡、美国和台湾各有 4 条编号线路和 1 条备用线路。**25 条地区线路都标注 2 倍扣量**。按这个倍率估算，实际传输 10GB 会扣掉约 20GB 额度。实际扣量未核实。

<figure class="wjkc-evidence">
  <a href="/images/baoyun-nodes-2026-12-23.jpg"><img src="/images/baoyun-nodes-2026-12-23.jpg" width="1218" height="428" alt="宝云节点列表节选，官网提示标 x1，香港和美国线路标 x2" loading="lazy" decoding="async"></a>
  <figcaption>12 月 23 日的面板截图。首项的 1 倍标记属于官网提示，未计入测试线路。</figcaption>
</figure>

### 下载测速

北京时间 2026 年 12 月 24 日 00:40–00:44，我们用 Mac 上的 Mihomo 1.19.34 单独解析宝云入口域名，指定 Wi-Fi 接口。五地的 1 号和备用线路各测 3 次，每次只用一条线路下载 Cloudflare 的 2 MiB 文件。每轮先由同一客户端直连下载一次，作为对照。

**香港、台湾、新加坡和美国的备用线路都完成了 3 次下载。** 五条 1 号线路各测了 3 次，都没能下载完整文件。下表列出备用线路的全程下载速度，单位为 Mbps。

| 备用线路 | 成功次数 | 中位数 | 最低–最高 |
| --- | ---: | ---: | ---: |
| 美国 | 3/3 | **7.62** | 3.79–7.72 |
| 台湾 | 3/3 | **5.58** | 3.56–5.77 |
| 香港 | 3/3 | **5.43** | 4.58–5.91 |
| 新加坡 | 3/3 | **4.68** | 4.44–4.85 |
| 日本 | 0/3 | — | — |

同轮直连 3 次都成功，中位数为 **5.61 Mbps**。美国备用最快的一次约为最慢一次的两倍。新加坡备用三次相差不到 0.5 Mbps，波动最小。

**日本备用的结果随网络设置而变。** 00:38–00:39，我们同样单独解析入口，但让客户端沿用系统路由。五地备用线路的 15 次下载都成功了，其中日本备用的中位数为 **3.28 Mbps**。系统路由可能经过本机已有的网络转发，两组数据分开统计。

<details class="wjkc-evidence-details">
  <summary>查看测速方法、超时记录和本站文件复核结果</summary>
  <p>每次下载都重新建立连接，固定一条线路，不自动切换。连接时限 12 秒，单次请求最长 24 秒。收到 HTTP 200 且完整下载 2 MiB 才计为成功。指定 Wi-Fi 后，18 次未完成的下载中，有 5 次收到 HTTP 200 和部分文件，随后超时。</p>
  <p>全程速度按文件字节数乘以 8，再除以请求总秒数和 100 万计算。耗时包含建立连接、握手和等待首字节的时间。未完成的请求只计入尝试次数。午夜的小文件测速无法反映线路峰值或晚高峰表现。</p>
  <p>00:44–00:46，换成下方测速按钮使用的本站图片（987,299 字节），10 条线路各下载 1 次。新加坡、台湾、美国的备用线路通过了文件校验，另外 7 条未完成。直连对照也超时了，无法仅凭这组结果判断故障原因。</p>
</details>

<BaoyunSpeedTest />

### 25 条线路的连接结果

北京时间 00:39–00:40，指定 Wi-Fi 接口后，我们分批向 `www.gstatic.com/generate_204` 发起请求，每条线路测 1 次。**25 条线路中有 10 条返回 HTTP 204**。

| 地区 | 通过连接检查的线路 |
| --- | --- |
| 香港 | 3 号、备用 |
| 日本 | 3 号 |
| 新加坡 | 3 号、备用 |
| 台湾 | 2 号、4 号、备用 |
| 美国 | 1 号、备用 |

美国 1 号能收到 204 响应，随后 3 次下载却都没完成。选线路时，建议再用自己常访问的网站试一次。以上地区按订阅名称记录，未核实出口位置。本次未记录测试地点和运营商。

00:10–00:11 首轮检查时，25 条线路都没能返回 204。复测调整了域名解析和网络接口，测试时间也不同，无法确定哪一项导致了差异。

<a href="/assets/baoyun-20261224.csv" download>下载复测记录（97 条，CSV）</a> · <a href="/assets/baoyun-20261223.csv" download>下载首轮记录（120 条，CSV）</a> · [了解测速方法](/posts/airport-speed-test)

### ChatGPT 和 Claude 能打开吗？

首轮测试中，五地 1 号节点各访问了一次 ChatGPT 首页和 Claude 登录页，10 次请求均在收到网页前超时。另有 5 次出口地区查询也超时了。复测只检查连接和下载速度，备用线路能否打开这两个平台仍待验证。

## 宝云套餐价格

2026 年 12 月 23 日（太平洋时间），我们在宝云商店核对了 10 款套餐、19 个付款选项。下表金额均为人民币，列的是**整个付款周期的总价**。优惠价来自提交订单前的结算预览。设备数为商家标注的同时在线上限。

### 月付套餐

| 套餐与每月流量 | 设备 | 月付原价 | 验券后 |
| --- | ---: | ---: | ---: |
| 福宝 200GB | 2 台 | ¥4.00 | ¥3.20 |
| 财宝 500GB | 3 台 | ¥8.00 | ¥6.40 |
| 金宝 1000GB | 5 台 | ¥13.00 | ¥10.40 |

商店提示，常规套餐在每月订单日重置流量，剩余额度不结转。即使一次付清一年的费用，每月也只能用当月发放的额度。

<figure class="wjkc-evidence">
  <a href="/images/baoyun-coupon-2026-12-23.jpg"><img src="/images/baoyun-coupon-2026-12-23.jpg" width="1224" height="354" alt="福宝 200GB 月付应用 baoyun 后，4 元减去 0.80 元，预览总计 3.20 元" loading="lazy" decoding="async"></a>
  <figcaption>12 月 23 日，福宝月付结算预览显示已应用优惠码，减免 0.80 元。</figcaption>
</figure>

### 季付、半年付和年付套餐

| 套餐与每月流量 | 周期 | 原价 | 验券后 |
| --- | --- | ---: | ---: |
| 福宝 200GB <span class="bao-devices">（2 台）</span> | 季付 | ¥12.00 | ¥9.60 |
| 福宝 200GB <span class="bao-devices">（2 台）</span> | 半年 | ¥24.00 | ¥19.20 |
| 福宝 200GB <span class="bao-devices">（2 台）</span> | 年付 | ¥48.00 | ¥38.40 |
| 财宝 500GB <span class="bao-devices">（3 台）</span> | 季付 | ¥24.00 | ¥19.20 |
| 财宝 500GB <span class="bao-devices">（3 台）</span> | 半年 | ¥48.00 | ¥38.40 |
| 财宝 500GB <span class="bao-devices">（3 台）</span> | 年付 | ¥96.00 | ¥76.80 |
| 金宝 1000GB <span class="bao-devices">（5 台）</span> | 季付 | ¥39.00 | ¥31.20 |
| 金宝 1000GB <span class="bao-devices">（5 台）</span> | 半年 | ¥78.00 | ¥62.40 |
| 金宝 1000GB <span class="bao-devices">（5 台）</span> | 年付 | ¥156.00 | ¥124.80 |
| 轻量特惠 500GB <span class="bao-devices">（2 台）</span> | 季付 | ¥16.00 | ¥12.80 |
| 轻量特惠 100GB <span class="bao-devices">（2 台）</span> | 年付 | ¥28.00 | ¥22.40 |

**同样每月 500GB，选哪档取决于设备数。** 两台设备够用时，轻量特惠季付券后 12.80 元，比财宝季付的券后价少 6.40 元。需要三台同时在线时，财宝多给一个设备名额。

<details class="wjkc-evidence-details">
  <summary>查看轻量特惠年付的流量标注和季付验券截图</summary>
  <div class="wjkc-evidence-grid">
    <figure class="wjkc-evidence">
      <a href="/images/baoyun-year-card-2026-12-23.jpg"><img src="/images/baoyun-year-card-2026-12-23.jpg" width="392" height="435" alt="年付轻量特惠标价 28 元，详情写每月 100GB，支持两台设备" loading="lazy" decoding="async"></a>
      <figcaption>12 月 23 日，年付商品卡标题和详情都写 100GB。</figcaption>
    </figure>
    <figure class="wjkc-evidence">
      <a href="/images/baoyun-quarter-2026-12-23.jpg"><img src="/images/baoyun-quarter-2026-12-23.jpg" width="1224" height="354" alt="500GB 轻量特惠季付用券后减 3.20 元，总计 12.80 元" loading="lazy" decoding="async"></a>
      <figcaption>12 月 23 日，季付轻量特惠三个月合计 12.80 元。</figcaption>
    </figure>
  </div>
</details>

### 一次性付款流量包

这五档按整包总量计费。后三档的商品卡只写一次性付款，没有写明到期日。

| 流量包与总额度 | 有效期 | 原价 | 验券后 |
| --- | --- | ---: | ---: |
| 500GB <span class="bao-devices">（5 台）</span> | 365 天 | ¥16.90 | 不适用 |
| 1000GB <span class="bao-devices">（5 台）</span> | 365 天 | ¥25.90 | 不适用 |
| 传家宝 200GB <span class="bao-devices">（2 台）</span> | 未标明 | ¥26.00 | ¥20.80 |
| 传世宝 500GB <span class="bao-devices">（2 台）</span> | 未标明 | ¥36.00 | ¥28.80 |
| 传承宝 1000GB <span class="bao-devices">（2 台）</span> | 未标明 | ¥56.00 | ¥44.80 |

### 同样是 500GB，怎么买？

以连续三个月、每月扣掉 80GB 额度为例，**轻量特惠季付**验券后花 12.80 元，每月给 500GB，未用完的额度在下个订单日清零。**365 天流量包**花 16.90 元，三个月一共扣掉 240GB，还能在有效期内用掉余下的 260GB。前者适合集中使用，后者能把流量留到几个月后再用。

### 16.90 元的 500GB 包能永久使用吗？

新购时建议按 **365 天**做预算。商店商品卡和从「续费套餐」进入的预览页都写 365 天。我们在 11 月和 12 月两次查看同一份老订阅，仪表盘都显示「永久」。新购或续费后能否保留这个到期状态，仍需向商家确认。

<figure class="wjkc-evidence baoyun-expiry">
  <a href="/images/baoyun-expiry-2026-12-23.jpg"><img src="/images/baoyun-expiry-2026-12-23.jpg" width="370" height="70" alt="已有订阅名称为 365天500G，到期时间一栏显示永久" loading="lazy" decoding="async"></a>
  <figcaption>12 月 23 日，同一份老订阅的套餐名称和到期时间。</figcaption>
</figure>

## 宝云优惠码 baoyun 怎么用？

在商店选好套餐和付款周期，在「优惠码」栏输入小写 `baoyun`，点击「验证」。等页面显示「已应用」，再核对订单摘要中的减免和总计。[宝云官方频道的八折公告](https://t.me/Byun555/14)列出了这个码。

本次商店验券中，**19 个付款选项有 17 个打八折**。福宝、财宝、金宝的四种周期，两款轻量特惠和三款「宝」系列一次性包都通过了验证。两款标注 365 天的流量包均提示「该订阅无法使用此优惠码」。优惠截止日期和每个账号可用的次数未确认。

<figure class="wjkc-evidence">
  <a href="/images/baoyun-package-preview-2026-12-23.jpg"><img src="/images/baoyun-package-preview-2026-12-23.jpg" width="1440" height="611" alt="500GB 流量包标注 365 天，右上角提示无法使用此优惠码，总计仍为 16.90 元" loading="lazy" decoding="async"></a>
  <figcaption>12 月 23 日，从商店进入 500GB 流量包的结算页，输入优惠码后价格不变。</figcaption>
</figure>

## 宝云和小明Cloud 怎么选？

两家的入门月付都写 200GB。按各自核查时的商品卡原价，宝云便宜 1 元。用量较大时，先看常用线路的扣量倍率，再比较价格。

| 200GB 月付 | 宝云 | [小明Cloud](/posts/xiaomingcloud) |
| --- | --- | --- |
| 原价 | ¥4 | ¥5 |
| 优惠记录 | 验券 ¥3.20 | 当时未见优惠码 |
| 同时在线 | 商品卡写 2 台 | 商品卡写 3 台，文档写不限 |
| 已有订阅的地区线路 | 标注 2 倍 | 标注 1 倍 |
| 核查时间 | 12 月 23 日 | 11 月 19–20 日 |

举个例子，如果月付档也按这两个倍率计费，传输 100GB 后，宝云的 200GB 额度刚好用完，小明Cloud 还剩约 100GB。这个算例用的是两份已有订阅的面板标记，月付档的实际扣量还需核实。打算同时连手机、电脑和平板的用户，也要先向小明Cloud 确认第三台设备能否同时在线。

## 宝云支持哪些客户端？

在仪表盘点「导入订阅」，可以复制订阅地址，也可以选择对应的系统查看客户端。12 月 23 日核对到的菜单如下。

| 系统 | 面板列出的客户端 |
| --- | --- |
| iOS | Shadowrocket、Surge、Stash、Quantumult X、Hiddify、Singbox、Loon |
| Android | FlClash、V2rayNG、Clash、Surfboard、Clash Meta、Nekobox、Singbox、Hiddify |
| Windows | FlClash、ClashVerge、Clash、Nekoray、Singbox、Hiddify |
| macOS | FlClash、ClashVerge、ClashX、ClashX Meta、Surge、Stash、Quantumult X、Singbox、Hiddify |

<details class="wjkc-evidence-details">
  <summary>查看 iOS 导入菜单</summary>
  <figure class="wjkc-evidence">
    <a href="/images/baoyun-import-2026-12-23.jpg"><img src="/images/baoyun-import-2026-12-23.jpg" width="1188" height="406" alt="宝云导入菜单中的四个系统标签和七个 iOS 客户端入口" loading="lazy" decoding="async"></a>
    <figcaption>12 月 23 日的面板选项。各款客户端没有逐一连接测试。</figcaption>
  </figure>
</details>

如果原来能用的节点突然超时，可先按[宝云维护通知](https://t.me/Byun555/15)更新订阅。iPhone 用户可参考 [Shadowrocket 导入教程](/posts/shadowrocket)。分享报错截图前，请遮住[订阅链接和二维码](/posts/subscription-security)。

## 常见问题

### 宝云的 8 折优惠码能用于续费吗？

从已有的 365 天 500GB 订阅进入续费页，输入 `baoyun` 后提示无法使用，总计仍为 16.90 元。其他套餐的续费资格尚未确认。

### 宝云 28 元年付是每月 100GB 还是 128GB？

12 月 23 日复核时，商品卡和结算页都标明每月 100GB。11 月的详情曾写 128GB，本次未购买年付套餐核对到账额度。

### 宝云可以用 ChatGPT 和 Claude 吗？

首轮通过五地 1 号节点访问 ChatGPT 首页和 Claude 登录页，10 次请求都在收到网页前超时。后续测速没有复测这两个平台，登录和对话功能也未验证。

## 核查方法与更新记录

- **2026 年 12 月 24 日 00:37–00:46（北京时间）**，用同一份 500GB 订阅复测 25 条线路，补充五地 1 号与备用线路的下载速度、网络配置对照和 97 条请求记录。
- **2026 年 12 月 23 日（太平洋时间）**，重新核对商品卡、结算预览、已有订阅和续费入口，更新年付额度、设备限制和导入选项，补充线路测试及小明Cloud 对比。未提交订单或付款。文中截图均来自本次核查，连接记录单独采用北京时间。
- **2026 年 11 月 16 日（太平洋时间）**，首次核对宝云套餐和优惠码，记录 500GB 流量包的到期显示差异。

<AirportInvite provider="baoyun">宝云官网入口</AirportInvite>

<style>
.baoyun-review [vp-content] table {
  display: table;
  width: 100%;
}
.baoyun-review [vp-content] :is(th, td) {
  vertical-align: top;
}
.baoyun-review .baoyun-expiry {
  max-width: 370px;
}
.baoyun-review .bao-devices,
.baoyun-review [vp-content] td[style*="right"],
.baoyun-review [vp-content] table:has(th:nth-child(4)) :is(th, td):nth-child(n+2),
.baoyun-review [vp-content] table:has(th:nth-child(2):last-child) td:first-child {
  white-space: nowrap;
}
@media (max-width: 719px) {
  .baoyun-review .bao-devices {
    display: block;
    font-size: 0.92em;
    color: var(--site-c-muted);
  }
  .baoyun-review [vp-content] :is(th, td) {
    padding: 0.5rem 0.3rem;
    overflow-wrap: anywhere;
    font-size: 0.84rem;
  }
}
@media (max-width: 360px) {
  .baoyun-review [vp-content] :is(th, td) {
    padding-inline: 0.2rem;
    font-size: 0.81rem;
  }
}
</style>
