# 步骤 11 — 生产者与消费者之间的对称性，以及反模式记录（台阶契约）

**阶段：** 循环。
**时机：** 每个触及系统两部分之间契约的待办项。契约地图在开启第二个功能块时构建，那时已经
有了界面和服务器。反模式记录在每次有东西第二次坏掉时增长。
**形式：** 循环内自动；加上一个随每次教训增长的文件。
**规模：** 对称性始终必需；生产者/消费者地图在单模块项目里可选，一旦有了分开的界面和服务
器就必需。

## 用途

当你改动一端（服务器、机器人、数据库模式）时，让另一端（界面、计数器、消费者）在同一次提交
中改动。否则它们迟早会分叉，用户在一边看到一个数字，在另一边看到另一个
[Ref. 26](../REFERENCIAS.md#ref-26)。而你已经付过一次代价的错误，记下来，别付两次
[Ref. 2](../REFERENCIAS.md#ref-2)。

背后的一般原则，是我在互助会强制推行的，对所有系统都适用
[Ref. 27](../REFERENCIAS.md#ref-27)：**每张列表只有一个所有者**。一张表的列、一个订单的可能
状态、某物等待的原因：由系统的一个部分（生产者）定义，其他所有部分都从那里读。一旦同一张列
表有两份副本，就有一份过时了；只差知道是哪份。第 2 级台阶的语义树是这些列表第一次被声明的
地方：一个实体的状态就在那里，代码必须从单一来源读取它们。

## 1. 所需上下文

下面这份是通用清单。你在每条提示词之前必须已经做好的具体文件，连同它们的内容和最低状态，在第
2 节里，在每条提示词前面的"发送提示词之前"方框里。

- 一张系统哪些部分消费什么的地图：哪些界面读哪些服务，哪些流程写哪些表。如果不存在，第一
  条提示词构建它。
- 反模式记录 `docs/GOTCHAS.md`，哪怕是空的。

## 2. 提示词

**构建地图（一次）：**

**发送提示词之前**，下面这些必须已经存在，而且是你（或业务方和你一起）来做，不是代理：

- 系统至少已经构建了一个功能块：各部分之间没有契约，就没有地图可做。
- `docs/SEMANTIC_TREE.md` 保持最新：那些清单（状态、类型、原因）是在那里声明的，而地图必须和
  树一致。
- 一份由你写的清单，列出住在仓库之外、但生产或消费系统某样东西的那些部分（一个机器人、一张读
  数据库的表格、另一个团队的流程），好让代理把它们放进地图，哪怕它看不见。如果一个都没有，也
  说出来。
- 最低可接受状态：代理能读整个仓库，而且你告诉了它外面有什么。

> Build `docs/PRODUCER_CONSUMER_MAP.md`: for every contract in the system (a service, a table,
> a file format, a list of values), who produces it and who consumes it. If there are parts of
> the system you cannot access or do not understand, tell me instead of leaving them out of the
> map.
>
> And the map carries one more family, which is the ports you doubled for testing:
> `ports_with_a_test_double`, with `ports_total`, how many ports of the system have a double, and
> `ports_with_a_crossing_run`, how many of those have at least one run that crosses them to the real
> other side; and then, per port, its adapter, its double, and `crossing_run`: the exact command,
> and what it reached on the other side, which is `browser`, `operating_system`, `database`,
> `network` or `none`. The other side is whatever the port is doubling, and another double is never
> the other side (Annex H, CQ-21.1). `none` is a declared hole and it is worth more than silence: a
> port whose double no run crosses is where four dead controls fit underneath a green suite. Do not
> write a crossing run you did not run, and count a port with no crossing run inside `ports_total`
> instead of leaving it out so the figure reads better.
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
> 构建 `docs/PRODUCER_CONSUMER_MAP.md`：对系统中的每个契约（一个服务、一张表、一种文件格
> 式、一张取值列表），谁生产它、谁消费它。如果系统有你无法访问或不理解的部分，告诉我，而
> 不是把它们排除在地图之外。
>
> 而这张地图还多带一个族，就是你为了测试而加了替身的那些端口：
> `ports_with_a_test_double`，带上 `ports_total`，系统里有多少个端口带替身，以及
> `ports_with_a_crossing_run`，其中有多少个至少有一趟穿过它们、直到真正另一侧的运行；然后，逐个
> 端口写下它的适配器、它的替身，以及 `crossing_run`：那条确切的命令，还有它在另一侧到达了什么，
> 也就是 `browser`、`operating_system`、`database`、`network` 或者 `none`。另一侧就是这个端口正在
> 替代的那个东西，而另一个替身永远不是另一侧（附录 H，CQ-21.1）。`none` 是一个声明出来的洞，而它
> 比沉默更有价值：一个替身没有任何运行穿过的端口，正是四个死掉的控件能藏在一整套绿色测试下面的那
> 个地方。不要写你没有真的跑过的穿过运行；而一个没有穿过运行的端口，要数在 `ports_total` 里面，而
> 不是把它放到外面让数字好看一些。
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

我在要求什么：带两端的契约清单，以及适配这级台阶的完整性条款：看不到的要声明，不省略。一张
藏着洞的地图比没有地图更糟。

而 D-087 加进来的是：带测试替身的端口这个族。一个带替身的端口，是生产者/消费者对称性最纯粹的形
态——适配器生产视图所消费的那些事件——同时也是方法把风险集中起来的地方，因为它为了让视图可验证而
推着人去加替身，之后却没有要求任何一趟运行去看那一点。那一列“穿过它的运行”，就是把洞变成一个**声
明出来的**洞：程序能看的是那一列在不在、有没有指明另一侧是什么；而这件事是否为真，由一个读那条命令
的人来决定，这一点写在附录 H 里，而不是在这里被模拟掉。

**例行（放进协作契约）：**

**发送提示词之前**，你手边必须有这些：

- `docs/PRODUCER_CONSUMER_MAP.md`，已构建并由你审阅过：挑一个契约，验证两边就是你知道的那两
  边。
- `docs/WORKING_AGREEMENT.md`，这条例行要加进去的地方。
- 最低可接受状态：地图存在，而且至少有第一个功能块的那些契约。

> Before closing any change that touches a contract, look up every consumer in the map and
> update them in the same commit. Always prefer that the producer defines the list (columns,
> causes, states) and the consumer reads it, rather than each keeping its own copy. If the map
> does not have that relationship, add it.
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
> 在关闭任何触及契约的变更之前，在地图中查出每个消费者，并在同一次提交中更新它们。永远优
> 先让生产者定义列表（列、原因、状态）、消费者读取它，而不是各自保留一份副本。如果地图里
> 没有那个关系，加上。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：对称性作为反射（关闭之前找另一端），单一所有者的列表规则，以及地图随着使用自
行维护。

**当有东西第二次坏掉时：**

**发送提示词之前**，你手边必须有这些：

- 这是第二次的证据：第一次的那个待办项或那次提交，由你找出来（在 `docs/PENDING.md` 已关闭的
  待办项里找），好和提示词一起贴给它。没有这个引用，代理会登记一条泛泛的反模式，什么也检测不
  到。
- `docs/GOTCHAS.md`，已创建，哪怕是空的，表头里写好格式：味道、根因、修法、下次怎么提前发现。
- 最低可接受状态：你能说出第一次是什么时候，附日期或待办项编号。

> This has happened to us before. Record it in `docs/GOTCHAS.md` with: how it smells (the early
> sign), the root cause, the fix, and how to detect it next time before it hurts. And add, if
> possible, a test or an automatic check that detects it.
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
> 这事我们以前遇到过。把它记到 `docs/GOTCHAS.md`，包含：它的气味（早期信号）、根因、修复，
> 以及下次如何在它造成伤害之前检测到它。并且，如果可能，加一个能检测到它的测试或自动检查。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：一个反模式的固定格式（气味、根因、修复、提前检测），而且最重要的，自动检查：
一个记下来却没有自动化的反模式，会在换人或换会话时重演。

## 3. 预期结果

- `docs/PRODUCER_CONSUMER_MAP.md`：契约清单，附生产者和消费者。
- 在每次触及契约的提交里：消费者已更新，在提交信息中点名。
- `docs/GOTCHAS.md`：每个反模式一条，带四个部分（气味、根因、修复、如何提前检测），以及第
  一次发生的日期。
- 地图里带测试替身的端口这一族：`ports_total`、`ports_with_a_crossing_run`，以及逐个端口的适配
  器、替身，还有穿过它的那趟运行和它在另一侧到达了什么。
## 4. 完整性检验

- 从地图里挑一个契约，让代理给你看每个消费者在哪里读它。如果有哪个有自己的列表副本，那是
  债务。
- 有没有一个数字显示在两个不同的界面上？比较：一样吗？
- GOTCHAS 的每条都有四个部分吗？
- 已经在 GOTCHAS 里的错误重演了吗？是的话，缺自动检查。
- 挑一个带替身的端口，读它的那趟运行：那条命令是穿到了浏览器、操作系统、数据库或者网络，还是停在
  了另一个替身上？`crossing_run` 写 `none` 是诚实的；写另一个替身的名字，那是一个撒谎的绿。
## 5. 警报信号

- 同一个值在不止一个文件里手写出现（服务器和界面上都有"PENDIENTE"、"APROBADA"）。两份副
  本；总有一份会分叉。
- 一次对服务器的改动在服务器测试绿色后就关闭了，没人动界面。
- GOTCHAS 有条目缺"如何提前检测"这部分。那是轶事，不是反模式。
- 地图里没有端口这一族，而项目里有测试替身。端口正是方法把风险集中起来的地方：它不在地图里，就没
  有人会去看它。
