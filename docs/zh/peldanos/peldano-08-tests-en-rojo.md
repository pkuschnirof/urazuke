# 步骤 8 — 作为锁的测试，先证红（台阶契约）

**阶段：** 循环。
**时机：** 每个待办项关闭时：红色和绿色的测试、邻近项的回归，以及所触及流程的端到端测试。
全部流程的完整端到端测试套件，在每个功能块收尾时和每次部署到生产之前。
**形式：** 一次发送；代理执行并报告，你读报告。
**规模：** 所有项目必需。这是方法的核心：如果有一级台阶不可协商，就是这一级。

## 用途

一个你从没见它失败过的测试，你不知道它是否证明了什么。这里的规则不是"写测试"：而是"证明测
试对旧代码变红，然后对新代码变绿"。它避免因为什么都不证明而通过的测试，以及掩盖缺陷的绿色
[Ref. 44](../REFERENCIAS.md#ref-44)。

为什么这对模型比对人类程序员更重要：模型**在同一次会话中、用同一种理解**写代码和测试。如果
它误解了请求，测试会证明它理解的东西，并且通过。对旧代码的红色是检验测试在看重要的东西的唯
一廉价方法：如果旧代码也能通过，测试就区分不了前后，那它就没用。把这一点展示得最清楚的案例
是对不上的计数器 [Ref. 26](../REFERENCIAS.md#ref-26)。

对这级台阶有一个严肃的反对意见，我想把它写下来，因为会有人拿它来反驳：写测试和写代码的是
同一个代理，它可以**伪造红色**。2026 年 8 月发表的一项研究测得，当要求代理走"先测试"的循环
时，它有时会跳过红色，没跑就说跑了，或者先实现再写测试，好让测试一上来就通过（在主文档的 F
部分，相关工作那一部分）。我的回答有三块，三块都在梯子里。第一块就在这里：红色不是一段叙述，
而是一张**凭据**：确切的命令、它所针对的版本的标识符、失败的测试数量和退出码，全部按原样粘
贴，好让你不用理解它在做什么也能用一条命令重新跑一遍。第二块在第 13 级台阶：由另一个会话做
的审计会重新跑这些凭据中的一个样本。第三块在第 9 级台阶：变异测试，它故意植入错误，然后数一
数测试抓住了多少个；在那同一项研究里，这是唯一能把看守的测试和装饰的测试区分开的度量。

还有第二半：端到端测试。一个从界面出发验证（点击、输入、读取）并在后端检查效果（行留下了，
状态变了）的测试，才是替代你读代码的东西。待办项的验收标准（"给定、当、那么"）是它的脚本。
而且它们在三个尺度上跑三次：每个待办项跑所触及的流程，每个功能块收尾时跑全部流程，生产之前
用精确版本跑全部流程。

## 1. 所需上下文

下面这份是通用清单。你在每条提示词之前必须已经做好的具体文件，连同它们的内容和最低状态，在第
2 节里，在每条提示词前面的"发送提示词之前"方框里。

- 已实现的变更（默认测试在实现之后；"先写测试"作为小而明确的范围的选项保留）。
- 引发变更的待办项，附其验收标准和"如何验证"。
- 现有的测试套件和运行它的命令（第 4 级台阶）。

## 2. 提示词

**例行（放进协作契约；每次变更都适用）：**

**发送提示词之前**，下面这些必须已经存在，而且是你（或业务方和你一起）来做，不是代理：

- 正在收尾的那个待办项，在 `docs/PENDING.md` 里有完整规格；特别是"给定、当、那么"形式的验收
  标准和它的"如何验证"，那是测试的脚本。如果待办项没有这些，在要测试之前回到第 5 级台阶。
- 代理已经实现好的变更（方法是先实现后测试，除非你对一个小而明确的范围选择"先写测试"）。
- 已有的测试套件和运行它的命令，记在 `docs/STATUS.md` 里（第 4 级台阶）。
- 测试环境在运行，代理能访问，而且有足够的测试数据覆盖被触及的流程。如果流程需要不存在的数据
  （一个患者、一个昨天的预约），由你来加载，或者让它作为测试的一部分去创建；它不能做的是把数
  据模拟掉。
- `docs/WORKING_AGREEMENT.md`，第一次时这条例行要加进去的地方。
- 最低可接受状态：规格里有验收标准，而且测试套件能用一个已知的命令跑起来。

> To close this pending item I need evidence, not your word. (1) Write the test that proves what the
> item asks for, following its acceptance criteria. (2) Demonstrate that this test fails against the
> previous code: you may temporarily revert the change, or run the test against the old version, but
> show me the red output as a receipt, not a summary: the exact command, the identifier of the
> version it ran against, the count of failing tests and the exit code, pasted as they came out, so
> that I can rerun it myself with one command. (3) Show me the green output with the change. (4) Run
> the regression suite for the neighbouring items and show me it is still green. (5) Run the
> end-to-end test of the flow this item touches, from the screen to the backend, and show me the
> backend effect. (6) Do not replace with mocks the very part you are trying to test. If testing end
> to end requires something you lack (data, access, an environment), ask me for it; do not simulate
> what you do not have. If the previous version does not have the module at all (the first block of
> a new project), a failure to load is not a red: prove the red by planting one deliberate defect in
> the function you just wrote (an inverted condition, a deleted line), show me the test failing
> against that defect as the same kind of receipt, with the diff of the defect, and then revert it.
> Finally, the commit message says "proved red against [what]" and the test counts.
>
> The same pending item also carries the Annex H test. Write it, and see it
> fail first: for every declared profile, what that profile can reach is
> exactly its row in `docs/PROFILE_MATRIX.md`, neither less nor more, and
> every route checks the permission on the server, because hiding the entry
> point protects nothing (Annex H, UX-11, UX-12, UX-15). A matrix that
> nothing exercises is a document nobody reads. And write in that same row
> which test covers the functionality, with the exact name it shows when the
> tests run: that cell is born empty at step 5 and is filled here, a pending
> item does not close with that cell empty (Annex H, UX-16), and with the cell
> filled how many functionalities are covered is derived from the matrix
> instead of being counted by hand.
>
> And for every port you doubled for testing in this item, show me one run that crosses it to the
> real other side -- the browser, the operating system, the database, the network -- and record it
> in `docs/PRODUCER_CONSUMER_MAP.md` under `crossing_run`. A test that instantiates the real adapter
> against a fake environment crossed the real code and still never saw the event, so it does not
> count: no quantity of faithful doubles replaces the other side (Annex H, CQ-21.1). If you cannot
> run it, tell me which port is left with no crossing run and write `none` there, which is a
> declared hole and not a green.
>
> And in the row of every affirmation this item covers, beside the test, write
> the red you just saw: the receipt of that test failing. A green nobody saw in
> red is not coverage, and that holds for the rows that are not functionalities
> too -- the volumetry, the pretended response time (Annex H, CQ-28.3).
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
> 要关闭这个待办项，我需要证据，不是你的口头保证。(1) 写出证明该项所要求之事的测试，遵循
> 它的验收标准。(2) 证明这个测试对之前的代码会失败：你可以临时撤销变更，或对旧版本运行测
> 试，但要把红色的输出当作一张凭据给我看，而不是一段摘要：确切的命令、它所针对的版本的标
> 识符、失败的测试数量和退出码，按原样粘贴，好让我自己能用一条命令重新跑一遍。(3) 给我看
> 带变更的绿色输出。(4) 运行邻近项的回归套件，给我看它仍是绿色。(5) 运行该项触及的流程的
> 端到端测试，从界面到后端，给我看后端的效果。(6) 不要恰好用模拟（mock）替换你要测的那部
> 分。如果端到端测试需要你没有的东西（数据、访问权、环境），向我索要；不要模拟你没有的。
> 如果上一版本根本没有这个模块（新项目的第一个块），文件无法加载并不是红色：请在你刚写的函数
> 里故意植入一个缺陷（反转一个条件、删除一行）来证明红色，把测试针对该缺陷失败的输出作为同类
> 凭据给我看，附上缺陷的 diff，然后把它还原。最后，提交信息写"对 [什么] 先证红"以及测试的数字。
>
> 同一个待办项还承担附录H的测试。先把它写出来，并看着它失败：对每个声明的角色，这个角
> 色能到达的内容正好是它在 `docs/PROFILE_MATRIX.md` 中那一行，
> 不多不少；每条路由都在服务端校验权限，因为把入口藏起来保护不了任何东西（附录H，UX
> -11、UX-12、UX-15）。没有任何东西去执行的矩阵，是没人读的文件。并在同一行里记下哪个测试
> 覆盖这个功能，用它在跑测试时出现的确切名字：这个单元格在台阶 5 诞生时是空的，在这里填上；
> 单元格为空的待办项不关闭（附录H，UX-16）；单元格填上之后，被覆盖的功能数量就从矩阵里派
> 生，而不是手工去数。
>
> 而这个待办项里每一个你为了测试而加了替身的端口，都要给我看一趟穿过它、直到真正另一侧的运行
> ——浏览器、操作系统、数据库、网络——并把它记在 `docs/PRODUCER_CONSUMER_MAP.md` 的 `crossing_run`
> 下面。一个把真实适配器实例化、却跑在撒谎环境上的测试，穿过了真实代码，依然没有看见那个事件，所
> 以它不算：再多再忠实的替身也替代不了另一侧（附录 H，CQ-21.1）。如果你跑不了，就告诉我哪个端口留
> 着没有穿过它的运行，并在那里写 `none`，那是一个声明出来的洞，不是绿色。
>
> 还有，在这个待办项所覆盖的每一条陈述的那一行里，在测试旁边写下你刚刚看到的那个红：那个测试失败时的收
> 据。谁也没有见过它红过的绿不是覆盖；这一点对不是功能的那些行也一样成立——数据量、所意图的响应时间（附
> 录 H，CQ-28.3）。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

**第一个块的红色。** 新项目的第一个块没有先前代码：新测试失败只是因为模块不存在，这种失败并不能证明测试能分辨行为。因此，当上一版本没有这个模块时，红色要**通过变异**来证明：代理在刚写好的函数里故意植入一个缺陷，展示测试针对该缺陷变红（凭据附带缺陷的 diff，让你看到它不是微不足道的），再还原并展示绿色。每个待办项一个变异体，像其他凭据一样执行并记录；对整个代码库的变异测试仍然是台阶 9 的可选加固。（决定 D-037，来自练习 Turnera：六张红色凭据只说"文件无法加载"。）

我在要求什么，逐条：(1) 测试，由待办项的验收标准引导；(2) **作为凭据展示出来的红色**（命
令、版本、数字、退出码），这是把本方法和"写测试"区分开的条款，也是不让红色沦为一段叙述的
条款；(3) 绿色；(4) 同一会话中邻近项的回归，因为一个变更会弄坏旁边的东西；(5) 所触及流程
的端到端测试，后端效果可见；(6) 不要恰好模拟要测的东西；以及适配这级台阶的完整性条款：端
到端测试缺什么，**索要，不模拟**。带数字的提交信息把证据留在代码所在的地方。

**每份凭据都按它所陈述的那个对象来寻址，而这三份的寻址方式并不相同。** 红色和绿色是关于**待办项**的事实：那个测试先失败、后通过。回归不是：它是关于**树的某个状态**的事实，而同一个状态，对所有在它上面关闭的待办项来说是同一个事实。如果你给它待办项的地址，那么一个关闭三项的批次只留下两条路，而两条都不好：在同一棵树上把同一套测试跑三遍（贵，且没有新信息），或者让两个待办项没有回归凭据——后者更糟，因为它**不会报警**：待办项关闭了，摘要里没有回归，也没有任何东西说"缺失"：它什么都不说。所以回归要**按树的状态寻址**交付——提交，或者任何能标定那个状态的东西——并且**声明它为哪些待办项背书**，因为一个不声明的集合会被读成"覆盖了全部"。而凭据的状态必须是**交付出去的那个**：用昨天的回归去对今天的树，那不是回归，是一张照片。（决定 D-113。）

**每个功能块收尾时和每次部署到生产之前：**

**发送提示词之前**，你手边必须有这些：

- 功能块的所有待办项都用这条例行收尾了（红、绿、回归、所触及流程的端到端）。
- 要提升的那个确切版本，已标识（版本号或提交号）并部署在测试环境上；如果 `docs/STATUS.md` 里
  没有，就在聊天里告诉它。
- 到目前为止存在的流程清单，由你根据语义树里的用例写出来，用来对照代理说它覆盖了什么。没有你
  这份清单，"所有流程"就是代理记得的那些。
- 最低可接受状态：在问它跑了多少个流程之前，你就知道测试套件应该跑多少个。

> Run the complete end-to-end suite of every flow that exists so far, in the test environment,
> with the exact version that will be promoted. Show me the counts, and for each flow the
> backend check that proves it. If any flow has no end-to-end test, say so and open a pending
> item for it; do not pass it as covered.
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
> 在测试环境中，用将要提升的精确版本，运行到目前为止存在的每个流程的完整端到端套件。给我
> 看数字，以及每个流程证明它的后端检查。如果有哪个流程没有端到端测试，说出来并为它开一个
> 待办项；不要把它当作已覆盖放过去。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：端到端测试的第二和第三个尺度，用精确版本（不是"最新的"），每个流程附后端效果，
以及完整性条款：没覆盖的要声明并变成待办项，不当作已覆盖放过去。

**当代理说无法测试时：**

**发送提示词之前**，你手边必须有这些：

- 代理说无法测试的那条消息，认真读过：是真的不能，还是它缺了什么？如果缺的是你手上有的东西
  （数据、一个访问权、一个环境），给它，别发这条提示词。这条提示词是留给系统里真的缺了什么的
  时候（界面元素上的标识符、外部供应商的测试模式）。
- 最低可接受状态：你分清了"我缺一份输入"（那就给它）和"系统在这里不可测试"（那才用这条提
  示词）。

> Explain why it cannot be tested, what would have to be added so that it can, and open a
> pending item for that. The change is not closed until it can be tested.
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
> 解释为什么无法测试、要加什么才能测试，并为此开一个待办项。变更在能测试之前不算关闭。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么："无法测试"不是对话的结束，而是一个待办项的开始。不可测试性是债务，债务要
记录。

## 3. 预期结果

- 仓库中的新测试，以它关闭的待办项命名。
- 代理的报告和提交信息中：作为凭据的红色输出（命令、它所针对的版本、多少个失败、退出码）、
  绿色输出，以及带数字的绿色回归、它所跑过的树的状态，和它所背书的待办项的逐一列举。
- 所触及流程的端到端测试，附后端变化的证据（行、记录、状态）。
- 每个功能块收尾时和生产之前：完整端到端套件绿色，按流程，用精确版本。

## 4. 完整性检验

- 报告是否展示了红色？带数字："8 个中 4 个对旧标准失败"。只展示绿色，台阶就没登上。
- 红色是一张凭据还是一段叙述？它必须有确切的命令、它所针对的版本、数字和退出码。每个功能
  块一次，随机挑一个待办项，由你自己跑那条命令：红色必须重新出现。
- 回归有没有说清它跑在树的哪个状态上，以及它为哪些待办项背书？如果这个批次关闭三项，回归就是**一份**，而它必须点出这三项；如果只点出一项，另外两项就留在没有凭据的状态，而这是看不见的。并且那个状态必须是交付出去的那个：如果不是被提升的那个，它就是另一棵树的照片。
- 变更所在的地方是否恰好有"模拟"（mock）的部分？问代理它模拟了什么、为什么。
- 提交是否引用了待办项并写了"先证红"？
- 界面测试是否也验证了对后端的效果？
- 功能块收尾时：所有流程都在端到端套件里，还是有哪个"靠单元测试覆盖"？
- 这个待办项加了替身的每一个端口，都有穿过它的那趟运行吗？而另一侧是真正的另一侧吗？一个把真实适
  配器实例化、却跑在撒谎环境上的测试，穿过了真实代码，却没有看见那个事件。
## 5. 警报信号

- 这周所有新测试第一次就全绿，从没展示过红色。要么代理省略了步骤，要么测试什么都不证明。
- 测试套件越来越慢，没人知道为什么。通常是端到端测试被换成了模拟，"为了跑得快"。
- 代理报告"测试通过"而不说多少个。永远要带数字。
- 红色是用散文讲出来的（"测试如预期失败了"），没有命令、没有版本、没有数字。没有凭据的红
  色和没有红色是一回事。
- 你到了上线生产，完整的端到端套件第一次运行。功能块的收尾被漏掉了。
- 这个待办项动了一个带替身端口的视图，而整套测试里没有一趟真的按下过某个控件。八十一个绿色文件，
  能盖住四个死掉的控件。
