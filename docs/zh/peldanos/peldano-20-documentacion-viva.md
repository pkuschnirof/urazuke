# 步骤 20 — 活的文档与一个人无需 AI 即可遵循的手册（台阶契约）

**阶段：** 上线生产。
**时机：** 用户手册随每个功能块在收尾时增长，加入新界面；由已关闭的待办项喂养，它们是所做之
事的文档。三份完整的手册在上线生产阶段、第 15 级之后生成，找一个不编程的人做的测试在第一
次部署到生产之前完成。同一次提交的例行贯穿整个运维。
**形式：** 例行；生成手册时加一次长发送。
**规模：** 按比例。小系统至少需要基础设施与恢复手册；用户手册可以是一页。不变的是：如果构建
它的人消失了，另一个人必须能接着做。

## 用途

让系统在没有代理、也没有你的情况下能用、能维护、能恢复。如果没有代理的那天没法部署，它就没
完成。在经典方法里文档昂贵且会老化；这里重新生成是免费的，所以规则变成"在同一次提交中"和
"可手工复现"。我按这个标准为互助会写的手册是范本 [Ref. 24](../REFERENCIAS.md#ref-24)；变
成几千行历史的项目文件是反例 [Ref. 41](../REFERENCIAS.md#ref-41)。

恢复手册的一条质量标准，不懂技术也能用来评判：**一个不编程的可信的人，在凌晨三点，系统宕
机、代理离线的情况下，必须能照着做**。如果某一步写着"咨询开发者"或"视情况而定"，那一步就
不完整。

而那次试跑**要写下三样东西**，因为如果什么都不留，闸门就是在什么都没度量的情况下被满足的
——那是拥有一道装饰性闸门最便宜的办法。三样是：端到端的**度量时间**（那个人什么时候开始，
系统什么时候重新工作），**他卡住的确切位置**（手册的哪一步，用他的话，不是用你的话），以
及**每一个他没看懂的词**。三样都带日期和试跑者的名字。而他没看懂的每个词都要**开一个待办
项**：要么手册里讲清楚，要么在整个系统里给那样东西改名。这份词的清单另外还是第2级用户术语
表最好的进料，而第23级的回顾会把它当作变更提议来用。

没有这些手册，用一个不需要解释的词来说：**主人不是主人，是租客**。他拥有系统、付了钱，而
不向建造它的人请求许可就进不去。

还有一个不该浪费的来源：已关闭的待办项。每一个都带有它的规格、决定、证据和日期。用户手册不
是在最后从零写起：它一块一块地从关闭的待办项组装起来，变更日志直接从它们生成。

## 1. 所需上下文

下面这份是通用清单。你在每条提示词之前必须已经做好的具体文件，连同它们的内容和最低状态，在第
2 节里，在每条提示词前面的"发送提示词之前"方框里。

- 每份手册的读者是谁：最终用户、维护的人、运维基础设施的人。业务知道；不清楚的话代理提问。
- 在测试环境中运行的系统，用来取真实截图。
- 这个功能块已关闭的待办项，附其关闭文档（第 5 级台阶）。
- `docs/DEPLOYMENT.md`（第 15 级台阶）和 `docs/LOCKS.md`（第 14 级台阶），它们是输入。

## 2. 提示词

**例行（放进协作契约）：**

**发送提示词之前**，下面这些必须已经存在，而且是你（或业务方和你一起）来做，不是代理：

- `docs/WORKING_AGREEMENT.md`，这条例行要加进去的地方。
- 关于系统会有哪些手册、每本手册是给谁看的（最终用户、维护者、运维基础设施的人）的决定，写在
  `PROJECT.md` 里或在聊天里说出来，好让"对应的手册"这句话有意义。
- 最低可接受状态：有一份手册清单，每本都有它的读者。

> Every change that modifies what the user sees, what the operator does, or how the system is
> deployed, updates the corresponding manual in the same commit. At the close of every
> functional block, add to the user manual the screens and flows of the pending items closed
> in that block, with real screenshots from the test environment, and add their entries to the
> changelog. If you do not know which manual, ask.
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
> 每一次改变用户所见、操作员所做或系统部署方式的变更，都在同一次提交中更新相应的手册。每
> 个功能块收尾时，把该块中关闭的待办项的界面和流程加到用户手册里，附来自测试环境的真实截
> 图，并把它们的条目加到变更日志。如果你不知道该进哪份手册，问。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：同一次提交的规则，那是唯一能让手册保持最新的规则；把功能块收尾作为已关闭待办
项变成手册和变更日志的时刻；以及不清楚该进哪份手册时提问。

**生成手册：**

**发送提示词之前**，你手边必须有这些：

- 系统在测试环境里运行着，带着真实感的数据，不是空的：截图是从那里出来的。
- 带着收尾文档的已关闭待办项（第 5 级台阶），它们是用户手册和变更日志的来源。
- `docs/DEPLOYMENT.md`（第 15 级台阶）和 `docs/LOCKS.md`（第 14 级台阶），它们是基础设施与恢
  复手册的输入。
- 只有业务才知道的那些事，准备好等代理来问：谁对什么负责，系统倒了打哪个电话，谁做备份，用户
  用哪种语言阅读。
- 最低可接受状态：测试环境里有数据，而且你知道凌晨三点该给谁打电话。

> Generate three manuals from the system as it is today in the test environment: the user
> manual (screen by screen, with real screenshots, in the user's language, no jargon); the
> maintenance manual (how it is built, where everything is, how to run the test suite, how to
> add a module); and the infrastructure and recovery manual (how to deploy, how to roll back,
> how to restore a backup, what to do if it goes down; written for a person who has to do it by
> hand, without AI, at three in the morning). If for any section you need something only the
> business knows (who is responsible for what, which phone number to call), ask me; do not leave
> a gap and do not invent. Each manual carries a date and the system version.
>
> Then run a real restore drill and write it to `docs/RESTORE_DRILL.md`. First ask me the
> `acceptable_data_loss_window` -- how much data loss I accept; I decide it, you do not assume
> it -- and contrast the `backup_cadence` against it. Then, on a copy of the system and never
> on production, record `destroyed_and_restored`: DESTROY the database, restore it from the
> backup, and write the `rows_before` and `rows_after` counted per table and the `schema_after`
> migration the schema was left at. Restoring onto an empty database proves less, which is why
> the drill destroys first. A manual that names the procedure is not a restore that happened,
> and if there is no backup to restore from, tell me so as a red instead of closing the step.
>
> Reply in my language.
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
> 根据系统今天在测试环境中的样子生成三份手册：用户手册（逐个界面，附真实截图，用用户的语
> 言，不用行话）；维护手册（它是怎么构建的、每样东西在哪里、怎么运行测试套件、怎么添加一
> 个模块）；以及基础设施与恢复手册（怎么部署、怎么回滚、怎么恢复备份、宕机了怎么办；写给
> 一个必须在凌晨三点、没有 AI、手工完成的人）。如果某一节你需要只有业务知道的东西（谁负责
> 什么、打哪个电话），问我；不要留空，也不要发明。每份手册都带日期和系统版本。用我的语言
> 回复。
>
> 然后做一次真的复原演练，并把它写进 `docs/RESTORE_DRILL.md`。
> 先问我 `acceptable_data_loss_window`：我接受多少数
> 据丢失；这由我决定，你不要假定。并把 `backup_cadence` 拿来跟它
> 对照。然后，在系统的一份副本上、绝不在生产上，记录 `destroyed_and_restored`：
> **销毁**那个数据库，从备份把它复原回来，并写下按表清点的 `rows_before`
> 和 `rows_after`，以及 schema 最后停在的迁移 `schema_after`。
> 往一个空库上恢复证明得更少，所以这次演练先销毁。一份点出步骤的手册不是一次发生过
> 的复原；而如果根本没有可以复原的备份，就把它当作一个红告诉我，而不是去关掉这一级。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：三份手册及其读者；来自测试环境的**真实**截图（不是图画或描述）；恢复手册的凌晨
三点标准；适配文档的完整性条款：只有业务知道的要问，**不留空、不发明**；以及日期和版本，让人
知道每份手册对应哪个系统。

## 3. 预期结果

- `docs/USER_MANUAL.md`（或 HTML），附嵌入的真实截图，一块一块长起来。
- `docs/MAINTENANCE_MANUAL.md`。
- `docs/INFRASTRUCTURE_AND_RECOVERY_MANUAL.md`：逐步，给一个人看。
- `docs/CHANGELOG.md`，由已关闭的待办项喂养。
- 每份都带日期和它记录的系统版本。
- 在改变界面、运维或部署的提交里：更新过的手册。
- **恢复手册试跑的记录**，带四样东西：做这件事的人的日期和名字；端到端的度量时间；他卡住的
  确切步骤，用他的话；以及他没看懂的词的清单。再加上为这些词每一个开的一个待办项。写在哪里
  由你选——写在恢复手册自己的末尾就够——；不可选的是它要存在。
- `docs/RESTORE_DRILL.md`：一次真的复原演练的收据，带上
  你声明的 `acceptable_data_loss_window`、拿来跟它对
  照的 `backup_cadence`，以及一次**销毁并复原**的运行——带清
  点过的 `rows_before` 和 `rows_after`，以及 `schema_after`。
  没有备份这件事，哪怕写得诚实，也关不掉这一级（CQ-22.3）。

## 4. 完整性检验

- 随机翻到用户手册的一个界面：截图和今天测试环境里的一致吗？
- 恢复手册你自己、或一个不编程的可信的人能照着做吗？读"宕机了"一节：它按顺序、带命令地说
  了该做什么吗？
- 挑一次最近改了界面的提交：它动了手册吗？
- 变更日志有上一个功能块每个已关闭待办项的条目吗？
- 有没有"[待补]"或"咨询负责人"之类的空洞？那里代理本该提问。
- 每份手册都说了它对哪个系统版本有效吗？
- 恢复手册的试跑留下它的记录了吗：花了多久、那个人在哪里卡住、哪些词他没看懂，带日期和名
  字？而这些词里，每一个都开了待办项吗？如果记录只说"试跑做过了"而没有别的，这次试跑就既不
  能重复也不能比较：闸门是在纸面上被满足的。

## 5. 警报信号

- 用户手册的截图来自一个不再存在的版本。它生成过一次，没有维护：同一次提交的规则不在契约
  里，或者没在执行。
- 恢复手册以"打开一个与代理的会话"开头。如果代理是前提，它就不是给人看的手册。
- 构建者之外没人读过恢复手册。让某人在测试环境里照着做；卡住他的地方就是要修的地方。
- 试跑做过了但没有记录，或者记录成"挺顺利"。那就没人能说它花了多久、在哪里差点没成，而下一
  次又从零开始。
- 记录里"没看懂的词"那份清单上一个词也没有。偶尔会这样，而且是真的；每次都这样，意思是没人
  问过。
