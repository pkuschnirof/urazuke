# 步骤 0 — 这个项目能这样做吗？（台阶契约）

**阶段：** 启动。
**时机：** 只做一次，在打开仓库之前，先于其他一切。
**形式：** 对话：代理评估并提问；你决定。
**规模：** 所有项目必需，再小也是。
**状态：** 排他性准则 X1 和 X2 已经定稿；加权准则（D1 到 D10）我还在校准，标为假设。

## 用途

别进入一个方法无法运作的项目。如果代理没法自己端到端地验证自己，或者没有一个能做决定的领域
所有者，方法就退化为"用 AI 编程"，而你最终会去读代码。这级台阶是入口：只跨一次，如果跨不
过去，早知道比晚知道好。

还有一个底层的想法，我希望你心里清楚：**方法不是对任何项目都适用，而这不是缺陷**。一个承诺
对一切都适用的方法什么也没说。这级台阶做的是把边界写下来，让进或不进成为一个决定而不是一个
希望。两条排他性准则来自我拒绝过的项目，而不是我接受过的
[Ref. 46](../REFERENCIAS.md#ref-46)。

## 1. 所需上下文

下面这份是通用清单。你在每条提示词之前必须已经做好的具体文件，连同它们的内容和最低状态，在第
2 节里，在每条提示词前面的"发送提示词之前"方框里。

以通用方式命名；代理评估是否足够，并索要缺的。

- 请求调研：客户想要什么，为谁，今天没有这个系统时发生什么。
- 技术调研：有或提议什么技术，是否存在旧系统，那个系统有没有仓库、如何管理。
- 可测试性调研：界面能否由程序执行，界面的每个元素是否都能通过其各种方法（点击、输入、读
  取状态）访问，使得一个测试能走完界面并在后端验证效果。
- 领域所有者是谁，有多少时间做决定。
- 一个错误有什么后果（钱、健康、运营、没有）。
- 环境与访问：会不会有测试环境，代理能否访问，是否有可只读查询的生产环境。

## 2. 提示词

提示词用英文，那是模型遵循指令最精确、消耗 token 最少的语言。每条都附翻译（在 HTML 里有一
个按钮），下面是我在要求什么、为什么每个条款都在那里的解释。贴给模型的是英文。

**初始：**

**发送提示词之前**，下面这些必须已经存在，而且是你（或业务方和你一起）来做，不是代理：

- `docs/INITIAL_SURVEY.md`：初始调研。由你亲手写，在和客户谈过之后（它是第 0 阶段需求摄入的
  成果）。半页到一页，用散文，不要用表格，包含六件事：(1) 请求：客户想要什么，用他自己的话，
  给谁用，今天没有这个系统时发生什么（那个本子、那张表格、那个手工在做这件事的人）；(2) 技术：
  有什么或提议什么，是否存在旧系统，那个系统有没有仓库、如何管理（分支、谁上传、有没有测试）；
  (3) 可测试性：界面能否由程序执行，界面的每个元素是否都有办法被找到、点击、输入和读取；如果
  你不知道，就说不知道；(4) 领域所有者：是谁，写上名字和角色，以及他每周有多少时间做决定；
  (5) 一个错误的后果：钱、健康、运营，还是没有；(6) 环境：会不会有测试环境，代理能否访问，是
  否有可只读查询的生产环境。你不知道的，就写成"我不知道"：不要为了让代理不提问而自己把它补上，
  因为这级台阶的妙处恰恰在于看它问什么。
- `docs/ELIGIBILITY_CRITERIA.md`：准则表。从主文档里抄过来（第 0 级台阶的那张表：两条排他性
  准则 X1 和 X2，以及加权的 D1 到 D10），留一列空着放答案，一列放来源，一列放绿色还是红色。
  不要你自己填：填表的是代理。
- 项目文件夹，已经创建，代理在里面打开，`docs/` 下除了这两个文件之外还什么都没有。
- 最低可接受状态：两个文件都存在，调研碰到了那六件事（哪怕好几条写着"我不知道"），而且代理站
  在那个文件夹里。

> We are going to assess whether this project can be run with the Urazuke method. Read the
> initial survey in `docs/INITIAL_SURVEY.md` and the criteria sheet in
> `docs/ELIGIBILITY_CRITERIA.md`. First, evaluate whether the survey is sufficient to answer
> every criterion. If any criterion cannot be answered from the survey, ask me for the missing
> information before going on; do not assume. Then fill in the sheet criterion by criterion:
> the answer, where it comes from, and for each exclusionary criterion whether it is green or
> red. Do not decide: present me the completed sheet with your reading and your doubts, and I
> will decide.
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
> 我们要评估这个项目能否用 Urazuke 方法来做。读 `docs/INITIAL_SURVEY.md` 中的初始调研和
> `docs/ELIGIBILITY_CRITERIA.md` 中的准则表。首先，评估调研是否足以回答每一条准则。如果
> 有任何准则无法从调研中回答，在继续之前向我索要缺少的信息；不要假设。然后逐条填写准则
> 表：答案、它从哪里来，以及每条排他性准则是绿色还是红色。不要做决定：把填好的表连同你
> 的解读和你的疑问呈给我，由我来决定。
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

我在要求什么：读两份输入（调研和准则表）；**在回答之前先评估调研是否足够**，不够就提问而
不是假设（这是方法所有提示词的核心条款）；填表时注明每个答案的来源，以便事后追溯；把排他
性准则标为绿或红；并且**不做决定**，因为适格性由我决定。最后一行要求它用我的语言回答，因
为提示词是英文的，但对话不必是。

**收尾：**

**发送提示词之前**，你手边必须有这些：

- 你的决定，一行话，在读完代理呈上的完整准则表之后做出：可行、不可行，或有条件可行。如果有条
  件，在贴提示词之前就把它们写下来，每一条都可验证（"在第 3 级台阶之前拿到生产环境的读访问权"
  可以；"客户要配合"不行），而且不超过三条。
- 你给代理那些问题的回答，是在同一个聊天会话里给的：提示词要求它把这些写进最终的表里，如果换
  了会话，它就没有这些。
- 最低可接受状态：表里每条准则都有答案和来源摆在眼前，而且你已经决定了。如果你还在犹豫，就别
  发收尾：继续问下去。

> Decision: [go / no-go / go under these conditions: …]. Write the final sheet to
> `docs/ELIGIBILITY.md` with the date, who decided, the answer to every criterion with its
> source, and the conditions if any. Include the questions you asked and my answers.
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
> 决定：[可行 / 不可行 / 有条件可行：…]。把最终的表写到 `docs/ELIGIBILITY.md`，附日期、
> 谁决定的、每条准则的答案及其来源，以及条件（如有）。把你问过的问题和我的回答包含进去。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：把决定写下来，附日期和所有者（第 6 级台阶），附条件（如有），并留下问答的痕
迹，那是它没有假设任何东西的证据。

## 3. 预期结果

一个 `docs/ELIGIBILITY.md` 文件（或你项目用的名字），一页，包含：

- 日期和谁决定的。
- 两条排他性准则，各附答案和来源：
  - X1：有可访问、以标准方式管理的仓库（或项目是新的）。
  - X2：界面可由程序执行，每个元素都能通过其各种方法访问，并能验证对后端的效果。
- 加权准则，每条附答案、来源和权重（权重校准后）。
- 决定：可行、不可行，或有条件可行，并把条件写下来。
- 代理问过的问题和回答，留下痕迹。

## 4. 完整性检验（你来做，不读代码）

- 两条排他性准则是否有明确的答案和来源？如果有一条是红色，决定是"不可行"，还是有一个能
  解决它的条件？
- 有没有哪条准则的答案是"我想是的"或"大概"？如果有，台阶没登上：代理本该提问。
- 决定是否写明了日期和名字？
- 条件（如有）是否可验证？（"在第 3 级台阶之前拿到生产环境的读访问权"可以；"客户要配
  合"不行。）

## 5. 警报信号

- 代理一个问题都没问就把整张表填完了。要么调研是完美的（从来不是），要么它假设了。
- 决定是"有条件可行"，而条件超过三个。那很可能是一个不想说出口的"不可行"。
- 准则 X2 的回答是"可以，稍微做点工作"。如果界面今天不能由程序操作，那"一点工作"就是整个
  项目。
