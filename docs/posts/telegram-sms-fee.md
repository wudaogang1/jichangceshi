---
title: Telegram 登录收费怎么解决？+86 老账号换机遇到 SMS Fee
description: 用中国大陆手机号重新登录 Telegram，出现 One-time SMS Fee 和一周 Premium，要付钱吗？按还没付款、担心续费、已扣款仍无法登录三种情况，核对登录方式、商店订单和官方求助入口。
date: 2027-01-01
updated: 2027-01-01
author: jichangceshi
lang: zh-CN
keywords:
  - Telegram 登录收费怎么解决
---

# Telegram 登录收费怎么解决？+86 老账号换机遇到 SMS Fee

旧手机上的电报还能聊天，新手机输入同一个 +86 号码，却要买一周 Telegram Premium。遇到这个提示，**先保留旧手机的登录状态，别急着另外买会员**。如果官方客户端只提供付费短信验证，就得完成页面指定的购买才能沿这条路径继续。旧设备上已有的登录方式，可能让你用不着这条短信。

<nav class="fee-index" aria-label="按付款进度找答案">
  <a href="#还没付款"><strong>还没付款</strong><span>先查旧手机和通行密钥</span></a>
  <a href="#担心下周又扣钱"><strong>担心下周又扣钱</strong><span>分清一次性费用和自动续订</span></a>
  <a href="#已经扣款却还在收费页"><strong>已经扣款却还在收费页</strong><span>核对订单，联系官方支持</span></a>
</nav>

## 为什么老账号也会出现 SMS Fee？

Telegram 的[官方登录文档](https://core.telegram.org/constructor/auth.sentCodePaymentRequired)把登录和注册都列入了可能需要付款的场景。当某个国家或运营商的验证短信成本较高时，官方应用可能要求用户购买指定时长的 Premium，才能继续验证手机号。

这就解释了为什么旧手机能正常收发消息，新手机却停在收费页。旧手机已经登录，新手机正在请求一次新的身份验证。**单凭中国大陆的 +86 区号，判断不了本次是否收费、收多少，也不能推断账号已被封。**

## 还没付款

先看新手机屏幕上写的是什么。即便用的是同一个手机号，下面三种提示对应的操作也不同。

1. **显示验证码已发往其他设备。** 打开旧手机或电脑上仍在线的同一账号，查看带认证标记的 Telegram 服务通知。这一步可以直接[按验证码去向查找登录码](/posts/telegram-login-code)。
2. **可以选择通行密钥（Passkey）。** 如果新手机能调用该账号已保存的密钥，就按系统提示用指纹、面容或设备解锁码验证。看看新旧手机用的是哪个密码管理器，尤其是从安卓换到 iPhone 时，别假定旧手机里的密钥已经同步过来。
3. **只剩 SMS Fee 和购买按钮。** 如果暂时不想付款，可以先继续使用仍在线的可信设备。官方没有承诺换网络、反复重装或让别人赠送会员就能取消这次付款要求。若选择继续，先核对登录页和商店确认页上的商品、金额、币种及期限。

旧设备还在手边、此前没设过通行密钥，可以在 Telegram 的「设置 → 隐私与安全 → 通行密钥」中创建，再确认新手机能否使用。Telegram 支持用通行密钥代替短信登录，但不保证已经打开的收费页会随之消失。绑定的手机号仍要保留在自己手里。[Telegram 通行密钥说明](https://telegram.org/blog/passkeys-and-gift-offers)

> 如果有人私信说可以代付解锁，要求你把验证码发给他，或让你扫描他发来的登录二维码，请停止操作。登录码和两步验证密码都不要交给别人。

## 担心下周又扣钱

同一页上会出现两种时间说法。[Telegram 展示的英文界面](https://translations.telegram.org/screenshots/33933/phrase/SMSFeeTitle)写着 **One-time SMS Fee**，下面又提到 **1 week of Telegram Premium**。前者说明这次短信费只收一次，后者说的是这次购买附带的会员时长。[官方文案备注](https://translations.telegram.org/screenshots/17906/phrase/SMSFee3Text)也专门区分了这笔一次性费用和周期订阅。

因此，看到“一周”两个字，不能直接认定七天后还会扣款。反过来，这次付过短信费，也不能保证以后每次登录都免收。要查自己名下有没有持续扣费的项目，打开当时付款的商店账号，分别看**购买记录**和**订阅状态**。

<details class="fee-store">
  <summary>iPhone 用户如何核对 Apple 账单</summary>
  <ol>
    <li>打开 <a href="https://reportaproblem.apple.com/" target="_blank" rel="noopener noreferrer">Apple 购买记录</a>，用收据对应的 Apple 账户登录，按时间和金额找到这笔交易。</li>
    <li>回到 iPhone 的「设置 → 你的姓名 → 订阅」，查看有没有对应的 Telegram 项目。如果有，点进去看续订日或到期日。</li>
    <li>想停止后续扣款，选择「取消订阅」。在这项订阅的详情里，如果已显示红色到期信息或没有取消按钮，Apple 说明它已经取消。<a href="https://support.apple.com/zh-cn/118428" target="_blank" rel="noopener noreferrer">Apple 订阅说明</a></li>
  </ol>
</details>

<details class="fee-store">
  <summary>安卓用户如何核对 Google Play 账单</summary>
  <ol>
    <li>在 Play 商店点右上角头像，确认选中了付款时的 Google 账号，再打开「付款和订阅 → 预算与历史记录」查订单。<a href="https://support.google.com/googleplay/answer/2850369?hl=zh-Hans" target="_blank" rel="noopener noreferrer">Google Play 订单说明</a></li>
    <li>打开<a href="https://play.google.com/store/account/subscriptions" target="_blank" rel="noopener noreferrer">该账号的订阅列表</a>。如果列有正在续订的 Telegram 项目，按需选择取消并确认。</li>
    <li>卸载 Telegram 不会取消 Google Play 订阅。页面明确标为预付费的方案会在期限结束时失效。<a href="https://support.google.com/googleplay/answer/7018481?hl=zh-Hans" target="_blank" rel="noopener noreferrer">Google Play 订阅说明</a></li>
  </ol>
</details>

如果购买记录里有一笔费用，订阅列表里却没有对应项目，先比对电子收据上的付款账号和商品名称。比如在 iPhone 上换过 App Store 账号，当前账号的订阅页就可能查不到原来那笔交易。

## 已经扣款却还在收费页

**先别再次付款。** 银行发来扣款通知后，先在商店里确认订单是待处理、失败还是已完成。记下交易时间、时区、金额和商品名称，方便核对同一笔订单。

- **订单待处理。** 保留交易记录，等待商店给出最终状态。如果迟迟没有变化，向收款平台查询。
- **订单已完成，仍显示购买按钮。** 看收费页有没有帮助入口。若点开后系统生成了邮件，保留预填的收件地址和主题，在正文说明问题。[Telegram 为这类购买问题单独提供了支持信息](https://core.telegram.org/tdlib/docs/classtd_1_1td__api_1_1authorization_state_wait_premium_purchase.html)。找不到入口时，可用 [Telegram 官方支持表单](https://telegram.org/support)。
- **页面已进入验证码或密码输入框。** 按屏幕显示的验证方式继续。付款后仍可能需要登录码或原先设置的两步验证密码，别再回到商店买一次。

### 给官方支持的英文说明

如果订单显示已完成，而应用仍然要求付款，可以把下面这段里的方括号替换为自己的情况。不要附上登录码、两步验证密码或完整银行卡信息。

<blockquote lang="en" class="fee-message">
  I’m signing in to my existing Telegram account on a new [phone model] with a +86 number. I paid the SMS fee through [store] on [date and time, including time zone]. The order is marked as completed, but Telegram still shows the payment screen. My app version is [version]. Could you check whether the payment was applied to this login attempt?
</blockquote>

### 想退回已经扣掉的款项

取消续订只处理后续扣款。需要退回这次费用，请按收据上的付款渠道另行申请，能否退款由相应平台审核。

- **Apple 收款。** 在 [Apple 报告问题页面](https://reportaproblem.apple.com/)选择「请求退款」，选中对应项目并说明原因。待处理的款项要等收到收据后才能申请。[Apple 退款说明](https://support.apple.com/zh-cn/118223)
- **Google Play 收款。** 购买后 48 小时内可以尝试[申请退款](https://support.google.com/googleplay/answer/15574897?hl=zh-Hans)。超过 48 小时，按 [Google Play 退款政策](https://support.google.com/googleplay/answer/15574908?hl=zh-Hans)联系开发者处理。

<style scoped>
.fee-index {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-block: 1px solid var(--site-c-border);
  margin-block: 1.25rem;
  padding-block: 1rem;
}
.fee-index a {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: .2rem .45rem;
  padding-inline: 1rem;
  text-decoration: none;
  line-height: 1.55;
}
.fee-index a + a { border-inline-start: 1px solid var(--site-c-border); }
.fee-index a:first-child { padding-inline-start: 0; }
.fee-index a:last-child { padding-inline-end: 0; }
.fee-index span { grid-column: 1; color: var(--site-c-muted); font-size: .875rem; }
.fee-index a::after { content: '↓'; grid-column: 2; grid-row: 1 / 3; align-self: center; }
.fee-index a:is(:hover, :focus-visible) strong { text-decoration: underline; text-underline-offset: .2em; }
.fee-store {
  margin-block: .7rem;
  border: 1px solid var(--site-c-border);
  border-radius: .65rem;
  background: var(--site-c-surface);
}
.fee-store summary { cursor: pointer; padding: .85rem 1rem; font-weight: 650; color: var(--vp-c-accent); }
.fee-store ol { margin: 0; padding: 0 1.3rem 1.15rem 2.4rem; }
.fee-store li + li { margin-block-start: .55rem; }
.fee-message { overflow-wrap: anywhere; user-select: all; }
@media (max-width: 820px) {
  .fee-index { grid-template-columns: auto; padding: 0; }
  .fee-index a { padding: .7rem 0; }
  .fee-index a + a { border-inline: 0; border-block-start: 1px solid var(--site-c-border); }
}
</style>
