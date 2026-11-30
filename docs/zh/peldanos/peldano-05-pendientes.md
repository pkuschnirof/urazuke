# 步骤 5 — 计划就是待办项：详细规格活在每一项里（台阶契约）

**阶段：** 循环。
**时机：** 登记册在开启第一个功能块时创建，启动阶段一结束就建；每个新功能块都从把客户的请求
转成带规格的待办项开始；例行在整个项目期间的每次会话中使用；已完成待办项的文档在关闭它时、
同一次会话中写。
**形式：** 每个功能块开启时一次发送；之后是每次会话的例行。
**规模：** 所有项目必需。这是让其他所有台阶都能被跟踪的那一级：没有编号并带规格的待办项，
规格和证据都没有地方可挂。

## 用途

只保留一条工作队列，有顺序、有闸门，它是项目的真相。没有"计划"归计划、"任务"归任务：待办
项清单就是计划。它避免两周后被超越、变得过时的长规格
[Ref. 17](../REFERENCIAS.md#ref-17)，以及没人知道为什么做了的工作
[Ref. 7](../REFERENCIAS.md#ref-7)。

但还有更多，那是把这级台阶和随便哪张任务清单区分开的东西。在经典方法里有一份需求规格文档，
长长的，描述系统必须做的一切，还没写完就过时了。这里那份文档被分解：**详细规格活在每个待办
项里**。一个写得好的待办项带有：它挂在语义树的哪个节点下；引发它的用户故事或用例，用客户的
原话；详细描述；适用的业务规则，附决定和日期；进出的数据；受影响的界面，有原型就附上；边
界情况和例外；"给定、当、那么"形式的验收标准；以及如何验证。待办项之和就是系统的规格，可追
溯性（需求 → 待办项 → 测试 → 提交）不是一张单独的矩阵：就是待办项本身。

第三点，闭合了这个圆：**已关闭的待办项是文档**。一个待办项关闭时，不删除，也不空着归档：它
保留着规格、引发它的决定、关闭它的证据（红色和绿色的数字、截图、测得的数字）、提交和日期。
已关闭的待办项队列就是系统的功能历史：建了什么、为什么、什么时候、怎么测的。变更日志、手册
的新章节，以及六个月后"系统为什么这样做？"的答案，都从那里来。

而从 2026-11-29 起，这个台阶还要再写一件东西，正是它让前面的一切可以被数出来：**规格表**。它不是一份功能清
单。关于系统必须满足什么的每一条陈述——它所承载的数据量、所意图的响应时间、一般情形的设计条件、特殊情形的
设计条件、边界情形的设计条件、需要建造的部件——都作为一行进来，带着它的类别（功能性的还是非功能性的）、覆
盖它的测试，以及看见它失败时的那个红。它住在 `docs/PROFILE_MATRIX.md` 里，那是附录 H 的矩阵长大之后的样
子；而规格文档——`docs/SPEC.md`——**是从那张表写出来的，绝不是摆在它旁边**：这样就不会有同一份真相的第三份
副本，而那正是这个台阶存在要避免的事。那些格子不是由一个台阶来填的，每一格都说它归谁：陈述和它的类别在这
里，红在 8，变异体在 9，测到的数字在 19（附录 H，CQ-28 和 CQ-29）。

## 1. 所需上下文

下面这份是通用清单。你在每条提示词之前必须已经做好的具体文件，连同它们的内容和最低状态，在第
2 节里，在每条提示词前面的"发送提示词之前"方框里。

- 客户对这个功能块的请求，散文，按他会说的方式，带着它的含糊。如果你在摄入阶段做了用例或
  用户故事，更好：它们是一个功能块的天然单位。
- 语义树（第 2 级台阶），用来把每个待办项挂到它的节点下。
- 审计和人工测试的发现，如果已经有了。
- `PROJECT.md` 和 `docs/STATUS.md`。
- 你在台阶 3 已经声明的那些陈述——数据量、硬件外壳、所意图的响应时间——，因为表在这里一诞生，它们就作为规
  格表的行进来。

## 2. 提示词

**开启一个功能块：**

**发送提示词之前**，下面这些必须已经存在，而且是你（或业务方和你一起）来做，不是代理：

- 客户对这个功能块的请求，用散文写下来，就像他本人会说的那样，带着他的含糊。写在
  `docs/INITIAL_SURVEY.md` 里以功能块命名的一个标题下，或者写在自己的文件里（比如
  `docs/blocks/BLOCK_01_REQUEST.md`）；提示词说的是 "the client's request for this block"，
  没有给路径，所以要在聊天里告诉它在哪儿。如果你在需求摄入时写了用例或用户故事，就放在那里：
  它们是功能块的天然单位。如果所有者给了你一个优先级，也写上。不要由你去"改善"它：那些含糊正
  是代理应该来问的东西。
- `docs/SEMANTIC_TREE.md`（第 2 级台阶），保持最新：每个待办项都会挂在那里的一个节点上。
- `PROJECT.md` 和 `docs/STATUS.md`（第 2 级台阶），保持最新。
- 如果做过审计（第 13 级台阶）或人工测试（上一个功能块收尾时的人工查看）：它们的发现，放在
  `docs/AUDIT_[日期].md` 里或记在活状态里，因为它们是这个功能块的候选待办项。
- 如果台阶 3 已经跑过：把 `docs/SIZING.md` 和 `docs/ARCHITECTURE.md` 放在手边，因为它们声明的东西会变成规
  格表的行，不会再问第二遍。
- 最低可接受状态：功能块的请求用客户的话写下来了，而且树里有这个功能块的节点，或者请求本身能
  看出缺的是哪些。

> We are going to turn everything that must be done in this block into numbered pending items,
> each one carrying its full specification. Read `PROJECT.md`, `docs/SEMANTIC_TREE.md`, the
> client's request for this block, and whatever is in `docs/STATUS.md`. If the request is
> ambiguous on any point such that you cannot write a verifiable pending item for it, ask me; do
> not resolve it by assuming. Then create or extend `docs/PENDING.md` with one item per thing to
> do, each with: number (PND-001 onwards); one-line title; the node of the semantic tree it hangs
> from; the user story or use case that originates it, in the client's words; the detailed
> description; the business rules that apply, each with its decision and date, or marked as
> "rule missing, asked"; the data in and out; the screens affected; the edge cases and
> exceptions; the acceptance criteria in the form "given, when, then"; how it will be verified
> as done; and status. If a node the item needs does not exist in the tree, propose it and mark
> it. Order the items by the priority I gave you; if I gave none, propose an order and tell me
> why.
>
> This block also carries the hooks of Annex H. Every pending item that
> touches a screen declares, in `docs/PENDING.md`: the group of convergence
> it belongs to (Annex H, B1), the profiles that have it, and one acceptance
> criterion per affected profile, written as "given profile X, this person
> can do Y and cannot do Z". It also adds or updates its row in
> `docs/PROFILE_MATRIX.md`: the functionality, its group, its profiles and
> its entry route. The column that says which test covers it stays empty here
> and is filled at step 8, when the test exists. A pending item that touches a
> screen without that row is not planned: the row is written here, not invented
> later in the code. The
> catalogue lives in `docs/ANEXO_HEURISTICAS.md`: cite it, do not restate
> it.
>
> And `docs/PROFILE_MATRIX.md` carries more than the functionalities. Every
> affirmation of what the system has to MEET gets its row there, with its
> category -- `functional` or `non_functional`: the volumetry it holds, the
> pretended response time, the design conditions of the general case, of the
> particular cases and of the edge cases, and the pieces to be built. The ones
> I declared at step 3 come in here, because the table did not exist before.
> Every row says which test covers it, how that test was seen failing, and
> which step fills each cell: the affirmation and its category here, the red at
> step 8, the mutant at step 9, the measured number at step 19. A cell empty at
> the step that fills it does not close the pending item; empty before that
> step, it is fine. Write `docs/SPEC.md` FROM that table and never beside it,
> updated in the same pending item that moves the table, and do not write how
> many affirmations there are: derive it from the rows. And before the block
> closes, tell me, affirmation by affirmation, which ones reached the table and
> which stayed in prose (Annex H, CQ-28, CQ-29).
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
> 我们要把这个功能块里必须做的一切转成编号的待办项，每一项都带有它的完整规格。读
> `PROJECT.md`、`docs/SEMANTIC_TREE.md`、客户对这个功能块的请求，以及 `docs/STATUS.md` 里的
> 内容。如果请求在某一点上含糊到你写不出一个可验证的待办项，问我；不要靠假设来解决。然后
> 创建或扩展 `docs/PENDING.md`，每件要做的事一项，每项包含：编号（从 PND-001 起）；一行标
> 题；它挂在语义树的哪个节点下；引发它的用户故事或用例，用客户的原话；详细描述；适用的业
> 务规则，每条附决定和日期，或标为"规则缺失，已询问"；进出的数据；受影响的界面；边界情况
> 和例外；"给定、当、那么"形式的验收标准；如何验证它已完成；以及状态。如果某项需要的节点
> 在树里不存在，提议它并标出来。按我给你的优先级排序；如果我没给，提议一个顺序并告诉我为
> 什么。用我的语言回复。
>
> 这个块也承担附录H的挂钩。每个涉及界面的待办项都要在
> `docs/PENDING.md` 中声明：它所属的收敛分组（附录H，B1）、拥有它
> 的角色、以及每个受影响角色的一条验收标准，写成「给定角色X，这个人能做Y，不能做Z」。
> 同时，在 `docs/PROFILE_MATRIX.md` 中新增或更新它那一行：功
> 能、它的分组、它的角色、它的进入路径。说明哪个测试覆盖它的那一列在这里留空，到台阶 8
> 测试存在时再填。涉及界面却没有这一行的待办项不算已规划：这一行
> 在这里写，不在以后的代码里发明。目录在
> `docs/ANEXO_HEURISTICAS.md`：引用它，不要重复它。
>
> 而 `docs/PROFILE_MATRIX.md` 装的东西比功能更多。关于系统必须**满足**什么的每一条陈述，都要在那里拿到自
> 己的一行，带上它的类别——`functional` 或 `non_functional`——：它所承载的数据量、所意图的响应时间、一般情
> 形的设计条件、特殊情形和边界情形的设计条件，以及需要建造的部件。我在台阶 3 声明的那些在这里进来，因为在
> 那之前表并不存在。每一行都要说：哪个测试覆盖它、那个测试是怎么被看见失败的、以及哪一个台阶填哪一格——陈
> 述和它的类别在这里，红在 8，变异体在 9，测到的数字在 19。在该填它的台阶上还空着的格子不让待办项关闭；在
> 那个台阶之前空着，没问题。请把 `docs/SPEC.md` **从**那张表写出来，绝不要摆在它旁边，并在移动这张表的同
> 一个待办项里更新它；也不要写一共有多少条陈述：从行里推导。还有，在这一块关闭之前，一条一条地告诉我：哪
> 些进了表，哪些留在散文里（附录 H，CQ-28、CQ-29）。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：把请求转成可验证的条目，并且**当请求不足以写出可验证的条目时提问**（含糊靠提
问解决，不靠选择）；每个待办项的完整规格，逐字段，那是经典需求工程分解成小单位；它挂的树节
点，那是让你发现超出范围的待办项的东西；业务规则附决定或标为缺失，那是与第 6 级台阶的挂
钩；经典形式的验收标准，那是第 8 级台阶端到端测试的脚本；以及一个附理由的建议顺序，由你确认
或更改。

**每次会话的例行（放进协作契约）：**

**发送提示词之前**，你手边必须有这些：

- `docs/PENDING.md`，这个功能块已经规格化，而且由你一个待办项一个待办项地读过，像客户一样读，
  你的修改已经做完（这是这级台阶最重要的任务，也是最容易让人想跳过的那个）。
- `docs/WORKING_AGREEMENT.md`（第 1 级台阶），这条例行要加进去的地方。
- 最低可接受状态：没有哪个待办项的规格只有一行。如果有，别开始构建：先让它补完。

> Before touching any code, open `docs/PENDING.md`, tell me which item you are taking and why,
> and re-read its specification. Every commit cites its pending item. A pending item is closed
> with written evidence (the test counts red and green, the screenshot, the measured number),
> never with "done". When you close it, keep it in the register with its full specification and
> add: the evidence, the commit, the date, and any decision that was taken along the way; that
> record is the documentation of what was built. If along the way you see something that is not
> on the list, add it as a new pending item with its specification; do not do it.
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
> 在动任何代码之前，打开 `docs/PENDING.md`，告诉我你取哪一项、为什么，并重读它的规格。每次
> 提交都引用它的待办项。一个待办项用书面证据关闭（测试红色和绿色的数字、截图、测得的数
> 字），绝不用"搞定"。关闭时，把它连同完整规格留在登记册里，并加上：证据、提交、日期，以
> 及途中做过的任何决定；那条记录就是所建之物的文档。如果途中你看到清单上没有的东西，把它
> 作为新的待办项连同规格加进去；不要做它。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：每次会话的纪律：宣布取哪一项并重读规格（代理从无记忆起步，规格是它对待办项的
记忆），每次提交引用待办项，用证据关闭，**在同一登记册里记录已完成的待办项**，以及对清单之
外出现的东西**记下而不是做**。最后那条是模型"看到更多"时保护范围精确的条款。

## 3. 预期结果

`docs/PENDING.md`（或你项目用的工具），每个待办项包含：

- 编号、标题、状态（开放 / 进行中 / 已关闭）、开启日期和关闭日期。
- 语义树的节点。
- 引发它的用户故事或用例，用客户的原话。
- 详细规格：描述、附决定和日期的业务规则、数据、界面、边界情况、验收标准、如何验证。
- 关闭时：证据、提交、日期、途中做的决定。
- `docs/PROFILE_MATRIX.md`：每一条合规陈述一行，带它的类别、覆盖它的测试、是怎么看见它失败的，以及哪一个
  台阶填哪一格。
- `docs/SPEC.md`：规格文档，从那张表写出来，并在移动这张表的同一个待办项里更新。

以及协作契约里的例行。

## 4. 完整性检验

- 随机读一个待办项的规格，像你是客户：它是否用你的原话描述了你要的东西？验收标准是不是
  你会用来说"可以"的那些？有没有一个你知道而它没写的边界情况？
- 每个待办项都挂在树的一个节点下吗？有没有挂在你不认识的节点下的？
- 每个待办项都说了如何验证吗？没有验证的待办项无法关闭。
- 有没有标为"缺失，已询问"却没问过你的业务规则？
- 有没有没有证据、没有提交就"关闭"的待办项？有的话，重新打开。已关闭的是否保留着规格和
  关闭文档？
- 随机取三次提交：它们引用了待办项吗？
- 代码里出现了没有待办项的东西吗？那里代理超出了范围。
- 拿一条不是功能的陈述——响应时间、数据量：它有自己的行吗，带类别吗？如果它活在某个待办项的散文里而不在表
  里，那它既数不出来也比不出来。
- `docs/SPEC.md` 和表说的是同一回事吗？在一处有而另一处没有的陈述是一个发现；而一共有多少条，不写出来：从
  行里推导。

## 5. 警报信号

- 一个待办项"进行中"超过三次会话。要么它是三个待办项，要么它被一个没人做的决定卡住了
  （第 6 级台阶）。
- 一天关闭的待办项比那天的提交还多。它们在没有证据的情况下被关闭。
- 规格只有一行。代理写它们是为了交差，不是为了在上面构建；它会在构建时发明缺的东西。
- 清单有超过五十个开放的待办项。那不是计划，是焦虑的清单：得排优先级并归档。
- 有人问系统为什么做某件事，答案不在任何已关闭的待办项里。已完成的文档没有在写。
