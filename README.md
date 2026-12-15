# 机场测试 · 免费网络检测与机场实测

## ⚠️ 测试前请先看

- 下方工具检测当前浏览器的网络，**不用提交订阅地址、账号或密码**。
- 共享节点的速度会随时段变化。直播、视频上传或跨境办公前，建议在常用时段用自己的设备复测。

**Telegram 联系**　[@sellvpn000](https://t.me/sellvpn000) · [提交测评线索](https://jichangceshi.com/submit/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) · [查看最新报告](https://jichangceshi.com/reports/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)

## 🧰 免费检测工具

**[检测 ChatGPT、Claude 和流媒体网页响应](https://jichangceshi.com/tools/streaming-check/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)**

```text
https://jichangceshi.com/tools/streaming-check/
```

**[检查 DNS 解析服务商](https://jichangceshi.com/tools/dns-leak-test/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)**

```text
https://jichangceshi.com/tools/dns-leak-test/
```

切换节点前后各查一次 [出口 IP 和地区](https://jichangceshi.com/tools/ip-check/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)，再对照 [网络工具箱](https://jichangceshi.com/tools/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) 的结果。

## 📸 晚间测速截图

[![网际快车香港节点测速，下载 182.31 Mbps，上传 41.43 Mbps，延迟 200 ms](https://jichangceshi.com/images/wjkc-speedtest-user-2026-11-04.png)](https://jichangceshi.com/posts/wangjikuaiche?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)

这张截图由用户提供，测试时间为北京时间 21:01。香港节点连接到桃园测速服务器，下载达到 **182.31 Mbps**，延迟仍有 **200 ms**。下载大文件和实时通话要看不同的指标。[查看测试条件](https://jichangceshi.com/posts/wangjikuaiche?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) · [看懂测速结果](https://jichangceshi.com/posts/airport-speed-test?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)

## 📱 按用途找实测

- 🤖 [ChatGPT 和 Claude](https://jichangceshi.com/rankings/?features=openai,claude&utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)　区分打开网页、登录和收到回复。
- 🎬 [Netflix 和 YouTube](https://jichangceshi.com/rankings/?features=netflix,youtube&utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)　核对播放的是公开预告还是完整影片。
- 💻 [下载客户端](https://jichangceshi.com/tools/download/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)　按设备选择安装包，导入订阅后再复测。

## 常见问题（FAQ）

### 记录里有 34 条节点，为什么只有 11 条连通？

[网际快车 2026 年 12 月 6 日的记录](https://jichangceshi.com/posts/wangjikuaiche?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme#platform-support) 中，34 条是订阅列出的数量，11 条是当次测试连通的数量。两者都不能代表你现在的可用数量。[查看测评方法](https://jichangceshi.com/about?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)

### 能打开 Claude 登录页，就能正常对话吗？

还不能确定。当次测试使用未登录的浏览器，只验证了登录页能打开。要确认对话可用，还需要登录后实际发送问题并收到回复。

## 💡 付费套餐怎么选？

[月付 10 元以内](https://jichangceshi.com/rankings/?budget=10&sort=price-asc&utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) · [完整排行](https://jichangceshi.com/rankings/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) · [优惠记录](https://jichangceshi.com/deals/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) · [风险记录](https://jichangceshi.com/risks/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)

先看近期限制和退款条件，再核对续费价。站内部分链接可能带来推广佣金。报价以结算页为准。

<details>
<summary>维护指南 · 更新测评和检查页面</summary>

测评原文在 [docs/posts](docs/posts)，工具页面在 [docs/tools](docs/tools)。更新时保留测试日期、节点地区、登录状态和实际操作，把未验证的项目单独注明。

使用 Node.js 22 和 pnpm 10.32.1。在仓库根目录安装依赖并预览：

```sh
pnpm install --frozen-lockfile
pnpm run docs:dev
```

发布前运行 `pnpm run docs:build`，再运行 `pnpm run docs:check`。[查看部署流程](.github/workflows/deploy-pages.yml)

</details>
