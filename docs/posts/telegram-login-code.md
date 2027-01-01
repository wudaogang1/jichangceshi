---
title: Telegram +86 收不到验证码怎么办？换手机登录时先看这行提示
description: 用中国大陆手机号登录 Telegram 却收不到验证码？按新手机上的提示，查找旧设备里的登录码、检查短信和邮箱，了解遇到 SMS Fee 或忘记两步验证密码时能做什么。
date: 2027-01-01
updated: 2027-01-01
author: jichangceshi
lang: zh-CN
keywords:
  - Telegram 86 收不到验证码
---

# Telegram +86 收不到验证码怎么办？换手机登录时先看这行提示

换了新手机，输入 +86 手机号后一直等不到 Telegram 验证码，**先别退出手边旧手机上的账号**。看新机验证码输入框旁边那行小字。如果它写着“已发送到另一台设备”，就去旧手机或电脑的 Telegram 里看消息。哪怕 SIM 卡已经换到了新机，这次登录码也可能只发到了旧设备上的应用里。[Telegram 官方登录说明](https://telegram.org/faq#getting-a-code-via-telegram)

<nav class="tg-lookup" aria-label="按登录提示查找处理方法">
  <strong>你现在看到哪条提示？</strong>
  <a href="#验证码发到了另一台设备"><span>已发往另一台设备</span><small>去已登录的账号里查找</small></a>
  <a href="#提示已发送短信"><span>已发送短信 / SMS</span><small>核对 +86、号码和收件箱</small></a>
  <a href="#登录时要求支付短信费"><span>SMS Fee / 短信费</span><small>看清费用和订阅条件</small></a>
  <a href="#提示检查邮箱"><span>已发送到邮箱</span><small>确认登录邮箱</small></a>
  <a href="#输入验证码后还要密码"><span>输入验证码后还要密码</span><small>检查两步验证</small></a>
  <a href="#旧手机或原号码已无法使用"><span>旧手机或原号码已无法使用</span><small>查看还能用的登录方式</small></a>
</nav>

## 验证码发到了另一台设备

比如你刚从安卓换到 iPhone，号码没变，旧手机也还在手里。先给旧手机连上 Wi-Fi，直接打开 Telegram，不用把 SIM 卡换回去。

1. 在旧手机的设置页核对 Telegram 当前账号的电话号码。如果同时登录了多个账号，切到和新机输入的号码一致的那个。
2. 在聊天列表中打开带认证标记的 **Telegram** 服务通知。查看与刚才那次登录时间相符的消息。如果电脑或平板也登录着同一账号，同样可以在那里查看。
3. 回到自己发起登录的新手机，手动输入本次登录码。不要把码转发到聊天里，也不要截屏交给所谓的客服。

有个容易认错的会话叫 **Verification Codes**。它收的是其他网站或应用通过 Telegram 发来的验证码。登录 Telegram 自己的账号，要看带认证标记的 Telegram 会话。[官方对两类验证码的说明](https://telegram.org/faq#q-does-telegram-send-verification-codes-for-other-apps)

### 电脑还在线，能用电脑帮新手机扫码吗？

先在电脑里查服务通知。常见的[二维码登录流程](https://core.telegram.org/api/qr-login)是电脑或网页版显示二维码，已登录的手机在「设置 → 设备」中选择连接桌面设备并扫码确认。这个流程用于给电脑登录。只有电脑在线时，别把退出电脑账号当成取码的办法，也别扫陌生人发来的“恢复账号二维码”。

## 提示已发送短信

如果界面明确写着验证码已通过 SMS 发出，中国手机号可以按下面的顺序查。

1. **看完整号码。** 国家或地区栏已选中国（+86）时，右侧只填 11 位手机号。提交前对照原账号号码，避免多填一次 86。换了 SIM 卡的用户尤其要确认新卡是否沿用了原号码。
2. **查收这张卡的短信。** 双卡手机先确认对应号码已启用、有移动信号，再查看垃圾短信、骚扰拦截记录。可以请熟人发一条普通短信，测试这张卡能否收信。普通短信能到，也不能说明每一条境外验证码都能送达。
3. **看倒计时结束后有哪些选项。** 如果有重新发送或其他验证方式，再按提示操作。若出现尝试次数过多，按页面给出的时间等候。语音来电受运营商和账号设置影响，未必会出现。[Telegram 登录与短信帮助](https://telegram.org/faq#login-and-sms)

### 换网络能收到短信吗？

换 Wi-Fi 可以帮助判断应用能否连上服务器，不能让运营商补发短信。若画面一直停在“连接中”，还没有显示验证码发往哪里，可以先检查[网络连接是否稳定](/posts/airport-speed-test)。若页面已提示发出短信，而其他短信收发正常，可以向运营商核实该号码是否有境外短信接收限制。

## 登录时要求支付短信费

换手机登录老账号，也可能看到 **SMS Fee**。Telegram 的[短信费用说明](https://core.telegram.org/constructor/auth.sentCodePaymentRequired)提到，部分国家或运营商的验证短信成本较高，官方应用可能要求购买 Telegram Premium，才能继续这一次登录或注册。单凭 +86 区号，无法判断你的账号一定会遇到这项要求。

先读清页面显示的金额、币种、订阅期限和续费条款。若还没完成页面所要求的步骤，就不能凭这张收费提示判断短信已经发出。准备付款前，可以先看登录页是否提供自己已经设置好的通行密钥等其他选项。

不要根据别人的截图认定自己应该付同样的价格。遇到私人收款码、代收验证码或索取两步验证密码的私信，先停下来，直接从官方应用或[Telegram 支持页面](https://telegram.org/support)核实。

## 提示检查邮箱

如果画面显示的是一串遮住部分字符的邮箱地址，先核对可见的首尾字符和域名，到对应邮箱里检查收件箱和垃圾邮件。登录邮箱用来接收这一步的登录码。为两步验证设置的恢复邮箱则用于找回密码，两个地址未必相同。[Telegram 登录方式说明](https://core.telegram.org/api/auth)

## 输入验证码后还要密码

已经进入两步验证密码页面，说明登录流程走到了下一步。反复请求短信解决不了这个问题。这里需要你为 Telegram 账号设置的额外密码，手机解锁密码和应用锁密码都不能代替它。

忘记密码时，先查看密码提示，再按「忘记密码」检查恢复邮箱。如果页面出现「重置账号」等字样，先读完可能删除的数据范围。**重置账号和找回密码是两件事。** 旧设备还能使用时，保留登录状态，再根据[官方密码恢复说明](https://core.telegram.org/api/srp#password-recovery)选择适用的流程。

## 旧手机或原号码已无法使用

- **旧手机丢了，号码还在用。** 联系运营商停用丢失的 SIM 卡并补回原号。如果另有可信设备在线，在「设置 → 设备」里终止丢失设备的会话。[手机遗失处理步骤](https://telegram.org/faq#q-my-phone-was-stolen-what-do-i-do)
- **号码停用了，自己的旧手机还能打开账号。** 尽快在 Telegram 设置中点自己的手机号，选择更换号码，按提示迁移到你能长期控制的新号码。直接用新号码注册会得到另一个账号。[更换号码说明](https://telegram.org/faq#q-how-do-i-change-my-phone-number)
- **所有设备都退出了。** 如果此前创建过[通行密钥](https://telegram.org/faq#q-what-is-a-passkey)，检查新设备的密码管理器里是否可用。没有可用密钥或其他登录方式时，优先向运营商确认能否补回原号。仅凭用户名不能保证找回账号。

如果仍卡在登录页，向[官方支持](https://telegram.org/support)说明设备型号、应用版本、发生时间和屏幕提示原文。比如“换机后提示发往其他设备，旧手机已损坏，电脑仍在线”，比只写“收不到码”更方便判断下一步。不要附上登录码或密码。

**准备清空旧手机前，再确认一次新机能打开原账号。** 普通云端聊天可以同步，秘密聊天只留在创建它的设备上，退出后会丢失该设备里的秘密聊天。需要保留时，先别退出或抹掉旧机。[Telegram 关于退出账号的说明](https://telegram.org/faq#q-how-do-i-log-out)

<style scoped>
.tg-lookup {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 1.65rem;
  padding: 1rem 1.25rem .55rem;
  border: 1px solid var(--site-c-border);
  border-radius: 12px;
  background: var(--site-c-surface);
}
.tg-lookup strong { grid-column: 1 / -1; padding-bottom: .6rem; }
.tg-lookup a {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  padding: .7rem 0;
  border-top: 1px solid var(--site-c-border);
  line-height: 1.55;
  text-decoration: none;
}
.tg-lookup a::after { content: '↓'; grid-column: 2; grid-row: 1 / 3; margin-left: .45rem; }
.tg-lookup span { font-weight: 600; }
.tg-lookup small { grid-column: 1; font-size: .875rem; color: var(--site-c-muted); }
.tg-lookup a:is(:hover, :focus-visible) span { text-decoration: underline; text-underline-offset: .2em; }
@media (max-width: 680px) {
  .tg-lookup { grid-template-columns: minmax(0, 1fr); padding-inline: 1rem; }
  .tg-lookup a { padding-block: .55rem; }
}
</style>
