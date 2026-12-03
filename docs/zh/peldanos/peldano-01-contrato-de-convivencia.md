# 步骤 1 — 协作契约（台阶契约）

**阶段：** 启动。
**时机：** 只做一次，紧接着适格性之后；当一次教训要求时再修订。
**形式：** 一次发送，加上你的一轮调整。
**规模：** 所有项目必需。这是所有台阶里最便宜的一级，也是避免最多挫败的一级。

## 用途

在第一行代码之前，把你和代理将如何工作写下来。看起来像走形式，其实不是：它避免代理通过扩大
范围来"帮忙"、把债务留到以后、或者把它以为做了的事报告为已完成。在我的工具里这个文件叫
`SQ.md`（质量标准）；名字不重要，内容重要。

这样想：代理是一个新同事，每天早上到来时不记得昨天。契约是你第一天对它说的话，也是它每天要
重读的话。如果你不写下来，你每次都得再说一遍，而且每次说得都不一样。我第一次写它，是在每次
会话重复同样的话两周之后 [Ref. 1](../REFERENCIAS.md#ref-1)，而我写进去的没有一条在系统工程里
是新的；新的是必须把它写给一个没有记忆的人。

## 1. 所需上下文

下面这份是通用清单。你在每条提示词之前必须已经做好的具体文件，连同它们的内容和最低状态，在第
2 节里，在每条提示词前面的"发送提示词之前"方框里。

- 项目方面的：没有；这是第一个文件。
- 你的：你的工作偏好（语言、希望它怎么问你、什么算浪费你的时间、给代理多大的自主权）。

## 2. 提示词

**初始：**

**发送提示词之前**，下面这些必须已经存在，而且是你（或业务方和你一起）来做，不是代理：

- 项目的东西一样都不需要：这是要写的第一个文件。如果你已经做过第 0 级台阶，
  `docs/ELIGIBILITY.md` 就存在，让代理看到它也挺好，但不是必需的。
- 你的工作偏好，在开始之前想好，并记在一张你手边的短清单上（写在一张纸上，或者，如果你想让它
  留在仓库里，写进 `docs/MY_PREFERENCES.md`）：你希望对话用哪种语言；你希望它问你多少（少问，
  但带上推荐；还是多问）；什么在你看来是浪费你的时间；你给它多大的自主权（它能自己提交吗？能
  自己部署到测试环境吗？生产环境永远不行吗？）；什么是你不能容忍的。代理会就这些问你；这张清
  单是为了让你一行话就能回答，而不是临场发挥。
- 项目文件夹已创建，代理在里面打开。
- 最低可接受状态：那五个问题你每一个都答得上来。出来的契约会和你的回答一样好。

> Before we write any code, we are going to set the working agreement between you and me. Write
> `docs/WORKING_AGREEMENT.md` with at least these rules, each with one line explaining what it
> prevents: (1) My time is sacred: do not ask me what you can resolve on your own, and when you do
> ask, ask in prose, with your recommendation. (2) Zero technical debt: whatever breaks is fixed
> at the root, with its regression test, in the same session. (3) Exact scope: no more and no less
> than what was asked; if you see something else, log it as a pending item, do not do it. (4)
> Documentation is updated in the same commit as the change. (5) Never report as done something
> you have not verified, and separate what you verified from what you believe in three boxes and
> not two: verified by a machine; verified without a gate, which is a human measurement anyone
> can repeat and that no guard watches; and believed. Whatever sits in the middle box names the
> gate that would turn it green and says who measured it and when; without those two it is a
> belief with a better name. (6) Speak my
> language. (7) Every figure you hand me that a decision rests on comes with its receipt: what it
> counted, how many it expected to count, what it depended on, and what it reports when you could
> not look; if it reads the same when you could not look, it is not a figure. (8) A command you
> present as read-only runs without permission to write, and a check that exercises a destructive
> operation runs where its statement cannot land: that nothing changed is measured, not promised.
> (9) After writing a file, read it back from disk and report what you read and not what you wrote:
> that it exists, that it has the size you expected, that it starts and ends where it should, and
> that it has no bytes nobody put there. It is the mechanism of rule (5) and not a rule beside it:
> the layer that writes is not the disk, and its answer is not a reading. (10) The name of a file
> that the method or a gate asks you for is protocol and does not get translated: it travels in the
> language the data declares, and what gets translated is what is inside it. If I ask you for the
> documentation in my language, that is about the content: a file renamed into my language leaves the
> step red with the work done and nobody able to see why.
> Add any rules you think this project needs, marked as proposals, and bring each one with the
> measured failure that made it necessary: a rule without its failure does not come in. There is
> no rule budget -- what needs a written reason is a rule with nothing behind it, not the ninth
> one -- and the total in force is counted by a gate and never by a line written by hand. If you
> need to know something
> about how I work in order to write this, ask me.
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
> 在写任何代码之前，我们要确定你我之间的协作契约。写 `docs/WORKING_AGREEMENT.md`，至少包含
> 这些规则，每条附一行说明它避免什么：(1) 我的时间是神圣的：别问我你自己能解决的事，要问
> 的时候，用散文问，附你的建议。(2) 零技术债务：坏了的东西从根上修，附回归测试，在同一次
> 会话中。(3) 范围精确：不多不少，只做要求的；如果你看到别的，记为待办项，不要做。(4) 文
> 档在变更的同一次提交中更新。(5) 绝不把你没验证的事报告为已完成；并且把你验证过的和你相
> 信的分到三个格子里而不是两个：由机器验证的；无守卫验证的——也就是任何人都能重复、而没有任何闸门看守的人工测量；以及相信的。落在中间那个格子里的东西，要点出能让它变绿的那道闸门，并说出是谁测的、什么时候测的；没有这两样，它就是一个名字更好听的信念。(6) 说我的语言。(7) 你交给我的数字里，凡是有决定依赖于它的，都带着它的凭据：数了什么、
> 预期要数多少、依赖了什么，以及你看不到的时候报告什么；如果在你看不到的时候读起来一样，
> 它就不是数字。(8) 你自称只读
> 的命令要在没有写权限的情况下运行，而去执行破坏性操作的检查要跑在它的语句落不下来的地方：什么
> 都没变这件事是量出来的，不是承诺出来的。(9) 写完一个文件之后，从磁盘把它读回来，报告你读到的
> 而不是你写下的：它存在，大小和你预期的一样，开头和结尾在该在的地方，没有谁都没放进去的字节。
> 这是规则(5)的机制，而不是它旁边的另一条规则：写入的那一层不是磁盘，它的回答不是一次读取。
> (10) 方法或闸门向你要的文件的名字是协议，不翻译：名字按数据声明的语言出行，被翻译的是里面的
> 内容。如果我用我的语言要文档，那说的是内容：一个改成我的语言的文件名，会让这级台阶在活已经
> 干完的情况下还是红的，而且谁也看不出为什么。
> 加上你认为这个项目需要的规则，标为提案，并且每一条都带着使它成为必要的那个被测量过的故障：没有自己故障的规则不进来。没有规则预算——需要写下理由的是背后什么都没有的规则，而不是第九条——而且生效的总数由闸门来数，绝不由一行手写的字来数。如果为了写这个你需要
> 了解我怎么工作，问我。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：十条最低规则，每条附它避免的故障（这正是让它们成为规则而不是建议的东西）；它
提出项目自己的规则但标为提案，由你接受或拒绝；以及问它需要了解的关于你的事。一份一个问题都
没问就写出来的契约是可疑的：代理不认识它将要共事的人。

**收尾：**

**发送提示词之前**，你手边必须有这些：

- 代理写的 `docs/WORKING_AGREEMENT.md` 草稿，由你从头到尾读过一遍。对他提议的每一条规则，你
  的裁决：接受还是拒绝，如果拒绝，一行话的理由。这些要填进提示词的 [X, Y] 和 [Z] 两个空里，
  而填空的人是你。
- 他问你"你怎么工作"的那些问题的回答，已经在聊天里给过了。
- 最低可接受状态：没有一条提议的规则留着没有裁决。一条你既没接受也没拒绝的规则，会像你接受了
  一样留在契约里。

> I accept rules 1 to 10 and your proposals [X, Y]; I reject [Z] because [reason]. Every proposal
> that stays comes with the measured failure that made it necessary, in its own line: a rule
> without its failure does not stay, whatever the count, and the total in force is counted by a
> gate and not by a line written by hand. Finalize the
> agreement with today's date and a version number. Then add to the project file the
> instruction to read this agreement at the start of every session.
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
> 我接受规则 1 到 10 和你的提案 [X, Y]；我拒绝 [Z]，因为 [原因]。留下来的每一条提案，都带着使它成为必要的那个被测量过的故障，写在它那一行里：没有自己故障的规则留不下来，不管总数是多少；而生效的总数由闸门来数，不由一行手写的字来数。用今天的日期和一个版本号
> 定稿契约。然后在项目文件中加上每次会话开始时读这份契约的指令。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：用日期和版本定稿契约，并把它挂到项目文件上，让每次会话都读它。没有那个挂钩，
契约存在但不起作用。

## 3. 预期结果

一个 `docs/WORKING_AGREEMENT.md` 文件（或 `SQ.md`，或 `CONTRATO.md`），包含：

- 日期和版本。
- 每条规则编号，一到两句话，附它避免的故障。
- 项目自己的规则，标为项目规则。
- 页脚一行，说明代理可以提议修改但不能独自编辑契约。

以及项目文件（`PROJECT.md` 或 `CLAUDE.md`）里一行，命令每次会话开始时读它。

## 4. 完整性检验

- 十条最低规则是否都在，每条附它避免的故障？规则(7)和(8)是附录H 里凭据那两条规则（CQ-19 和
  CQ-20）的**行为版**，不是它们表述的副本：附录要求的是系统的器具出凭据，而这份契约要求的是
  代理在对话里交给你的、有决定依赖于它的那些数字出凭据。而(9)不是多出来的一条规则：它是(5)的
  **机制**，因为在「我写了」和「它写在那里」之间，有一块谁都没读过的磁盘。而(10)是唯一一条
  不讲行为而讲**地址**的：文件的名字就是另一个部件去找它用的地址，所以用你的语言要文档，是在要
  内容，从来不是在要名字。
- (5) 有它那三个格子吗？落在中间那个格子里的东西，有没有点出能让它变绿的那道闸门，有没有说出是谁测的、什么时候测的？没有这两样，"无守卫验证的"就是一个名字更好听的信念，而那个格子会变成一道逃生门。某个具体的论断是否落在正确的格子里，由你来判断：这是任何检查都看不见的。
- 生效规则的总数，是由一道闸门说出来的，还是由一行手写的字？要问计数器，不要问那个数字：方法测量过的唯一一份真实契约，自己说着一个数字，手上却是另一个数，直到一道闸门把它们数清。
- 有没有哪条规则写成了愿望（"尽量……"、"尽可能……"）？有的话，它没用：规则要么遵守要么
  不遵守。
- 项目文件是否命令每次会话都读它？
- 代理是否至少问了你一个关于你怎么工作的问题？如果它什么都没问就全写好了，可疑：它不认
  识你。

## 5. 警报信号

- 契约里有一条规则，没有使它成为必要的那个被测量过的故障。**那** 才是信号，而不是数量：让一份契约变得无法被遵守的，不是它有多少条规则，而是其中有一条谁也无法为之辩护。把一个数字当作上限，会让那个最认真应用了方法的项目——因为做了方法要求它做的事——处于违规之中，而继承系统的那条路会在第一天就以红色出生。总数由闸门来数。
- 有一条规则说"代理可以在认为必要时修改本契约"。不行。
- 两周后，代理做了契约禁止的事，没人注意到。契约没被读：检查项目文件里的挂钩。
