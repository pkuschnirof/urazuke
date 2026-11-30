# 步骤 4 — 带闸门的骨架（台阶契约）

**阶段：** 启动。
**时机：** 一次，在启动阶段收尾时，容量估算之后、任何功能之前。全部初始基础设施和集成与部署链
就是在这里做的。
**形式：** 一次长发送，最后由你目视批准。
**规模：** 所有将有用户的项目必需。在一个用完即弃的原型里可以跳过；但如果原型活了下来（它
们总是活下来），这级台阶是第一件要补的。

## 用途

让系统在拥有功能之前，先以**空**的状态启动、测试和部署。到最后才发现部署是极其昂贵的：在我
的一个系统里，部署在启动一个月后才到来，花了连续五个待办项
[Ref. 32](../REFERENCIAS.md#ref-32)。如果骨架在启动阶段就部署，那些教训会在零功能的情况下
发生。

背后的总体想法：**通往生产的路是产品的一部分**，不是最后的手续。一个在程序员机器上能跑、却
没法部署的系统不是系统；是演示。而知道这条路能走通的唯一方法，是在还没有东西可失去的时候
走一遍。所以在这级台阶里要搭起循环阶段之后会用到的一切：有结构的仓库、测试环境、每次 push
都运行测试套件的持续集成，以及到测试环境的自动部署。

## 1. 所需上下文

下面这份是通用清单。你在每条提示词之前必须已经做好的具体文件，连同它们的内容和最低状态，在第
2 节里，在每条提示词前面的"发送提示词之前"方框里。

- `docs/SIZING.md`（第 3 级台阶）：选中的选项定义了骨架。
- `docs/ARCHITECTURE.md`（第 3 级台阶）：在那里选定的系统形状——几个程序、分成哪些层、
  持久化是否拆分、有没有缓冲——就是骨架必须逐轴遵守的东西。
- 环境调研：它将运行在哪里（云、自有服务器），是否有测试环境和生产环境，谁有访问权，如果
  已有东西，今天如何部署。
- 将要部署的地方的凭证，哪怕是免费服务。
- 项目类型：新建、修正，还是已有系统的演进。

## 2. 提示词

**初始：**

**发送提示词之前**，下面这些必须已经存在，而且是你（或业务方和你一起）来做，不是代理：

- `docs/ENVIRONMENTS_SURVEY.md`：环境调研，由你来写。系统会在哪里运行（你已经有的服务器，还
  是云服务，哪一家）；会不会有测试环境和生产环境，它们是否已经存在；谁对什么有访问权；今天如
  果有东西，是怎么部署的（手工、一个脚本、没有）；项目的类型（全新、纠错，还是对既有系统的演
  进）；以及测试环境将会有的 URL 或域名，如果已经知道的话。提示词把它叫作 "the environments
  survey"，没有给路径：就用这个名字保存，或者在聊天里告诉它叫什么。
- 要部署到的那个地方的凭据，哪怕是个免费服务：已创建，由你亲自试过一次（登进控制台），并保存
  在仓库之外（放在你机器上的一个环境文件里，或者你工具的密钥管理器里）。告诉代理它们在哪里；
  不要把它们贴进聊天。
- `PROJECT.md`（第 2 级台阶）、`docs/SIZING.md` 和 `docs/ARCHITECTURE.md`（第 3 级台阶），
  已定稿：骨架是在那里选定的方案和形状之上构建的，代理必须读到它们；如果在构建时发
  现其中哪一个撑不住，必须在偏离之前先问你。
- 最低可接受状态：你自己能登进要部署到的那个服务，而且调研里写明了测试环境是哪个。没有这些，
  骨架会留在你的机器上，台阶登不上去。

> We are going to build the skeleton of the system, with no functionality at all. Read
> `PROJECT.md`, `docs/SIZING.md`, `docs/ARCHITECTURE.md` and the environments survey. Evaluate
> whether you have what is needed for the skeleton to run in the test environment (access, URL,
> deployment method); if anything is missing, ask me before starting. Then build: the folder
> structure; the server and the UI starting up; the test structure with one smoke test that
> passes; continuous integration running that test suite on every push; and the deployment to the
> test environment. Declare the gates of the workflow (what must be green to move from one stage
> to the next) in `docs/GATES.md`. When done, take a screenshot of the empty UI running in the
> test environment and show it to me. Do not add any functionality "while you are at it".
>
> The skeleton and the continuous integration chain have to correspond to the shape
> `docs/ARCHITECTURE.md` declared, axis by axis: one program or several that talk to each other,
> one persistence or several, the layers it is split into and whether each one is deployed on its
> own, and with or without the buffer that absorbs the peaks. You are the one who builds the
> skeleton and the one who builds the chain, so holding to what was decided is the expectation and
> not a favour. If while building you find a better shape, or a prerequisite that record takes for
> granted turns out to be impossible, do not deviate on your own and do not deviate in silence:
> write the deviation in `docs/ARCHITECTURE.md` -- what the record says, what you would build
> instead, why, and whether it is an improvement you found or a prerequisite that cannot be met --
> and ask me to approve it before you build it. A deviation nobody wrote leaves a record that has
> stopped being true, and that record is what the steps after this one read.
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
> 我们要构建系统的骨架，完全没有功能。读 `PROJECT.md`、`docs/SIZING.md`、
> `docs/ARCHITECTURE.md` 和环境调研。评估
> 你是否具备让骨架在测试环境中运行所需的东西（访问权、URL、部署方式）；如果缺什么，在开
> 始之前问我。然后构建：文件夹结构；能启动的服务器和界面；带一个能通过的冒烟测试的测试结
> 构；每次 push 都运行那个测试套件的持续集成；以及到测试环境的部署。在 `docs/GATES.md` 中
> 声明工作流的闸门（从一个阶段进到下一个必须是绿色的东西）。完成后，对运行在测试环境中的
> 空界面截图给我看。不要"顺手"加任何功能。
>
> 骨架和持续集成链条必须逐轴对应 `docs/ARCHITECTURE.md` 所声明的形状：一个程序还是互相
> 通话的多个程序，一份持久化还是多份，分成哪些层、每层是否单独部署，以及有没有吸收
> 峰值的缓冲。骨架是你搭的，链条也是你搭的，所以遵守已经定下的东西是应当的，不是恩
> 惠。如果在构建时你找到了更好的形状，或者那份记录想当然的某个前置条件事实上做不到，
> 不要自己决定偏离，也不要默默偏离：把偏离写进 `docs/ARCHITECTURE.md`——记录怎么说、你会
> 改成构建什么、为什么，以及它是你找到的改进还是一个无法满足的前置条件——并在构建之
> 前请我批准。没人写下来的偏离，留下的是一份已经不再为真的记录，而后面的台阶读的正是
> 那份记录。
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

我在要求什么：开始前先验证它有访问权（没有的话骨架就留在代理的机器上）；骨架是什么的精确
清单（结构、启动、一个测试、持续集成、部署到测试环境）；写下来的闸门；一张来自测试环境的真
实截图，那是它已部署的唯一有效证据；以及明确禁止添加功能，因为模型倾向于"顺手"，而那会破
坏范围精确。以及与第 3 级台阶所选形状的对应：骨架是代理搭的，链条也是，所以遵守已
定的东西是应当的，不是恩惠；一处偏离——顺路看到的改进，或者证明做不到的前置条件
——要写在形状所在的地方，并且在构建之前请求批准，因为事后的批准不是批准，而是通知。

**收尾：**

**发送提示词之前**，你手边必须有这些：

- 代理给你看的测试环境截图，以及你自己用浏览器访问那个 URL 的结果：看到的必须是同一个东西。
  这是系统第一次被人眼看见，是一个里程碑。
- 一条绿色的持续集成运行记录的链接，向代理要来，由你亲自打开。
- `docs/GATES.md`，已读：每道闸门都有一个可验证的条件。
- 最低可接受状态：你用自己的眼睛，在真实的 URL 上看到了那个空白界面。如果你只看了截图，别批
  准。

> Skeleton approved. Record in `docs/STATUS.md` the test environment URL, the command to run
> the tests and the command to deploy, and mark this step as done. Then run the deployment a
> second time and show me that the second run changed nothing.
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
> 骨架批准。在 `docs/STATUS.md` 中记录测试环境的 URL、运行测试的命令和部署的命令，并把这一
> 步标为已完成。然后第二次运行部署，并向我展示第二次运行什么都没改变。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：把三条命令留在下次会话能找到的地方，并证明部署是可重复的（跑两次不弄坏任何东
西）。那第二次运行是流程确实是流程而不是运气的证据。

## 3. 预期结果

- 带结构的仓库，服务器和界面能启动。
- 一个绿色的冒烟测试，测试套件在持续集成中运行（附绿色运行的链接）。
- 到测试环境的部署能用，附 URL，并且运行了两次。
- `docs/GATES.md`：闸门清单，每个附通过条件。
- 写下了偏离的 `docs/ARCHITECTURE.md`（如果有）：它原本怎么说、改成构建了什么、为什么，
  以及你的批准。
- 一张运行在测试环境中的空系统的截图。
- `docs/STATUS.md` 更新了三条命令（运行、测试、部署）。

## 4. 完整性检验

- 你能打开测试环境的 URL 并看到空界面吗？（你来做，不是代理。）
- 有没有一条指向绿色持续集成运行的链接？
- 部署运行了两次，第二次没弄坏任何东西吗？
- 闸门是否写了下来，每个附一个可验证的条件？
- 骨架是否逐轴对应第 3 级台阶所选的形状？
- 每处偏离是否都写了理由，并且是在构建之前而不是之后请你批准的？
- 有没有你没要求的功能？有的话，代理违反了范围精确。

## 5. 警报信号

- 骨架"在本地能用"，但部署"以后再看"。不行：部署就是骨架。
- 截图来自代理的机器，而不是测试环境。要 URL。
- 闸门写着"代码质量好"之类的东西。闸门是可验证的条件："测试套件是绿的"、"到测试环境的部
  署成功了"。
- 骨架的形状是架构没说过的，而且没人指出来。没有写下来的偏离，留下的是一份已经不再为
  真的记录，而后面的台阶读的正是那份记录。
- 偏离出现在最后的报告里，而且已经建好了。批准在前：在后面的不是批准，而是通知。
