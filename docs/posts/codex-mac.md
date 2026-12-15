---
title: 国内怎么用 Codex？Mac 桌面版入门与网际快车实测
description: 中国大陆用户在 Mac 上用 Codex 前，先看 OpenAI 的地区限制。跟着 Codex 和 FlClash 同屏截图试一次对话、读懂网站测速代码，再用进程记录核实网际快车连接。
date: 2026-12-15
updated: 2026-12-15
author: jichangceshi
lang: zh-CN
cover: /images/codex-mac-route-20261215.png
keywords:
  - 国内怎么用 Codex
  - Codex Mac 桌面版
  - ChatGPT Codex
  - 网际快车
---

# 国内怎么用 Codex？Mac 桌面版入门与网际快车实测

我从 4 月开始用网际快车，平时在 Mac 上用 ChatGPT 和 Codex，感觉连接很稳定。但 12 月用未登录的浏览器单独复测时，4 条线路都没能确认收到 ChatGPT 的回复。可以直接看[<span style="white-space: nowrap">三次测评结果</span>](#网际快车测评结果)，对照每次测试的条件。

**中国大陆用户请先看地区限制。** 截至 2026 年 12 月 15 日，中国大陆未列入 [OpenAI 支持的国家和地区](https://help.openai.com/en/articles/7947663-chatgpt-supported-countries)。OpenAI 说明，从不受支持的地区访问可能导致[账号被封锁或暂停](https://help.openai.com/en/articles/9131992-chatgpt-and-api-services-in-unsupported-countries-and-territories)。下文的操作适用于身处支持地区、账号已有使用权限的读者。我的连接记录只能说明这台 Mac 当时发生了什么，购买网际快车也不会改变账号的地区资格。

## Mac 上从哪里打开 Codex？

1. 打开 [OpenAI 桌面应用下载页](https://learn.chatgpt.com/docs/app)，核对 Mac 的芯片型号。点屏幕左上角的苹果菜单，选“关于本机”，就能看到芯片信息。官方下载页的 Mac 版标注为 Apple Silicon。
2. 安装后打开 **ChatGPT**，用自己的 ChatGPT 账号登录。在应用的产品选择器里选 **Codex**。如果已经在 Codex 界面，可以直接新建对话。这套操作用不到 VS Code，也不用打开终端。
3. 点左上角的 **新聊天**，在“和 Codex 一起工作”输入框里发一句简短的问题，先看看能不能收到完整回复。

以前用过独立 Codex 客户端的读者，可能会疑惑为什么下载页写着 ChatGPT。现在两者共用桌面应用，Codex 保留了专门的项目和代码审查界面。[官方桌面版使用说明](https://learn.chatgpt.com/docs/get-started-with-chatgpt)

### 我的 Mac 实测：Codex 对话和网际快车同屏

我把 Codex 和 FlClash 并排放在 Mac 屏幕上。左边先聊了几句博客，随后我问：“帮我计算一下 999+666 等于多少？”Codex 回答 **999 + 666 = 1665**。右边的 FlClash 仪表盘显示，当前配置是 **网际快车.yaml**。

<figure style="margin: 1.25rem 0">
  <a class="no-external-link-icon" href="/images/codex-mac-desktop-redacted-20261215.png" target="_blank" rel="noopener noreferrer" aria-label="在新窗口放大查看 Codex 与网际快车同屏截图">
    <img src="/images/codex-mac-desktop-redacted-20261215.png" width="2864" height="1540" loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; margin: 0; border-radius: 10px; outline: 1px solid #87939940; cursor: zoom-in" alt="Mac 同屏实测。左侧 Codex 显示博客对话、加法回复和 GPT-6.3 Astra 模型，右侧 FlClash 显示网际快车.yaml、运行时长及累计流量">
  </a>
  <figcaption style="margin-top: 0.7rem; font-size: 0.9em; line-height: 1.65"><a href="/images/codex-mac-desktop-redacted-20261215.png" target="_blank" rel="noopener noreferrer">点击放大同屏截图</a> · 已隐藏全部项目、会话标题、项目域名、IP 地址和账号。</figcaption>
</figure>

放大看左侧，输入框下方显示的模型是 **GPT-6.3 Astra**。上方的“用时 31 秒”对应前面那条关于博客的提问，截图里没有显示这道加法题的耗时。

右侧 FlClash 已运行 **25 小时 32 分 17 秒**，累计上传 241.2 MB、下载 647.4 MB。这些数字统计的是整个客户端，不能据此算出 Codex 单独用了多少流量，或断定它连续工作了 25 小时。

## 网际快车测评结果

**在这台 Mac 上，Codex 能正常回复。** 另外一次独立采样也记录到 Codex 通过网际快车联网。截图里的加法题和这条连接没有逐条对应，以下记录也没有测出 Codex 的平均回复时间。

| 日期 | 测评结果 |
| --- | --- |
| <span style="white-space: nowrap">12月15日</span> | **Codex 桌面版**<br>FlClash 和 macOS 记录里的本地端口均为 `55647`。这条连接持续 75 秒，上传 801.7 KB、下载 10.8 KB。[查看连接记录](#我怎么确认这次-codex-用了网际快车) |
| 12月6日 | **ChatGPT 网页版**<br>用未登录的 Chrome 复测 4 条线路。3 条可以输入问题，发送后 22 秒内未确认收到回复，另 1 条停在安全验证页。美国直连线路又试了一次，等待 50 秒仍未见回复。[查看逐条记录](/assets/codex-web-check-20261206.txt) |
| 11月4日 | **香港节点测速**<br>一位使用中国联通家庭宽带的读者提供了 [Speedtest 截图](/images/wjkc-speedtest-user-2026-11-04.png)。当次下载 **182.31 Mbps**、上传 **41.43 Mbps**，空载延迟 **200 毫秒**。这是另一条线路的单次测速。 |

如果你在意流量费用，先看线路名称里的倍率。11 月 4 日核对后台时，网际快车有 9 档套餐、39 条线路。一次性 20 GB 包售价 6.80 元，30 天日享包售价 28 元，每天 60 GB。假如全程按本次线路标注的 5 倍扣量，20 GB 约能传输 **4 GB**。这是按标价换算的结果，实际扣量和现价以后台为准。

## 第一个项目任务：让 Codex 看懂网站的测速按钮

本站工具箱里的“测量本站响应”，到底是我的电脑在测，还是网站服务器在测？我把相关代码摘成了一份文本文件，第一次用 Codex 的读者可以拿它练手。

在访达里新建一个空文件夹，取名为“测速练习”。把<a href="/assets/codex-response-demo.txt" download="codex-response-demo.txt">本站测速代码节选</a>下载到这个文件夹。回到 Codex，打开这个文件夹作为项目，确认目录里只有刚才的文本文件。

练习文件截取自本站的 `NetworkToolbox.vue`。在对话框里发下面这段话即可。

> 只读这个文件夹里的文本，不要修改文件，也不要运行代码。请帮我找出“测量本站响应”按钮对应的函数。页面一打开就会测速吗？谁发起请求、请求哪个文件、测几次、超时怎么算？请用普通用户能听懂的话回答，每个结论都附上对应的代码片段。

这次 Codex 在本站项目里找到了按钮上的 `@click="measureResponse"`。再看 `measureResponse` 函数，开头的问题就有了答案。**测速在访客自己的浏览器里运行，点击按钮才开始。** 浏览器连续向本站请求 5 次 Logo 文件，分别记录从发出请求到读完文件花了多少毫秒。

读完 Codex 的回答，可以用文本编辑器打开练习文件，按 Command + F 核对下面三处。

| 在文件里找什么 | 能核实什么 |
| --- | --- |
| `/images/logo.svg` | 浏览器请求的是本站的一张小图。 |
| `probeCount = 5` 和 `2500` | 连测 5 次，每次最多等 2.5 秒。超时的请求不计入耗时统计。 |
| `samples.sort` 和 `median` | 把成功的耗时排序后取中位数，另列最快、最慢和成功次数。 |

例如 5 次里只有 3 次成功，耗时分别为 80、100、600 毫秒，页面会显示中位耗时 100 毫秒、成功请求 3/5。只看 100 毫秒，很容易漏掉另外两次失败。你也可以打开[本站工具箱](/tools/#toolbox-response)亲自点一次。

还可以追问：“如果五次全超时，页面会显示什么？请找到对应提示文字。”在文件里搜“次请求均失败”就能验证。

换成自己的项目时，可以先让 Codex 找到相关文件，等它解释清楚再交代要改哪一处。拿这个按钮来说，下一步可以是“只改按钮下的说明，让读者知道谁在发请求。保留原来的测量逻辑，改完给我看差异”。在差异视图里检查一下，改动应该只涉及那行说明。万一对话中断，先看已有改动，再决定从哪一步继续。

## 我怎么确认这次 Codex 用了网际快车？

浏览器和桌面应用都可能访问 `chatgpt.com`。所以我把 FlClash 里的连接和 macOS 上正在联网的程序对照了一遍。**对上的是本地端口 `55647`，以及这条连接存续的时间。**

### 先看当时选中的配置

![FlClash 配置页中，网际快车.yaml 右侧有蓝色选中标记](/images/codex-mac-profile-20261215.png)

这是我这台 Mac 上的 FlClash 配置页。蓝色勾选标记在“网际快车.yaml”右边。接下来还得看请求实际走了哪条线路。

### 再看同一条连接的去向和时间

![FlClash 的 chatgpt.com 连接详情，线路标注美国住宅·直连·5倍消耗，来源端口为 55647](/images/codex-mac-route-20261215.png)

截图底部“来源”的最后五位是 **55647**。这条连接的主机是 `chatgpt.com`，线路显示“美国住宅·直连·5倍消耗”，共上传 801.7 KB、下载 10.8 KB。“住宅”和“5 倍”是线路名称中的标注，我没有单独验证出口 IP 类型或实际扣费。

![同一连接的详情下半页，显示主机、TCP 类型以及创建和关闭时间](/images/codex-mac-time-20261215.png)

FlClash 记录的创建时间是 2026 年 12 月 15 日 06:30:12，关闭时间是 06:31:27。截图使用这台 Mac 的洛杉矶时间，换算成北京时间为当天 **22:30:12 至 22:31:27**。

### 最后确认占用端口的是哪个程序

我用 macOS 自带的 `lsof` 查看已建立的 TCP 连接，再用 `ps` 核对进程来自哪个应用。下面摘出两条采样，时间与截图一致。

| Mac 本机时间 | 进程名 | 进程编号 | 本地端口 |
| --- | --- | --- | --- |
| 06:31:00 | codex | 922 | 55647 |
| 06:31:26 | codex | 922 | 55647 |

[查看这条连接的 34 条采样和桌面应用进程记录](/assets/codex-mac-20261215.txt)。进程 922 的程序路径位于 ChatGPT 桌面应用内，父进程是 Codex 辅助程序。这 34 条是对**同一条连接**的重复观察。

这些记录能确认连接走了哪条线路。由于传输内容经过加密，我无法把某一句提问对应到这条连接上。

## Codex 回复慢，先看哪里？

- **登录时提示地区不支持。** 先核对上方的官方地区清单。如果所在地不受支持，购买网络套餐无法解决账号资格问题。
- **能聊天，却说找不到文件。** 在访达确认文件确实放进了所选项目，再让 Codex 只列出当前目录的文件名。若它列不出练习文件，先检查文件夹和访问权限。
- **任务看起来停了。** 先看对话里有没有等待你确认的操作，再查 [OpenAI 服务状态](https://status.openai.com/)。如果只有大项目慢，拿上面的小文件做一次对照，记录从发送到首次回复、再到任务完成分别用了多久。

截图里的 **278 毫秒**是 FlClash 显示的节点延迟。工具箱里的毫秒数反映浏览器访问本站的耗时。要判断 Codex 用起来是否流畅，我更在意它多久开始回答、能否读完文件并给出可核对的结果。

如果想比较不同时段的网络表现，可以参考[机场测速方法](/posts/airport-speed-test)。

## 网际快车能用 Codex 吗？我的实测结论

**可以。在我的 Mac 上，Codex 桌面版能通过网际快车联网，也能正常回答问题。**

[同屏截图](#我的-mac-实测-codex-对话和网际快车同屏)里，Codex 正确算出了 999 + 666 = 1665。我还在 12 月 15 日单独核对了[这台 Mac 的连接记录](#我怎么确认这次-codex-用了网际快车)。macOS 和 FlClash 记录的端口 `55647` 和连接时间都对得上，确认了 Codex 当时通过网际快车的美国线路连接到 `chatgpt.com`。

从 4 月用到现在，我觉得日常使用很稳定。这是我在这台 Mac 上的个人体验，单次连接记录无法说明所有节点都一样流畅。

**<AirportInvite provider="wangjikuaiche">网际快车官方网址</AirportInvite>** · [网际快车测评](/posts/wangjikuaiche)
