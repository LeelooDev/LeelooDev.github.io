---
title: 一个人 + 6 个 AI 智能体：从 0 打造高盈利 iOS 应用公司的完整实战手册
date: 2026-12-22T00:30:00
category: ai
tags: [iOS, AI智能体, 独立开发, SwiftUI, ASO, 订阅变现, 增长策略]
cover: /images/one-person-ios-ai-company/cover.jpg
coverAlt: 一个人配合 6 个 AI 智能体打造现代 iOS 应用公司的概念封面
coverFit: cover
coverPosition: center center
excerpt: 如今已有 3 人小团队靠单款移动应用与 AI 智能体部门做到年营收 8,000 万美元。这篇文章从 0 拆解「一人 iOS 应用公司」的完整工程与增长体系：1 个共享目录 + 6 个角色智能体、Xcode MCP 与 SwiftUI 技能配置、用一份 complaints.md 串联选品/开发/测试/付费墙/商店页与短视频增长，以及上线后每天 20 分钟运转 3 个自动化部门的实操蓝图。
dek: 真正被改写的不是「每个人都能做出 8,000 万美元爆款」，而是试错成本从几个月降到了几个周末——1 个文件夹、6 份角色简报与一份用户差评清单，就能撑起一家微型软件公司。
---

如今，已经有不少极小团队依靠**单款移动应用 + AI 智能体工作流**实现了年营收 100 万到 8,000 万美元（其中年收 8,000 万美元的案例，核心团队只有 3 个人）。顺着这条曲线推演，「**一个人运转一家高盈利 iOS 应用公司**」的窗口已经彻底打开。

这不是一篇停留在概念上的趋势空谈，而是一份可以直接照着落地的全链路实战手册，覆盖从零起步的 7 个关键环节：

1. **智能体编队**：1 个共享目录、6 个各司其职的智能体与模型分工
2. **环境与技能栈**：开工前必须装好的 Xcode MCP 桥接、模拟器工具与现代 SwiftUI 技能
3. **侦察选品（Scout）**：如何找到用户已经在付费、却怨声载道的 App Store 缝隙市场
4. **差评验证（Researcher）**：把竞品 1–3 星差评蒸馏成驱动全局的唯一核心文件 `complaints.md`
5. **工程构建与自动化测试（Builder & Tester）**：SwiftUI、Apple 端侧模型、App Intents 与 Maestro 真机尺寸回归
6. **定价与分发（Pricing & Growth）**：RevenueCat + Superwall 付费墙策略、内容格式契合、达人矩阵、App Store 10 语种槽位与自定义产品页
7. **上线后的日常运转**：把智能体升级为带「三层记忆」的 3 个自动化部门，每天清晨 20 分钟审阅迭代

整套流程兼容 Claude Code、Codex、Gemini 与 Cursor。更重要的是，跑通一遍之后，你会真正掌握未来几年最稀缺的核心能力——**用 AI 智能体编排一整套从工程到增长的闭环系统**。

---

## 一、智能体编队：1 个人、6 个智能体、1 个共享文件夹

所谓「一人智能体编队」，本质上并不神秘——它就是你 Mac 上的 **1 个项目文件夹**，里面放着 6 份简短的岗位说明书（brief）与 4 份共享上下文文件：

![一个人、六个 AI 智能体与一个共享工作区目录的协作架构](/images/one-person-ios-ai-company/agent-fleet-architecture.jpg)

```text
my-app/
  AGENTS.md        所有智能体开工前必读的总规则
  complaints.md    用户对现有产品最不满的 5 大痛点（驱动后续一切）
  formats.md       经实测跑通的短视频内容格式与数据复盘
  taste/           你真正喜欢的优秀 App 界面截图与审美批注
  agents/
    scout.md       负责在 App Store 筛选值得做的机会
    researcher.md  负责抓取并聚类竞品差评
    builder.md     负责用 SwiftUI 写代码并在模拟器自检
    tester.md      负责用 Maestro 编写测试并设法把 App 测崩
    pricing.md     负责订阅方案、付费墙与试用提醒
    growth.md      负责短视频脚本、ASO 关键词与商店页优化
```

每份岗位简报只需要说清四件事：**职责是什么、读哪些文件、写哪些文件、哪些动作必须先征得你批准**。每次开新会话，只需要指定角色即可启动，例如：*「你现在是 Researcher，先阅读 `agents/researcher.md`，然后开始执行。」*

智能体之间不需要复杂的消息队列，**文件本身就是交接棒**：Researcher 产出 `complaints.md`，Builder 照着写功能，Tester 照着写失败用例，Pricing 照着定付费墙标题，Growth 照着写视频前 3 秒钩子。如果同时混用多种编程工具，Codex 会默认读取 `AGENTS.md`，为 Claude Code 和 Gemini 分别建一行指向 `read AGENTS.md` 的 `CLAUDE.md` 与 `GEMINI.md` 即可统一规范。

关于模型分工，不必过度纠结，遵循三个实用原则即可：
- **开发主力**：优先用能直接桥接 Xcode 的编程 Agent（如 Claude Code 或 Codex）；
- **交叉验收**：测试与视觉挑刺务必换一个**不同的模型**，因为模型普遍会对自己写的代码和界面手下留情；
- **文案与增长**：钩子、商店页文案和本地化属于重写作任务，拿两个模型各写一版，留下读起来最像真人的那一个。

而你作为唯一的创始人，牢牢守住三条最终审批红线：**花钱、公开发布、提交给 Apple**。

---

## 二、开工前必须配齐的基建、MCP 与现代 iOS 技能

硬件与账号门槛非常明确：一台 **Mac**（Xcode 仅支持 macOS，软件本身免费），加上一年 **$99** 的 **Apple Developer Program**（用于 TestFlight 测试与上架 App Store）。**第一天就记得申请 Apple Small Business Program**：年收入低于 100 万美元时，苹果抽成直接从 30% 降至 **15%**，而且它还会为你解锁后文提到的免费云端 AI 推理额度。

接下来，把智能体真正接进 iOS 开发环境：

### 1. 打通 Xcode 与模拟器（双保险）
- **Xcode 官方 MCP 桥接**：打开 Xcode → `Settings` → `Intelligence`，开启允许外部智能体调用 Xcode 工具的开关，再运行一行命令挂载：
  ```bash
  claude mcp add --transport stdio xcode -- xcrun mcpbridge
  codex mcp add xcode -- xcrun mcpbridge
  ```
  接入后，智能体立刻获得约 20 项 Xcode 原生工具：读取编译报错、渲染界面预览、检索 Apple 官方文档。若使用 Claude Code，还可直接安装官方插件（自带 SwiftUI 与 Siri 技能）：
  ```bash
  /plugin install xcode@claude-plugins-official
  ```
- **XcodeBuildMCP（脱离 Xcode 窗口运行）**：官方桥接依赖 Xcode 保持打开，而开源的 `XcodeBuildMCP` 可以让智能体在无界面状态下自动编译、启动模拟器、点击屏幕并读取运行日志：
  ```bash
  npx -y xcodebuildmcp@latest init
  ```

### 2. 注入现代 SwiftUI 技能与发布 CLI
大模型训练语料里混杂着大量陈旧代码，如果不加约束，它们很容易写出 2021 年风格的过时 SwiftUI。第一天务必装上由知名 Swift 教育者 Paul Hudson 维护的免费技能 `SwiftUI Pro`（兼容 Claude Code、Codex、Gemini 与 Cursor）：

```bash
npx skills add https://github.com/twostraws/swiftui-agent-skill --skill swiftui-pro
```

此外还可以按需从 `Swift Agent Skills` 索引或 `swift-ios-skills`（涵盖近百项最新 iOS 规范）里补充特定技能。同时建议尽早装上 **App Store Connect CLI（`asc`）**，让智能体在终端里直接上传 TestFlight 构建、更新商店文案与截图——把繁琐的网页表单交给智能体准备，你只保留最后点击「提交审核」的按钮。

把这些硬约束写进项目根目录的 `AGENTS.md`，例如：「每次改动后必须自行编译运行」「在模拟器亲眼看到画面之前，绝不要告诉我功能已经好了」。

---

## 三、侦察兵（Scout）：不要从空想出发，去接管「有人付钱却没人管」的市场

独立开发最容易掉进的坑，是凭空想一个自己觉得很酷的点子。更稳妥的起点是：**找到一个用户已经在掏钱、但用得一肚子火的细分市场。**

有一组行业数据足以说明机会在哪里：**2020 年之前上线的老应用，至今仍占据 App Store 全部订阅收入的 69%。** 商店里绝大多数真金白银，都沉睡在早已疏于维护的老旧 App 里。

### 1. 黄金三条件筛选法
打开 Appfigures 或 Sensor Tower，选一个实用类目（例如 Utilities），按收入排序，寻找同时满足三个信号的标的：
1. **真实营收**：证明需求已验证，用户愿意掏钱；
2. **评分低于 3.5 星**：证明用户很不满意，却因为没有更好替代品而继续付费；
3. **超过 6 个月未更新**：大概率意味着原开发者已转移重心，不会在你入场后迅速反击。

同时满足这三点，就意味着**有人付钱，却没人照看**。紧接着做两步扩展：
- **看关键词难度**：在 Appfigures 检查该应用排名前列的关键词——优先选择「高商业价值 + 低竞争难度」的词，这样不烧广告费也能靠自然搜索拿到早期流量；
- **顺藤摸瓜**：拉到商店页底部的「你可能还喜欢（You Might Also Like）」，里面的每一个关联应用都是一个小众细分市场。花 30 分钟重复这三项排查，就能攒出 20 个高潜力候选。

### 2. 反向路径：从「离开办公桌的痛点」出发
如果不从现有 App 切入，也可以从真实抱怨出发（例如浏览 Reddit 抱怨帖或 `ideabrowser.com` 这类每日创业痛点库）。挑选移动应用方向时，有一个极好用的过滤器：**优先找人们在「离开电脑桌」时遇到的麻烦**——发生在卡车驾驶室、厨房、健身房或医院候诊室里的痛点，才天然属于手机。然后反过来去 App Store 搜索这个问题：如果搜不出好产品，或者排前面的又老又烂，你就找到了切口。

另外，**先想「服务谁」，再想「做什么」**：开发者习惯为同行写工具，导致程序员与极客市场卷到极致，而许多庞大却被忽视的人群（比如孩子睡后拥有 30 分钟独处时间的年轻妈妈、或者需要好用却不想被贴上「老年版」标签的银发群体）面前可能只有两三个老旧竞品。同时，重点留意那些让用户**大量打字、手动分类或费力阅读**的老应用——这些恰恰是端侧 AI 最擅长代劳的工作。

### 3. 交给 Scout 智能体的初筛提示词
导出一份类目 Top 200 的 CSV 后，直接丢给智能体跑第一轮筛选（记住，第三方营收只是估算值，用于横向对比，切忌当成精确数字）：

```text
Here's a CSV of the top 200 apps in [category] with revenue, rating, last update and top keywords.
Give me the 15 where revenue is above $20K a month, the rating is under 3.5, and the last update was more than six months ago.
For each one, add a line on what the app does and a line on what an on-device AI model could do better.
Sort by revenue and leave out games.
At the end, tell me which of these looks tempting but is probably a trap, and why.
```

末尾那句**「指出哪几个看起来诱人但可能是陷阱」**至关重要——AI 天性喜欢顺着你夸，逼它去唱反调，它才会主动帮你排查诸如「Apple 系统自带功能已经免费覆盖了」之类的致命暗礁。最后，顺手去免费的 **Meta Ad Library** 查一下细分赛道头部 App 正在投放的广告：如果某条广告连续跑了好几个月，大概率在稳定赚钱，立刻存进素材文件夹留到增长阶段复用。

---

## 四、研究员（Researcher）：用 1 份 `complaints.md` 驱动后续全部决策

选定候选方向后，写第一行代码之前，先把用户的真实不满一字不差地挖出来。开源工具 `app-store-scraper` 可以直接拉取 App Store 评论，你甚至不需要自己学用法，直接交给智能体执行：

```text
Use the app-store-scraper npm package to pull as many reviews as it will give you for these 20 apps: [list].
Save them to reviews.csv with the app name, rating, date, title and text.
Then take only the 1 and 2 star reviews and cluster them into the top 5 complaints.
For each complaint, tell me how many reviews mention it and quote 5 users word for word.
Save the result to complaints.md.
```

实操中有三个细节能大幅提升洞察质量：
- **跨区合并去重**：Apple 单地区只开放最近几百条评论，让智能体同时抓取美国、英国、加拿大和澳大利亚四个英语区并去重，样本量就非常充足；
- **单独精读 3 星评论**：1 星评论往往来自忘了取消免费试用而情绪爆发的人，**3 星评论才是冷静的真实用户，会清清楚楚告诉你到底缺哪两个功能**；
- **扫一遍 4–5 星好评**：这是现有产品不能丢掉的底线清单。

这份沉淀下来的 `complaints.md` 是整个项目最值钱的资产，后续五个环节全靠它驱动：

![一份 complaints.md 如何从 App Store 1-3 星差评出发，串联起产品功能、自动化测试、付费墙文案、商店截图与短视频开头](/images/one-person-ios-ai-company/complaints-flywheel.jpg)

阅读差评时，将它们归为三类：
1. **吐槽价格贵**：只要还在续费，其实是**强需求的好消息**，但别把核心卖点做成「打价格战」；
2. **吐槽 Bug / 闪退 / 丢数据 / 升级 iOS 后崩溃**：说明你只需要把同样的事做得稳定可靠就能胜出；
3. **吐槽产品设计（最优切口）**：步骤太繁琐、操作中途弹广告、取消订阅藏得极深、呼声很高的功能常年不做——这些都能用干净的产品决策一击命中。

同时去 Reddit 搜索 `"alternative to [竞品名]"`，把所有求替代品的帖子存下来——他们不仅提供了交叉验证，更是你后面最精准的首批种子测试用户。**设定止损线**：如果评论整体很满意，或唯一抱怨只是价格，果断退回清单换下一个；此时放弃只亏一个下午，写完代码再放弃亏的是一整个月。

### 写代码前的零成本「幻灯片测需求」
正式写代码前，再跑一道极低成本的市场测试：花两天晚上，用新账号在 TikTok 发 5 条 **3 页图文幻灯片（Slideshow）**——第 1 页直接照搬 `complaints.md` 里的用户原话痛点，第 2 页放智能体几分钟画出的界面概念图，第 3 页展示解决后的爽感结果。

**别盯着播放量，只看评论区。** 只要陌生人开始主动追问「这什么 App？在哪下？」，就在简介挂上候补名单（Waitlist）链接——像 Scratch AI 团队在产品上线前，仅靠手工发幻灯片就攒下了 5,000 名候补用户。如果换两组不同开头测完 10 条依然毫无水花，请认真对待这个信号：你只花了两个晚上、一行代码没写，就避开了一个伪需求。

---

## 五、构建者（Builder）：极速开发、去 AI 味与三个降维特性

在今天，把 App 写出来反而是整条链路里最快的一步。开工第一步，把 `complaints.md` 绑定为开发准绳：

```text
Read complaints.md. This is why people are unhappy with the apps we're replacing.
Before you build any screen, tell me which complaint it answers.
If a screen or feature doesn't answer 1 of the 5, ask me before building it.
Build in SwiftUI. After every change, build the app, run it in the simulator, take a screenshot and check it yourself before telling me it works.
```

务必保留最后一句——AI 写 iOS 之所以在今年发生质变，正是因为它们能通过 Xcode MCP、XcodeBuildMCP 或 `ios-simulator-mcp` 自己跑模拟器、点界面、截屏看效果，形成「编码 → 运行 → 截图自检 → 修复」的闭环。

同时，在 `AGENTS.md` 里贴入这 6 条铁律，能提前规避绝大多数 AI 写 iOS 的怪毛病：
- 一律使用 **SwiftUI 与 Apple 原生标准控件**，禁止自造花哨 Tab Bar 和奇怪按钮；
- 每个按钮、输入框和页面都必须赋予 `accessibilityIdentifier`，方便自动化测试按名称精准定位；
- 内置一个 **Demo 模式**，一键填充 12 条逼真数据，确保预览与商店截图永不出现空状态；
- 禁止手动修改 `.xcodeproj` 工程文件；
- **一次只写一个页面**，写完后立刻追问自己「怎么让它更简单、更好用」并直接重构（连续追问两三轮「再简化一点」，消除过度设计的效果出奇地好）；
- 删除文件、调整价格或向 Apple 提交任何内容前必须先征得批准。

### 如何彻底去掉「一眼 AI 味」？
AI 随手生成的界面通常两秒就能看穿：紫蓝渐变、卡片套卡片、圆角大到失控。三招就能治好九成：
1. **建立 `taste/` 审美参照夹**：丢进 4–5 张你真正爱用的优秀 App 截图，每张附一句「好在哪里」——大模型照着具体视觉参照对齐的能力，远强于理解抽象的「做得干净点」；
2. **死守 Apple 原生控件**：天然适配全尺寸屏幕，还能免费获得最新系统设计语言；
3. **跑一遍去味技能 + 跨模型审丑**：安装开源技能 `unslop`（`claude plugin install unslop --marketplace heydamir/unslop`）自动扫描并修复 AI 模板痕迹，并把一个模型做的界面截图交给另一个模型挑刺。

### 碾压老旧竞品的 3 个现代 iOS 杀手锏
老旧高收入应用最难追赶的，正是这三项新能力：
1. **零推理成本的端侧 + 私有云 AI**：调用 Apple 的 **Foundation Models** 框架，直接运行驱动 Apple Intelligence 的端侧小模型——离线可用、数据不出手机、**推理成本完全为零**。它约支持 4,000 Token 上下文，极其适合摘要、打标签、从杂乱文本或小票里提取结构化数据（注意为不支持 Apple Intelligence 的旧机型提供平滑降级方案）。遇到更复杂的长文本推理时，可接入 Apple Private Cloud Compute 更大模型（上下文约扩大 8 倍）；只要你加入了 Small Business Program 且全线应用首次下载量在 200 万以内，向 Apple 申请通过后同样**免 API 账单**（注意为单用户每日限额做好优雅兜底）。这意味着你在做大之前，几乎可以把 AI 边际成本压到零。
2. **App Intents（面向系统助手的可操作性）**：把用户最常用的 3 个核心操作暴露成 App Intents，让 Siri、快捷指令与 Spotlight 不打开 App 就能直接调度你的应用。未来当越来越多用户直接对系统助手下达指令时，助手只会优先调用那些「自己能操作」的 App。
3. **首屏一键导入（Import Button）**：用户明明讨厌老应用却迟迟不走，最大阻力往往是「数据全在里面」。只要老应用支持导出，花一个下午让智能体写好「从旧应用一键迁移」，直接放到首屏，转化阻力瞬间减半。

> **合规红线**：借鉴市场需求绝不等于抄袭。务必使用完全原创的名称、视觉设计和截图，严禁在标题、关键词或商店页中出现任何竞品名称与商标，否则必遭 App Review 拒审。

---

## 六、测试员（Tester）：用自动化测试锁死 5 大差评与过审底线

智能体说「没问题了」绝不能轻信，你需要一套硬核的验收防线。推荐使用开源移动测试框架 **Maestro**——它的测试脚本像自然语言一样清晰（打开 App、点击按钮、输入文字、校验元素出现），且能直接挂给智能体编写与自愈。

针对 `complaints.md` 里的 5 个痛点，**逐一写 5 条「若存在同样毛病就会失败」的回归测试**：例如竞品容易丢数据，就测试写入后杀进程重启是否还在；竞品取消订阅难，就测试 3 次点击内能否找到入口。

```text
Read complaints.md. For each of the 5 complaints, write a Maestro flow that would fail if our app had the same problem.
Run all 5 on the simulator and fix the app until they pass.
Then run them on the smallest iPhone, the largest iPhone and an iPad, and show me a screenshot of every screen on each.
From now on, run these before every build.
```

多尺寸屏幕截屏能提前消灭无数 1 星惨案（比如小屏 iPhone 上提交按钮被键盘挡住）。此外，顺手做一次**点击次数对比**：数一数竞品完成核心操作要几步，如果它要 6 步，把你的压缩到 2 步并写进自动化校验——这在后续推广短视频里，10 秒就能讲清核心优势。

在邀请真人试用前，先埋好两个轻量工具：**Sentry**（崩溃堆栈监控）与 **TelemetryDeck**（不采集隐私数据的漏斗与页面留存分析）。然后拿 TestFlight 公开测试链接（支持最多 10,000 名外部测试者，首版需过一次 Beta 审核）回到之前保存的 Reddit 求替代品帖子，坦诚告知大家你看到痛点后做了个新选择、欢迎免费体验挑刺。**你不需要几千人，前 20 位真实用户反馈的含金量最高**，收到后全部追加写回 `complaints.md`。

正式提交 Apple 审核前，用下面这段清单让智能体做一次 1 分钟自动预审，避开 90% 的无聊拒审理由：

```text
Audit this project before I submit it to App Review. Give me PASS or FAIL for each, with the file:

• No placeholder text, dead buttons or leftover test screens.
• Every permission request explains what the user gets out of it.
• The paywall has a Restore Purchases button, working Privacy Policy and Terms links, and shows the real price and how it renews.
• Nobody is forced to make an account before the main feature works. If there are accounts, there's a way to delete one inside the app.
• No other company's name or logo anywhere in the app or the store listing.
• The AI features still work, or fail politely, on a phone without Apple Intelligence.

Then write a short note for the reviewer explaining what the app does and how to test it.
```

审核员每天面对长长的队列、每款应用只有几分钟，把「点哪里、怎么测」写得清清楚楚能省去大量来回拉锯。

---

## 七、定价官（Pricing）：上线第一天就搭好高转化付费体系

**绝不要等上线有流量了再补内购**，否则发布初期最宝贵的流量红利全部白白流失。两款工具足以撑起专业级变现底座：**RevenueCat** 负责订阅账单与权限状态校验，**Superwall** 负责云端配置付费墙与 A/B 测试——第一版付费墙大概率不是最优解，用 Superwall 一下午就能热更新调优，无需重新提审。

结合 RevenueCat 覆盖 11.5 万余款应用的 2026 年度基准数据，六个定价铁律值得直接照搬：

| 策略维度 | 推荐做法 | 背后的核心数据与逻辑 |
| :--- | :--- | :--- |
| **弹出时机** | 紧跟「首次成功体验（First Win）」之后，绝不在刚打开时弹 | 在 1 分钟内先让用户扫完第一份文档、拿到第一份摘要，建立信任后再收费 |
| **付费墙硬度** | 免费给 1 次完整体验，第 2 次启用硬付费墙（Hard Paywall） | 硬付费墙第 35 天转化率约 **10.7%**，约为免费增值模式（2.1%）的 **5 倍**，且一年留存几乎一致 |
| **默认套餐** | 年付设为默认选项，旁边并排展示周付作价格锚点 | 年付续订率约 **83%**，月付约 39%，周付仅约 19% |
| **试用期与透明时间线** | 从 3 天试用起步并尽早测试更长试用；按钮上方明示「今日解锁 → 第 2 天提醒 → 第 3 天扣费」 | 短于 4 天试用转化约 25%，17 天以上长试用可达约 42%；主动发扣费提醒能极大减少「偷扣钱」1 星差评 |
| **首月留存守护** | 重点盯紧年付用户第 1 个月，适时推送成果回顾或实用提醒 | 约 1/3 的年付退订发生在首月，且退订后 **95% 永不回归** |
| **流失召回** | 在 App Store Connect 开启 Win-Back Offers | 一次配置，自动在商店页和应用内向历史退订老客展示回归折扣 |

---

## 八、增长官（Growth）：跳出「月入 $72」魔咒的四级增长引擎

数据很残酷：上线满一年后，普通新订阅 App 的月收入中位数只有大约 **$72**。决定你是赚零花钱还是做成真生意的，是下面这套系统化分发打法。

### 1. 先跑出「内容格式契合（Content Format Fit）」
消费级 App 除了产品市场契合（PMF），更需要**内容格式契合**——找到一种能稳定奏效的展示结构，把它交给别人按同样模板拍也能跑出效果。

把社交媒体看成供需市场：你的赛道是行业，**视频格式才是细分市场**。寻找红利格式的方法是抓「异常爆款（Outliers）」：千万粉大号出一条百万播放毫无参考价值，但**只有 1,000 粉丝的小号跑出 100 万播放，说明是这个内容格式本身在发力**。

每周一，让增长智能体通过 Apify 的 TikTok MCP 抓取过去 7 天细分赛道的约 100 条视频，筛出播放量远超粉丝数的小号爆款，拆解首帧画面、前 3 秒钩子与留存逻辑，并结合 `complaints.md` 生成 10 条像「给朋友发消息」一样自然的口语钩子：

```text
Use Apify's TikTok scraper to collect about 100 videos for [niche keywords] posted in the last 7 days. Check each post date yourself, because the search filter isn't always applied.
For each video get the views, likes, saves, shares and caption, plus the account's follower count. Look up the profile if the follower count is missing.
Find the outliers, meaning videos with far more views than the account has followers.
Group them by format and tell me which formats show up more than once from small accounts.
For each format, describe the first frame, the first 3 seconds and why you think it held people.
Then write 10 hooks for our app in those formats, each built on 1 complaint from complaints.md.
Write them the way a person texts a friend.
```

执行层面遵循 **80/20 法则**：80% 复刻已被验证的格式，20% 用来测试原创实验；有条件的话每天发 3 条（3 页幻灯片、录屏配音、2 步对比 6 步、念真实差评再给解法都试一遍），并把每条视频的格式、开头、播放、收藏与新增试用记录进 `formats.md`。**切记第 1 秒不要露 App 名字和 Logo**，先抛痛点或结果。判断跑通的标准只有三条：**同一格式连续奏效 3 次 + 评论区主动问软件名 + 发布当天试用启动量明显抬升**（光有播放没转化，说明只是娱乐爆款，继续换格式）。

### 2. 把验证过的格式交给素人达人矩阵
一旦跑通一种格式，立刻停止孤军奋战，找 10 位同领域小创作者：给一笔低底薪 + 每 10 万播放阶梯奖金，让每人用**全新垂直账号**只发你的应用。行业里的成功案例已经反复验证过这套打法——有团队靠 100 多名普通创作者在半年内用 2 万条视频跑出 3.5 亿播放（千次曝光成本约 $1）；也有 AI 笔记应用靠约 30 名素人发帖、零付费广告，在 4 个月内做到年入百万美元。

合作前立好三条规矩：**奖金凭后台数据截图结算、设月度封顶防单条意外爆款打穿现金流、提前拿到广告授权**。为防创作者倦怠，让他们一次拍好 1 段干净的 15 秒产品演示主体，再连拍 6–8 个不同的 3 秒开头拼接，一次拍摄出 8 条测试素材。至于 AI 数字人（如 Arcads、HeyGen）和定时分发工具（Postiz），**只用来放大已经被真人跑通的脚本**，并严格遵守平台 AI 标注与商业合作披露规则。

### 3. 把 App Store 商店页武装到牙齿
所有视频最终都会把用户导流进 App Store 搜索页。商店页只干两件事：**被搜到，以及让人点「获取」**。
- **截图直接回答差评**：用户通常只扫前 2–3 张截图，大字直击 `complaints.md`——「无广告」「完全离线」「随时一键取消」。让智能体一次性配好 `fastlane snapshot` 与 `frameit`，一行命令自动出全尺寸套壳图并批量本地化进 10 种语言（不确定的译文标注出来找母语者核对）；
- **用满美区 10 个语言槽位**：美区 App Store 不仅索引美式英语，还会同时读取墨西哥西班牙语、法语、巴西葡萄牙语、韩语、俄语、阿拉伯语、越南语等共 10 个本地化槽位的标题、副标题与关键词——填满它们，相当于比只写英文的应用多出近 10 倍搜索曝光空间（注意短语不要跨槽位拆开，主要语种务必认真写好）；
- **自定义产品页（Custom Product Pages）绑定关键词**：Apple 允许建多达 70 个自定义商店页，现在还可以直接绑定搜索词——搜「无广告扫描」的人落地到首图写着「无广告」的版本，搜「离线扫描」的人落地到写着「完全离线」的版本；
- **把评分弹窗留给最开心的瞬间**：Apple 每年对同一用户最多只弹 3 次系统评分框，只在用户刚完成一次爽感操作后触发。竞品在 3.5 星以下，你在搜索列表旁边挂着 4.7 星，本身就是最强的转化机器。

### 4. 只给跑赢自然流量的内容加投广告 + Web 测验入口
没跑出自然爆款前，一分广告费都别花。跑出来之后，直接用 **TikTok Spark Ads** 拿创作者授权码加热那条原帖（保留原评论与点赞）；同时把 Meta Ad Library 收集的 40 条竞品高表现广告喂给智能体，让它拆解结构并用「5 位模拟目标用户评委」从 20 个新创意里打分选出 Top 5 小预算测试。

配齐三件进阶追踪与放量工具：给每位达人发专属 **Apple Offer Code**（追踪谁真正带来付费，而非虚高播放）、用小预算投 **Apple Ads** 竞品词并指向直击痛点的自定义商店页、月投放做大后再接 **AppsFlyer** 做归因。最后，可以用 **Framer** 搭一个 3–4 题的网页小测验（Web-to-App Quiz），给出个性结果并在网页端完成订阅再跳转进 App——既能提前预热，又能绕开部分应用内分成（同时应用内仍保留标准订阅以符合规范）。

---

## 九、上线之后：把智能体编队升级为 3 个带记忆的自动化部门

上线后最容易拖垮单人开发者的，不是写代码，而是无休止的杂活：每周一扒视频、每天写钩子、回差评、盯数据、换截图。这也是极小团队能跑出大公司产出的核心秘诀——3 人做到 8,000 万美元年收的团队，背后运转着 9 个各占一个 Slack 频道的智能体部门（客服、数据分析、月测 3,000 条广告的创意投放、质检、达人管理、SEO/ASO、算力成本监控，甚至还有一个专门用来搭建新部门的元部门），每天约 $1,700 的模型消耗换来了接近 60 人的产出。

对单人起步的应用，**完全不需要 9 个部门，也无需烧高昂算力——在上线后保持 3 个自动化部门在常规订阅额度下运转就足够了**：
1. **客户部门**：每天清晨自动拉取 App Store 新评论、TestFlight 反馈与 Sentry 崩溃报告，把新痛点同步进 `complaints.md`，并起草好回复等你确认；
2. **内容部门**：每周一跑异常爆款抓取，每天输出脚本与幻灯片草稿，并用昨日数据更新 `formats.md`；
3. **商店部门**：持续监控关键词排名变化，提议新的商店截图与自定义产品页实验，把下一次发版打包准备妥当，只等你按提交。

一个真正能越跑越聪明的智能体部门，核心由五要素构成：**技能规范、共享记忆、反馈进化机制、适配模型与定时任务**。其中最值得下功夫的是**三层纯文本记忆结构**（也可参考开源记忆项目 `gbrain` 的思路）：
- `facts.md`：每次必读的长期事实；
- `logbook.md`：已经做过什么的操作日志；
- `lessons.md`：每一次犯错的原因与提炼出的原则。

让三个部门共享同一套记忆库，内容部门写钩子前就能顺手读到客服部门今早收到的新反馈。建部门时别自己硬憋规范，直接用下面这段「反问访谈提示词」让智能体采访你来生成：

```text
I want to create a new agent department for my app. Interview me first, 1 question at a time, until you can write its spec. Cover:

1. Its mission, in 1 sentence.
2. What it's responsible for, and what it should leave alone.
3. The specific tasks it does.
4. Where its information comes from, and which source wins when 2 disagree.
5. The tools it needs.
6. How it makes decisions.
7. Its guardrails: what it can do alone, and what has to be a draft for me.
8. What it does on a schedule.
9. How we'll know it's doing a good job, and how it learns from my feedback.

Then write the spec, create a memory folder with 3 files (facts, logbook, lessons), and run its first task as a draft.
```

要有心理预期：**前几轮产出一定很粗糙**。调教的方式和带新人一模一样——每次驳回都要说清「错在哪里」以及「背后的原则是什么」。成熟团队的实操经验是：大约 **6 轮**反馈后能达到及格线，**20 轮**左右，它在单一窄领域里的表现就会稳定超过创始人亲自动手。

跑顺之后，你作为单人创始人的一天会变得极其纯粹：**每天早上花 20 分钟审阅三个部门昨晚备好的草稿，批复通过或给出纠偏原则；剩下整天的时间，全部留给 AI 替代不了的事——和真实用户聊天，以及决定产品接下来去往何方。**

---

## 十、现在就开跑：一份直接贴进空文件夹的总启动指令

把下面这段总控提示词贴进空文件夹里的 Claude Code、Codex 或 Gemini，它就会像联合创始人一样，一步一步带你走完从环境搭建到上线运转的全流程：

```text
I want to find, build and grow an iOS app. Act as my partner and take me through these steps 1 at a time. Don't move to the next step until I say so.

0. Setup: check that Xcode's MCP bridge, XcodeBuildMCP and Maestro are connected, and that the SwiftUI Pro skill is installed. Give me the exact command for anything missing. Create AGENTS.md and an agents/ folder with 1 brief per job: scout, researcher, builder, tester, pricing, growth.

1. Find: ask whether I'm starting from an idea or from an existing app (tell me what to export from Appfigures or Sensor Tower). Shortlist options with real revenue, a rating under 3.5 and no update in 6 months. Tell me which one is probably a trap.

2. Validate: pull reviews for the top apps from the US, UK, Canada and Australia. Cluster the 1 and 2 star reviews into the top 5 complaints with real quotes, note what's missing from the 3 star ones, and save it all to complaints.md. Then draft 5 three-slide TikTok slideshows so I can test the hook before we build. Tell me honestly if the idea is too weak.

3. Build: one screen at a time, in SwiftUI with Apple's standard controls, each screen answering 1 complaint. Use Apple's on-device model where it helps, with a fallback for older phones. Add App Intents and an import from the app people are leaving. After every change, run it in the simulator, look at the screenshot, and ask how to make it simpler.

4. Test: one Maestro flow per complaint, on the smallest and largest iPhone. Audit the project for the usual App Review rejections. Help me invite 20 testers.

5. Monetize: annual plan as the default, a paywall right after the first win, and a trial timeline with a reminder the day before billing.

6. Grow: every Monday, find this week's outlier videos in our niche and write 10 hooks from complaints.md. Track every post in formats.md until one format works three times in a row, then write the brief I'd give creators. Also write the App Store page with one screenshot per complaint, fill in the extra US language slots, and propose three custom product pages tied to our keywords.

7. After launch: interview me to set up three agent departments (customers, content, store), each with its own memory folder.

At every step, tell me what you did, what you're unsure about, and what you need from me. Never use another app's name, design or branding. Never delete files, spend money or submit anything to Apple without asking.

Start with step 0.
```

---

## 写在最后：为什么不需要做到 8,000 万美元，这依然是一门极好的生意

回到最现实的问题：绝大多数单人开发者并不会一上来就做出年入 8,000 万美元的超级应用——能跑出那个量级的 3 人团队，背后是十余年深耕移动游戏与买量投放的深厚积累，AI 智能体放大的是他们原本就拥有的认知与手艺。

整套架构拆开看其实平淡无奇：不过是 **1 个文件夹、6 份岗位简报，以及 1 份写满用户怨气的文本文件**。但真正被历史性改写的，是**尝试的成本**：

不久之前，验证一个产品判断错误要付出几个月光阴与高昂的研发投入；今天，它只需要几个周末和一份你原本就在付的 AI 订阅费。你可以一年看错 5 次，第 6 次依然留在牌桌上。

而且，一门足够改变人生的独立软件生意根本不需要做到天文数字：**只要有 2,000 名用户愿意每年付 $50，在扣除 Apple 15% 小微企业抽成之前就是一年 $100,000 收入**——由 3 个智能体部门和每天清晨 20 分钟的审阅稳稳撑起。智能体会帮你读评论、写代码、每天发三条视频；而挑选一个你在乎的问题、告诉它们什么叫「好品味」，这份最迷人的创造本身，依然牢牢握在你自己手里。
