# 步骤 19 — 量级下的性能测试与断裂点（台阶契约）

**阶段：** 上线生产。
**时机：** 在上线生产阶段，第 16 级之后（没有可观测性就不知道是什么坏了）和第 17 级之后（跑在
已经优化过的持久化之上），并且在第一次部署到生产之前。在每次会改变架构、持久化或某条关键流程的
部署之前重复，以及当容量估算变了（卖给了另一个客户、量级翻倍）时重复。在遗留系统里，用 N6 测出
来的量级跑，在规范化之后的第一次部署之前。
**形式：** 一次长发送；代理加载、测量并把它压垮；你读数字和断裂点。
**规模：** 按比例：在小项目里，一次预期量级的运行和一次"乘以十"的运行；在有后果的项目里，完
整，找到断裂点并把阈值记下来给监控用。

## 用途

第 3 级台阶用算式做了容量估算；这级台阶用真正跑着的系统来核对那些算式。在第一个用户进来之前，
我想知道三件事：系统在业务说的那个量级下表现如何（最常用的那个界面，响应时间是所有者能容忍的
吗？），在"乘以十"下表现如何（扛得住吗，还是什么会先扛不住？），以及**它在哪里断裂**：某样东西
屈服时的确切负载，以及那样东西是什么（数据库连接、内存、一个队列、一个锁）。断裂点是整个阶段里
最有用的数字，因为第 21 级台阶的告警阈值就是从它来的：一个"拍脑袋"定的告警不是报晚了就是一直在
报；一个定在测出来的断裂点之下、带一点余量的告警，在还来得及的时候报。我从一个生产系统里提取的
伸缩模式 [Ref. 12](../REFERENCIAS.md#ref-12)，以及那个因内存而死、看起来像测试失败的测试套件
[Ref. 44](../REFERENCIAS.md#ref-44)，是两个前身：第一个，关于测量真实负载；第二个，关于一个没有及
时找到的断裂点会伪装成别的东西。

**如果你是初学者。** 一次*负载测试*是一个模拟很多用户同时使用系统的程序，用来看看会发生什么。*
吞吐量*是每秒能扛多少个动作。*延迟*是一个动作要多久才响应；要看*中位数*（一半的动作比这个快）
和*95 百分位*（95% 比这个快；剩下的 5% 就是会来抱怨的那些用户）。*断裂点*是某样东西不再工作时
的负载量：不是"变慢了"，而是"数据库连接耗尽了"或者"内存满了"。而一个*阈值*是一个数字界限，超过
它监控就报警。

## 1. 所需上下文

下面这份是通用清单。你在每条提示词之前必须已经做好的具体文件，连同它们的内容和最低状态，在第
2 节里，在每条提示词前面的"发送提示词之前"方框里。

- 容量估算（第 3 级台阶或 N6）：预期量级和"乘以十"。
- 可观测性（16）已打开，用来看是什么坏了。
- 已优化的持久化（17）连同它的预算。
- 一个资源上和生产相像的测试环境，或者清楚它在哪里不一样。
- 关键流程（语义树里的那些，或遗留系统里表征测试覆盖的那些）。

## 2. 提示词

**初始（加载、测量、压垮）：**

**发送提示词之前**，下面这些必须已经存在，而且是你（或业务方和你一起）来做，不是代理：

- `docs/SIZING.md`，带预期量级（峰值并发用户、每小时事件数、每张表行数）和"乘以十"：它们是两级
  负载台阶。
- 填进提示词空位的关键流程清单，由你根据语义树写出来：用得最多的那些和有后果的那些。三到六条。
- 一个资源可与生产相比的测试环境，或者，如果做不到，在 `docs/ENVIRONMENTS_SURVEY.md` 里记下它
  在哪里不一样（内存只有一半、另一个引擎），好让那些数字带着这个修正来读。
- 测试环境里预期量级的数据（和第 17 级台阶同一个脚本）。
- 你和所有者一起定的容忍度：最常用的那个界面要多久业务才认为可以接受（两秒、五秒）。没有那个数
  字，结果无法判断。
- 最低可接受状态：你知道两级负载台阶、关键流程和容忍度。

> We are going to find out how this system behaves at the volumes of `docs/SIZING.md`, and where
> it breaks. In the test environment, with the observability of step 16 on and the data loaded at
> the expected volume: (1) write a load script that lives in the repository and drives the
> critical flows [list] from the screen or the API as users would, with a configurable number of
> concurrent users and duration, and with a test that proves the script really exercises each
> flow (the backend effect appears); (2) run it at the expected volume and show me, per flow:
> throughput, median and 95th percentile latency, error rate, and the resource usage of the
> server and the database during the run; (3) run it at ten times the expected volume and show me
> the same; (4) raise the load step by step until something breaks, and tell me exactly what
> broke first (database connections, memory, a queue, a lock, the disk) and at which load: that
> is the breaking point; (5) compare every number with the budgets of `docs/PERSISTENCE.md`, with
> the tolerance I gave you ([tolerance] for the most used screen) and with the sizing assumptions,
> and tell me which assumption was wrong, if any. Do not optimize anything yet. Write
> `docs/PERFORMANCE_[date].md` with the numbers, the commands, the breaking point and your
> diagnosis of the first bottleneck.
>
> Then contrast, which is the part that decides: write in `docs/PERFORMANCE.md` the
> `thresholds_total` the project declared, the `thresholds_met` the measurement met, and for
> each threshold its `threshold_condition` -- at what volume, at what concurrency, in which
> environment it holds. A figure that does not meet its threshold is RED and not merely
> measured. If a threshold carries no declared condition, ask me for it instead of assuming
> one: the same system passes at twenty people and fails at two hundred, so a threshold
> without its condition cannot be contrasted against anything.
>
> And every number you measure goes into the cell of the row of the affirmation
> it verifies, in `docs/PROFILE_MATRIX.md`: the pretended response time, the
> volumetry the system holds. That cell is born empty when the affirmation is
> written and is filled here, so that which non-functional affirmations are
> covered is derived from the table and not read out of this report (Annex H,
> CQ-28.4).
>
> When you need a decision from me, ask it with the four parts of UX-28
> (`docs/ANEXO_HEURISTICAS.md`) and in this order: the data that makes the question necessary,
> listed; one paragraph of at most five lines that links that data and lets the question be seen;
> the question itself with its possible answers numbered; and your recommendation. Say it at the
> technical depth the project declared in `communication_depth` -- `beginner`, `decision_maker` or
> `technical`; if the project declared none, use `decision_maker`.
>
> When what you need is not a decision but to learn something -- what serves the users, or what
> shape the design should take -- ask it open, as talk, with the four demands of UX-29
> (`docs/ANEXO_HEURISTICAS.md`): no numbered list of answers, because the list would be written by
> whoever does not know yet; name what you do not know and why it matters, one thing at a time;
> leave that open space in the design too, before any option; and before you fill in a low-level
> design rule the design does not state, say what you are about to infer and where you take it
> from, and ask me whether I have my own rules for it. When in doubt between deciding and
> learning, treat the question as one that learns.
>
> Before you propose how something will be handled, ask me how deep the coverage has to go and
> write it in `coverage_depth` -- `demo`, `production` or `enterprise`; the project declares it,
> there is no default, and if it is not declared do not assume one. Say in that same question that
> what gets built asks for professional knowledge and that the difference between a demonstration
> and a professional product is exactly which cases are left out. Then research the matter in
> depth and bring, with the eight demands of UX-31 (`docs/ANEXO_HEURISTICAS.md`): the general
> case, the most complex case, the minor casuistics that enrich the solution, and the edge cases
> that come out of the most complex use the functional frame makes predictable, enumerated in all
> their variants; one framework that resolves all of them and not a patch per case; for each case,
> where you researched it, your alternatives and what it costs; and the question of whether there
> is a case I would add that you did not see. You rate the effort; I choose what stays in and what
> stays out, and what stays out gets written down as left out.
>
> Reply in my language.

> [zh]
> 我们要搞清楚这个系统在 `docs/SIZING.md` 的量级下表现如何，以及它在哪里断裂。在测试环境
> 里，打开第 16 级台阶的可观测性，装载好预期量级的数据：(1) 写一个住在仓库里的负载脚本，
> 像用户那样从界面或 API 驱动关键流程 [清单]，并发用户数和持续时间可配置，还要有一个测试
> 证明这个脚本确实在演练每条流程（后端的效果出现了）；(2) 在预期量级上跑它，按流程给我
> 看：吞吐量、中位数延迟和 95 百分位延迟、错误率，以及运行期间服务器和数据库的资源使用；
> (3) 在预期量级的十倍上跑它，给我看同样的东西；(4) 一级一级地把负载加上去，直到有什么坏
> 掉，并准确告诉我最先坏的是什么（数据库连接、内存、一个队列、一个锁、磁盘）以及在什么负
> 载下：那就是断裂点；(5) 把每个数字和 `docs/PERSISTENCE.md` 的预算、和我给你的容忍度
> （最常用界面 [容忍度]）、和容量估算的假设做比较，并告诉我哪个假设错了，如果有的话。先
> 不要优化任何东西。写出 `docs/PERFORMANCE_[日期].md`，带上数字、命令、断裂点和你对第一
> 个瓶颈的诊断。
>
> 然后去对照，这才是做决定的那一部分：在 `docs/PERFORMANCE.md`
> 里写上项目声明的 `thresholds_total`、测量达到的 `thresholds_met`，
> 以及每个阈值的 `threshold_condition`——在哪个量级、哪个并
> 发、哪种环境下成立。达不到自己阈值的数字是**红**的，不是「已测量」。如果一个
> 阈值没有带声明出来的条件，来问我，不要去假定它：同一个系统在二十个人时过、在两百
> 个人时不过，所以没有条件的阈值没有任何东西可以拿来对照。
>
> 还有，你测到的每一个数字，都要进到它所核验的那条陈述所在行的格子里，在 `docs/PROFILE_MATRIX.md` 中：所
> 意图的响应时间、系统所承载的数据量。那一格在陈述被写下时是空的，在这里被填上，这样「哪些非功能性陈述已
> 被覆盖」就是从表里推导出来的，而不是从这份报告里读出来的（附录 H，CQ-28.4）。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。
>
> 用我的语言回复。

我在要求什么：一个也是量具的负载脚本（它住在仓库里而且有测试，因为一个不演练流程的负载脚本测的
是空气）；三次运行（预期、乘以十、直到压垮）；带命令的数字；和预算、业务容忍度以及容量估算假设
的对照，那正是发现第 3 级台阶在某件事上搞错了的地方；以及**先什么都不要优化**，因为不读诊断就
优化，改的是不该改的东西。

**收尾（阈值与待办项）：**

**发送提示词之前**，你手边必须有这些：

- `docs/PERFORMANCE_[日期].md`，由你读过，业务容忍度放在旁边：最常用的界面在预期量级下进得了容
  忍范围吗？"乘以十"呢？
- 和所有者一起，关于"乘以十"的决定：如果业务打算成长，"乘以十"之下的瓶颈现在就是待办项；如果不
  打算，它们可以等，带日期。
- 最低可接受状态：你读了断裂点，并决定了哪些瓶颈现在修。

> Record in `docs/PERFORMANCE.md`: the expected volume, the ten-times volume, the breaking point
> with what breaks, and the alert thresholds that monitoring (step 21) will use, set below the
> breaking point with a margin and above the expected volume. Open a pending item for each
> bottleneck that sits below [ten times the expected volume / the volume I decided], with the
> measured number as its acceptance criterion. Make the load test a gate in `docs/GATES.md`: it
> reruns before every deployment that changes the architecture, the persistence or a critical
> flow, and its results are archived with date and version. Show me the first run archived.
>
> When you need a decision from me, ask it with the four parts of UX-28
> (`docs/ANEXO_HEURISTICAS.md`) and in this order: the data that makes the question necessary,
> listed; one paragraph of at most five lines that links that data and lets the question be seen;
> the question itself with its possible answers numbered; and your recommendation. Say it at the
> technical depth the project declared in `communication_depth` -- `beginner`, `decision_maker` or
> `technical`; if the project declared none, use `decision_maker`.
>
> When what you need is not a decision but to learn something -- what serves the users, or what
> shape the design should take -- ask it open, as talk, with the four demands of UX-29
> (`docs/ANEXO_HEURISTICAS.md`): no numbered list of answers, because the list would be written by
> whoever does not know yet; name what you do not know and why it matters, one thing at a time;
> leave that open space in the design too, before any option; and before you fill in a low-level
> design rule the design does not state, say what you are about to infer and where you take it
> from, and ask me whether I have my own rules for it. When in doubt between deciding and
> learning, treat the question as one that learns.
>
> Before you propose how something will be handled, ask me how deep the coverage has to go and
> write it in `coverage_depth` -- `demo`, `production` or `enterprise`; the project declares it,
> there is no default, and if it is not declared do not assume one. Say in that same question that
> what gets built asks for professional knowledge and that the difference between a demonstration
> and a professional product is exactly which cases are left out. Then research the matter in
> depth and bring, with the eight demands of UX-31 (`docs/ANEXO_HEURISTICAS.md`): the general
> case, the most complex case, the minor casuistics that enrich the solution, and the edge cases
> that come out of the most complex use the functional frame makes predictable, enumerated in all
> their variants; one framework that resolves all of them and not a patch per case; for each case,
> where you researched it, your alternatives and what it costs; and the question of whether there
> is a case I would add that you did not see. You rate the effort; I choose what stays in and what
> stays out, and what stays out gets written down as left out.

> [zh]
> 把这些记进 `docs/PERFORMANCE.md`：预期量级、十倍量级、断裂点连同是什么断了，以及监控
> （第 21 级台阶）将要用的告警阈值，定在断裂点之下留一点余量、并在预期量级之上。为每个落
> 在 [预期量级的十倍 / 我决定的量级] 之下的瓶颈开一个待办项，以测出来的数字作为验收标
> 准。把负载测试做成 `docs/GATES.md` 里的一道闸门：在每次会改变架构、持久化或某条关键流
> 程的部署之前重跑，而且它的结果带日期和版本归档。给我看归档的第一次运行。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：从断裂点推导出来的告警阈值，那是和第 21 级台阶的挂钩；瓶颈作为以数字为准则的待办
项（这样它们是带着证据关闭的，而不是"现在跑得好多了"）；以及作为归档闸门的负载测试，好让六个月
之后还能比较。

## 3. 预期结果

- 仓库里的负载脚本，带测试。
- `docs/PERFORMANCE_[日期].md`，带三次运行、数字、断裂点和诊断；`docs/PERFORMANCE.md`，带阈值
  和闸门。
- 每个瓶颈一个待办项，在所决定的量级之下。
- 负载测试作为那些需要它的部署之前的闸门。
- 在 `docs/PERFORMANCE.md` 里：声明的 `thresholds_total`、
  `thresholds_met`，以及每个阈值的 `threshold_condition`。
  达不到自己阈值的数字是**红**的，不是「已测量」（CQ-22.1）；而没有条件
  的阈值报告为未声明（CQ-22.2）。

## 4. 完整性检验

- 最常用的那个界面，在预期量级下，比所有者的容忍度快吗？如果不是，有没有一个带着那个数字开着的
  待办项？
- 断裂点说了是什么坏了、在什么负载下，还是说了"系统变慢了"？
- `docs/PERFORMANCE.md` 的阈值在断裂点之下、预期量级之上吗？
- 你自己用它给你的命令在预期量级上跑一遍脚本：数字相像吗？
- 测试环境在资源上和生产不一样吗，而且记下了怎么不一样？

## 5. 警报信号

- "乘以十也毫无压力扛得住"，却没有断裂点。如果它没找到在哪里断，就是负载加得不够。
- 在一个由界面承载负载的系统里，负载脚本打的是 API 而不经过界面。它测的是别的东西。
- 结果来自代理那台机器上的一次运行，不是来自测试环境。
- 在测试过程中"顺手"修了瓶颈。现在你不知道哪个数字对应哪个版本。
