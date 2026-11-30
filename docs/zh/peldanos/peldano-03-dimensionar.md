# 步骤 3 — 在设计架构之前先做容量估算（台阶契约）

**阶段：** 启动。
**时机：** 一次，定义之后、搭骨架之前；业务规模变化时重做。
**形式：** 对话：代理计算并呈现选项；你选择。
**规模：** 始终必需，但按比例：在小项目里，容量估算可以是半页和一个决定（"SQLite 能撑好几
年"）。它不能做的是不做，因为"会长多大？"这个问题花五分钟，而错误的答案花几周。

## 用途

用数字而不是凭喜好来做结构性决定——用哪个数据库引擎、接口是同步还是异步、多大并发。这是跳
过代价最大的一级台阶，我说这话有切身体会：在我的一个系统里，我用 JSON 文件起步，等到测量时
发现它每年会产生 340 万行；之后改接口花了整整一个重构阶段
[Ref. 15](../REFERENCIAS.md#ref-15)。

有一个关键点值得你记住：**有些数据只有业务才有**（多少实体、每个实体多少事件、峰值时多少操
作员、要保留多久），模型推断不出来。它能推断的是派生出来的东西。所以提示词要求它评估原始数
据是否完整，并索要缺的，而不是一脸笃定地估计它们。知道自己缺什么才能计算的是模型，不是一
张表单。

还有第二个想法希望你带走：**非对称决策**。有些决定，做了但结果没必要，代价很小；没做但结果
有必要，代价巨大。从第一行起就让持久化接口异步是典型例子：如果引擎最后是同步的，多了一个
`await`；如果最后是异步的而你没预见，就得全部重写。这类决定只要便宜就一律做，哪怕今天不需
要。

还有一半，是这个台阶的名字从第一天就宣告了的：**设计**。容量估算不是目的；它是让你能对着数字
去选系统的粗形状——一个程序还是好几个互相对话的程序，一个库还是好几个，各部分之间放不放一个缓
冲。所以这个台阶有第三个提示词，接在第二个刚写完的那份记录后面：同样的数字，用在日后最难改的
那个决定上。

## 1. 所需上下文

下面这份是通用清单。你在每条提示词之前必须已经做好的具体文件，连同它们的内容和最低状态，在第
2 节里，在每条提示词前面的"发送提示词之前"方框里。

- 业务的**容量数据调研**，以通用方式这么称呼：主要实体及其增长、每个实体的事件数、同时操作
  的人数和峰值时段、数据保留时间、特殊负荷（活动、结账）、预期增长。调研天然是不完整的；
  代理评估并索要。
- 如果有旧系统：对其数据库的读访问权，用来取真实数字而不是估计值。
- `PROJECT.md` 和语义树（第 2 级台阶）：树里的实体就是要估算容量的实体。

- **迫使系统形状成形的那些量**，按通用说法命名：用户，相关数据，客户和存下的数据，每天每个客
  户每个用户的交易，跟其他系统的接口和每个接口的交换，用到人工智能的功能和每天的调用，以及这
  些行都没有点到的、系统自己特有的一切。它们是业务的数据：代理去索要，不去估。

## 2. 提示词

**初始：**

**发送提示词之前**，下面这些必须已经存在，而且是你（或业务方和你一起）来做，不是代理：

- `docs/VOLUME_SURVEY.md`：容量调研，和领域所有者一起写（如果项目是你自己的，就和你自己一起
  写）。对语义树里的每个主要实体：今天有多少，每月新增多少，每个实体产生多少事件（一个预约产
  生三条消息；一次授权产生多少次查询）；高峰时有多少人在操作，高峰是几点；数据保存多久；有哪
  些例外负载（促销、月结、长假之后的第一个周一）；预期的增长是多少，系统有没有可能卖给别人。
  而最重要的是：每个数字，它从哪里来（"主管说的"、"在九月的本子上数出来的"、"假设"）。假设要
  标成假设；不要把它打扮成数据。
- `PROJECT.md` 和 `docs/SEMANTIC_TREE.md`（第 2 级台阶），已定稿：要做容量估算的实体就是树里
  的那些。
- 如果有带数据库的旧系统：一个只读访问权，让代理取到真实数字而不是估算值，连接串保存在仓库之
  外，变量名记在调研里。
- 最低可接受状态：树里的每个实体都至少有一个带来源的数字，哪怕好几个写着"假设"。代理会来向你
  要那些假设；这个索要就是台阶在起作用。

> Before proposing any architecture we are going to size the system. Read `PROJECT.md` and the
> volume survey in `docs/VOLUME_SURVEY.md`. Distinguish primary data (facts only the business
> knows) from derived data (what can be computed from the primary data). Evaluate whether the
> primary data is complete enough to compute what follows; if any primary figure is missing, or
> is marked as an assumption, ask me for all the missing figures before going on. Never estimate
> a primary figure. If a previous system can be queried, use its real numbers and state where
> each came from. With the primary data complete, compute, showing the arithmetic: rows per year
> for the three largest tables, peak concurrency, data size at five years, and what breaks first
> if everything is multiplied by ten. Then present three options for persistence and concurrency,
> each with the cost of migrating to the others later. Do not choose: I choose. Do not write code.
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
> 在提出任何架构之前，我们要先估算系统的容量。读 `PROJECT.md` 和 `docs/VOLUME_SURVEY.md`
> 中的容量调研。区分原始数据（只有业务知道的事实）和派生数据（能从原始数据算出来的）。评
> 估原始数据是否完整到足以计算接下来的东西；如果缺任何原始数字，或者有被标为假设的，在继
> 续之前向我索要所有缺的数字。绝不估计原始数字。如果可以查询旧系统，用它的真实数字，并说
> 明每个数字从哪里来。原始数据齐全后，计算并展示算式：三张最大的表每年的行数、峰值并发、
> 五年后的数据大小，以及如果一切乘以十先坏的是什么。然后给出三个持久化与并发的选项，每个
> 附上以后迁移到其他选项的代价。不要选：我来选。不要写代码。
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

我在要求什么，逐条：区分原始数据和派生数据（这是避免发明的区分）；**索要缺的原始数据，绝不
估计它们**；旧系统存在时用它的真实数字，附来源；把派生数据连算式一起算出来，让你能重算；
"乘以十"的场景，那是揭示什么先坏的东西；三个选项附相互迁移的代价，因为决定不只是"选哪
个"，还有"选错了代价多大"；以及不选、不写代码，因为这级台阶是决策，不是构建。

**收尾：**

**发送提示词之前**，你手边必须有这些：

- 代理给出的三个方案，已读过，而且至少有一笔账由你亲手重算过（比如最大那张表一年多少行）：结
  果必须一样。
- 它向你索要的原生数据，真的去拿到了（在本子上数，去问所有者）并在聊天里给了它；没有哪个是你
  为了交差自己估出来的。
- 你的选择，写上方案的字母和一行话的理由，由你决定，如果有所有者，和他一起决定。
- 最低可接受状态：重算的账对得上，假设变成了带来源的数据，方案已经选定。如果账对不上，别收尾：
  去问。

> I choose option [B]. Record in `docs/SIZING.md`: the primary data with its source, the derived
> data with its arithmetic, the three options, the chosen one and why, and the decisions we are
> taking "just in case" even though they are not needed today (for example: the persistence
> interface is asynchronous from line one, even if the first engine is synchronous). Include the
> questions you asked and my answers.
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
> 我选选项 [B]。记录到 `docs/SIZING.md`：原始数据及其来源、派生数据及其算式、三个选项、选
> 中的那个和原因，以及我们"以防万一"做的、今天虽然不需要的决定（例如：持久化接口从第一行
> 起就是异步的，哪怕第一个引擎是同步的）。把你问过的问题和我的回答包含进去。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：完整的记录，附来源和算式；选中的和理由；以及写下来的非对称决策，因为留在隐含
状态它们就不会被遵守。

**架构：**

**发送提示词之前**，你手边必须有这些，而且这些量是你来写的，不是代理：

- 上一个提示词收尾的 `docs/SIZING.md`：带来源的原始数据、带算式的派生数据、选中的选项，以及那
  些非对称决策。系统的形状是对着那些数字选的；数字不在，就没有可对着选的东西。
- 系统的各个量，连同每一个的来源，补进容量调研（`docs/VOLUME_SURVEY.md`）：多少用户；多少相关
  数据；多少客户、存下多少数据；每天、每个客户、每个用户有多少笔交易；跟其他系统有多少个接
  口，每个接口每天有多少次交换；有多少功能会用到人工智能，每天有多少次调用；以及这些行都没有
  点到的、你的系统自己特有的一切。最后这一行不是填充：正是它挡住了"把系统的形状对着别人的清单
  来选"。
- 你不知道的量，就写"不知道"，不要写一个数字。代理会向你索要，而那次索要就是这个台阶在运转：
  在这里编出来的数字，最后要在系统的形状上偿还，而那是日后最贵的一项改动。
- 可接受的最低状态：容量估算已收尾，每个量都有值和来源，或者写着"不知道"，而你有时间来选，因为
  这个选择不外包。

> Now we are going to choose the shape of the system, against the numbers we have just measured
> and not by taste. Read `docs/SIZING.md`, `PROJECT.md` and the volume survey in
> `docs/VOLUME_SURVEY.md`. The magnitudes that force the shape are these, and they are facts of
> my business, never yours to estimate: how many users; how much relevant data; how many clients
> and how much stored data; how many transactions per day, per client and per user; how many
> interfaces with other systems and how many exchanges per interface per day; how many features
> will use artificial intelligence and how many calls to it per day; and whatever is particular
> to this system that none of those lines names. Evaluate whether those magnitudes are complete;
> if any one of them is missing, or is written as something I do not know, ask me for all the
> missing ones before going on, and never estimate one. With them complete, present the shape of
> the system along these axes, and for each axis give the option you recommend, the magnitude
> that forces it, and what it would cost to migrate to the other options later: one program or
> several that talk to each other; one persistence or a split one; which layers the system is
> divided into and whether each one can be deployed on its own; with or without a buffer between
> the parts that absorbs the peaks; and, when the magnitudes say the demand is high, what the
> system does so as not to saturate its own stack -- if it does nothing, say so in those words
> instead of leaving it out. Then, outside those axes, write what is particular to this system
> and no axis covers: that space is part of the answer and not an extra. Do not choose: I
> choose. Once I have chosen, record it in `docs/ARCHITECTURE.md`: the magnitudes with their
> source, the shape chosen axis by axis with the magnitude that forces it and the cost of
> migrating, what is particular to this system, what it does under high demand, and the
> questions you asked me with my answers. Do not write code.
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
> 现在我们来选择系统的形状，依据我们刚刚量出来的数字，而不是凭口味。请读 `docs/SIZING.md`、`PROJECT.md`，以及 `docs/VOLUME_SURVEY.md` 里的容量调研。迫使形状成形的量是这些，它们是我这门生意的事实，绝不该由你来估：多少用户；多少相关数据；多少客户、存下多少数据；每天、每个客户、每个用户有多少笔交易；跟其他系统有多少个接口，每个接口每天有多少次交换；有多少功能会用到人工智能，每天有多少次调用；以及这些行都没有点到的、这个系统自己特有的一切。请评估这些量是否齐全；如果缺了哪一个，或者写的是我也不知道，请在往下走之前把所有缺的都向我索要，并且一个都不要估。齐全之后，请按这些轴呈现系统的形状，并且在每条轴上给我你推荐的选项、迫使它的那个量，以及日后迁移到其他选项要付的代价：一个程序还是好几个互相对话的程序；一处持久化还是切开的持久化；系统分成哪些层，每一层能不能单独部署；各部分之间放不放一个吸收峰值的缓冲；以及，当这些量说需求很高时，系统做什么才不会把自己的技术栈压垮——如果它什么都不做，请就用这句话说出来，而不是把它漏掉。然后，在这些轴之外，写下这个系统自己特有、而没有任何一条轴覆盖的东西：那片空间是答案的一部分，不是附加。你不要选：由我来选。等我选定之后，请记录到 `docs/ARCHITECTURE.md`：带来源的各个量，逐轴选定的形状并附上迫使它的量和迁移的代价，这个系统特有的东西，需求高时它做什么，以及你问过我的问题和我的回答。不要写代码。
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

我在要求什么，逐条：系统的形状要**对着数字**来选，而不是对着习惯；这些量是我的，它要向我索
要而不是去估——这跟第一个提示词的要求是同一条，只是用在了最难反悔的那个决定上；固定的轴，因为
有些事情在任何系统里都要定，而把它们摆在明处定，比靠漏掉来定要好；每条轴都要点出**迫使它的那
个量**，这是把"选出来的架构"和"从模型习惯里继承来的架构"区分开的唯一东西；迁移的代价，因为问
题不只是"选哪个"，还有"选错了要付多少"；轴之外的开放空间，因为任何一份轴的清单都覆盖不了一个
系统自己特有的东西，而 UX-29 也要求在设计里留下这片空间；需求高时它做什么，**哪怕什么都不做也
要声明**，因为"什么都不做"是一个答案，沉默不是；以及它不要选、也不要写代码，因为这个台阶仍然
是决定的台阶，不是建造的台阶。

## 3. 预期结果

一个 `docs/SIZING.md` 文件，包含：

- 日期和谁决定的。
- 原始数据表：值、来源（业务告知 / 在旧系统中测得）、日期。没有一个来源是"假设"。
- 派生数据表：值、来自哪些原始数据、算式。
- "乘以十"的场景：什么先坏。
- 编号的三个选项，附相互迁移的代价。
- 选中的和原因，一到两句话。
- 列出的非对称决策。
- 代理问过的问题和回答。

以及一个 `docs/ARCHITECTURE.md` 文件，内含：

- 日期，和由谁来选。
- 各个量，带它们的值和来源。没有一个的来源是"假设"。
- 选定的形状，逐轴：选项、迫使它的量，以及迁移到其他选项的代价。
- 这个系统自己特有的东西，在各轴之外。
- 系统在需求高时做什么才不会把自己的技术栈压垮，或者那句说它什么都不做的话。
- 代理问过的问题和那些回答。

## 4. 完整性检验

- 有没有原始数据的来源是"假设"或没有来源？有的话，台阶没登上：代理本该索要。
- 每个派生数据是否展示了来自哪些原始数据、用什么算式？你能手算一遍并得到同样的结果吗？
- 是否有三个选项，并有一个附书面理由的选中项？
- 它是否说了容量乘以十会发生什么？
- 非对称决策是写下来了，还是留在隐含状态？
- 代理提问了吗？如果它一个问题没问就给出了数字，别信。

- `docs/ARCHITECTURE.md` 存在吗？有日期、有由谁来选吗？
- 每条轴都点出了迫使它的那个量吗？旁边没有数字的轴，是穿了格式外衣的口味。
- 迁移到其他选项的代价在吗？逐轴都有吗？
- 轴之外写了东西吗？如果没有任何特有的东西，那这个形状是对着别人的清单选的，不是对着你的系统
  选的。
- 它说了需求高时做什么吗？"什么都不做"算；什么都不说，不算。

## 5. 警报信号

- 三个选项的场景都导向同一个结论。代理早已选好，另外两个是凑数的。
- 某个派生数字的精度高于它来自的原始数据（从"大约 5.000 个家庭"得出"1.234.567 行"）。精
  度是假的。
- "乘以十"的场景说"没事"。总会有事；它没找到，是因为没去找。
- 选定的形状就是代理一向提的那一个，而数字在任何一行里都没出现。它先选了，再去找话来撑。
- 架构的那些量，代理什么都没问就齐齐整整、整数漂亮地出来了。要么是它估的，要么是它从容量调研
  里抄的，而且没看这些量在不在。
