# 机场测试 · 节点实测与网络检测

[**查机场排行**](https://jichangceshi.com/rankings/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) · [**看月度报告**](https://jichangceshi.com/reports/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) · [**查风险记录**](https://jichangceshi.com/risks/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) · [**打开网络工具箱**](https://jichangceshi.com/tools/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)

**能打开 Claude 登录页，就能正常对话吗？** 在 [机场测试](https://jichangceshi.com/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)，你可以按平台筛选机场，再回到测评里核对测试日期、节点和实际完成的操作。

## 一次实测能说明什么？

以 [网际快车 2026 年 12 月 6 日实测](https://jichangceshi.com/posts/wangjikuaiche?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme#platform-support) 为例，当次订阅里有 34 条节点，测试时连通了 11 条。下面的记录只适用于当时测到的节点。

| 想用的服务 | 当次实际测到哪一步 |
| --- | --- |
| [ChatGPT 和 Claude](https://jichangceshi.com/rankings/?features=openai,claude&utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) | 美国和台湾的测试节点能打开 ChatGPT 对话页和 Claude 登录页。登录后能否收到回复，仍待验证。 |
| [Netflix 和 YouTube](https://jichangceshi.com/rankings/?features=netflix,youtube&utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) | 新加坡节点播放了 YouTube 视频，美国节点播放了 Netflix 公开预告。付费正片能否播放，仍待验证。 |

对比其他服务商时，先看 [四个平台的筛选结果](https://jichangceshi.com/rankings/?features=openai,claude,netflix,youtube&utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)，再用 [测评方法与证据分级](https://jichangceshi.com/about?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) 区分商家说明和实测结果。

## 用自己的网络复测

1. **记录出口。** 用 [IP 查询](https://jichangceshi.com/tools/ip-check/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) 记下当前地区和运营商。切换节点后再查一次，看看出口是否变化。
2. **测试平台。** 打开 [流媒体与 AI 检测](https://jichangceshi.com/tools/streaming-check/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) 查看网页响应。想验证播放或对话，还要在对应平台实际试一次。
3. **排查差异。** 如果同一设备上的结果前后不一致，用 [DNS 泄漏检测](https://jichangceshi.com/tools/dns-leak-test/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) 对照解析服务商。记录时间、网络和节点，复测时每次只换一个条件。

## 付款前再查两项

- **预算**　[月付 10 元以内的套餐](https://jichangceshi.com/rankings/?budget=10&sort=price-asc&utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) · [优惠记录](https://jichangceshi.com/deals/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)。核对折扣适用周期和续费价。
- **近期变化**　[风险记录](https://jichangceshi.com/risks/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) · [更新归档](https://jichangceshi.com/reports/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme)。先看记录日期，再判断是否仍适用。

站内部分链接可能带来推广佣金。价格以结算页为准。[提交测评线索](https://jichangceshi.com/submit/?utm_source=github&utm_medium=referral&utm_campaign=jichangceshi_readme) 时请隐去账号、订阅地址和个人信息。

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
