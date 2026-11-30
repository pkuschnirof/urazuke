# 步骤 14 — 失败即关闭、锁与零静默损害（台阶契约）

**阶段：** 上线生产。
**时机：** 在上线生产阶段，在构建任何收费、发送、批准或删除的功能**之前**；每有一个新的有后
果的动作就复查。新的自动化从演练模式起步，看过它几天的记录后再启用。
**形式：** 对话：代理列出有后果的动作，你确认哪些上锁、上什么锁。
**规模：** 系统一做不可逆的事（收费、发送、删除、批准）就必需。只读的系统可以跳过；在它获得
第一个作用于现实世界的按钮那一刻，这级台阶变成最重要的一级。

## 用途

让系统面对疑问或故障时**不**行动，并且说出来。听起来显而易见，但它是软件默认行为的反面，软件
面对疑问会继续往前走。它避免重复收费、不经人就自动批准、把凭证上传的 `git add -A`，以及删
除客户数据。我在互助会放的锁是范本：带双重保险的紧急按钮、演练模式下的自动批准器、带守卫的
哨兵 [Ref. 28](../REFERENCIAS.md#ref-28)；还有让一次故障只让一行没有按钮、而不是弄坏整个列
表的反射 [Ref. 25](../REFERENCIAS.md#ref-25)。

这个原则有名字，"失败即关闭"，来自物理安防：断电时保持关闭的安全门。反面，"失败即打开"，
是会打开的门。在软件里大多数东西默认是失败即打开：验证失败，代码继续；服务没响应，就当一切
正常。方法反转了默认：**有疑问，就不**。它既适用于系统，也适用于操作系统的代理。

## 1. 所需上下文

下面这份是通用清单。你在每条提示词之前必须已经做好的具体文件，连同它们的内容和最低状态，在第
2 节里，在每条提示词前面的"发送提示词之前"方框里。

- **有后果动作的调研**，以通用方式这么称呼：系统做的哪些事会收费、发送、批准、删除或通知外
  部的人；做两次会怎样；做错会怎样；怎么撤销。业务知道；代理评估清单是否完整并提问。语义
  树有帮助：每个有后果的流程都在那里。
- 代理本身能对系统做哪些动作（如果它是嵌入的）。

## 2. 提示词

**初始：**

**发送提示词之前**，下面这些必须已经存在，而且是你（或业务方和你一起）来做，不是代理：

- `docs/CONSEQUENTIAL_ACTIONS_SURVEY.md`：有真实后果的动作调研，和领域所有者一起写。系统做或
  将要做的事情里，哪些会收钱、发送、批准、删除，或者通知外面的某个人；以及对每个动作：做两次
  会怎么样，做错了会怎么样，怎么撤销，谁应该有权做。语义树里的流程给你一份起始清单：一个一个
  走过去。提示词把它叫作 "the survey of consequential actions"，没有给路径：就用这个名字保存，
  或者在聊天里告诉它在哪儿。
- 如果代理会是嵌入的或驻留的：它自己能对系统做哪些动作，写在同一份调研的单独一节里。
- `docs/SEMANTIC_TREE.md`，保持最新。
- 最低可接受状态：树里每个对世界产生作用的流程都在清单上，并附有它的"做两次会怎么样"。

> We are going to decide which actions of the system need a lock. Read the survey of
> consequential actions, and go through the code looking for everything that charges, sends,
> approves, deletes or notifies outwards. Compare the two lists: if the code has actions the
> survey does not mention, or the other way round, ask me before going on. For every action
> propose: whether it is reversible, which lock it gets (explicit confirmation, double safety,
> dry-run mode, daily limit, a human in the loop), and what the way back is if it goes wrong.
> General rule: on any doubt or failure along the way, the action is NOT executed and the reason
> is logged. Present me the table; I confirm lock by lock.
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
> 我们要决定系统的哪些动作需要锁。读有后果动作的调研，并走遍代码，找出一切收费、发送、批
> 准、删除或向外通知的东西。比较两张清单：如果代码里有调研没提到的动作，或者反过来，在继
> 续之前问我。对每个动作提议：它是否可逆、它上什么锁（显式确认、双重保险、演练模式、每日
> 上限、回路中的人），以及出错时的回退路径是什么。总规则：途中有任何疑问或故障，动作就不
> 执行，并记录原因。把表呈给我；我逐个锁确认。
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

我在要求什么：业务说的和代码做的之间的交叉（没人记得的动作就在那里浮现）；适配这级台阶的完
整性条款：两张清单之间的差异要问，不要自行解决；每个动作的可逆性、锁和回退路径；以及写进提
示词的失败即关闭总规则，让它留在表里和代码里。

**收尾：**

**发送提示词之前**，你手边必须有这些：

- 代理呈上的那张表，和所有者一起一把锁一把锁地读过；对每一行，你的确认或你的修改，写好准备填
  进提示词的 [list]、[X] 和 [Y] 三个空。
- 最低可接受状态：没有哪一行缺裁决。一把没有确认的锁，就是一把不会被实现的锁。

> I confirm locks [list]; change [X] to [Y]. Implement them with one test per lock that proves
> that, under the doubt condition, the action does NOT happen (proved red against the version
> without the lock). Record the final table in `docs/LOCKS.md`. And for any new automation:
> dry-run mode first, logging what it would have done, until I enable it.
>
> Then write `docs/THIRD_PARTY_EXECUTION.md`: the inventory of the third-party code this
> system EXECUTES -- not the code it imports: install scripts that run when a dependency is
> installed, binaries put on the path, permanent background processes, and hooks that run a
> command on an event. For each entry: what it runs, when it runs, the privilege it `runs_as`,
> and MY decision -- accepted, narrowed or rejected, with who and when. Carry `entries_total`
> and `entries_with_a_decision` at the head: an inventory whose entries nobody resolved
> verifies nothing. If an entry runs with more privilege than it needs, say so and ask me.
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
> 我确认锁 [清单]；把 [X] 改为 [Y]。实现它们，每个锁一个测试，证明在疑问条件下动作不发生
> （对没有锁的版本先证红）。把最终的表记录到 `docs/LOCKS.md`。对任何新的自动化：先演练模
> 式，记录它本会做什么，直到我启用它。
>
> 然后写 `docs/THIRD_PARTY_EXECUTION.md`：这个系统
> **执行**的第三方代码的清册——不是它引入的代码：装依赖时会跑的安装脚本、被放
> 进 PATH 的可执行文件、常驻的后台进程，以及在某个事件上跑一条命令的挂钩。每
> 一条都要写：跑什么、什么时候跑、用什么权限跑（`runs_as`），以及**我的
> 决定**——接受、限定还是拒绝，连同是谁、什么时候。把 `entries_total`
> 和 `entries_with_a_decision` 放在最前面：一份没有人
> 解决过其中任何一条的清册，什么也没有验证。如果有一条用了比它需要的更多的权限，说
> 出来并问我。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：每个锁的测试**先证红**（没有锁，动作发生；有锁，不发生），那是第 8 级台阶应用于
安全；最终的表；以及所有新自动化的演练模式规则，那是让你在放手之前看到它本会做什么的东西。

## 3. 预期结果

- `docs/LOCKS.md`：每个有后果的动作一行：它做什么、是否可逆、锁、回退路径、谁批准的、何时。
- 每个锁一个先证红的测试，验证面对疑问时动作不发生。
- 新的自动化从演练模式起步，附"本会做"的记录。
- 如果代理是嵌入的：它的权限写下来（能读什么、能改什么、什么需要批准）。
- `docs/THIRD_PARTY_EXECUTION.md`：系统**执行
  **的第三方代码清册，带 `entries_total`、`entries_with_a_decision`、
  每一条的权限，以及你对每一条的决定。清册存在还不够：关掉这一级的是每一条都有决定
  （CQ-22.4）。
- 那本清册**对着所送达之物**的核验：把读者收到的页面经由网络请求回来，把清册所声明的注入减掉
  之后，再把剩下的字节跟仓库里的字节做对照，并带上最后一次运行的日期。只读仓库的检查，立不起
  「读者在执行什么」这件事（CQ-25）。

## 4. 完整性检验

- 每个收费、发送、批准或删除的动作都在表里吗？想一个不在的，问一问。
- 每个锁有它的红色测试吗？（"没有锁，动作发生；有锁，不发生。"）
- 每个不可逆的动作都写了回退路径吗？没有的话，它需要双重保险。
- 新的自动化从演练模式起步了吗？启用之前你看过"本会做"的记录吗？
- 嵌入的代理尝试权限之外的事会怎样？让它试一下，并给你看日志里的拒绝。
- 每次验证是以什么特权运行的？自称只读的命令，要在没有写权限的情况下运行；而去执行被阻止动
  作的探针，要跑在它的语句落不下来的地方，并且前后都数过状态（CQ-20）。
- 你关于那本清册所断言的，是去问了服务器，还是去问了仓库？把页面经由网络请求回来，减掉清册所
  声明的注入，并要求剩下的东西逐字节就是仓库里的那些。还有，对照是按日程跑的，而不只是在一次
  commit 上跑的吗？送达那一侧加上去的和拿掉的东西，不需要一次 commit 就会变，所以缺失的或过旧
  的运行是红的（CQ-25）。

## 5. 警报信号

- 一个自动化从"不存在"直接到"自动运行"，没有演练模式的时期。
- 日志里没有任何"因疑问未执行动作"的条目。要么系统从不怀疑（不可能），要么它怀疑时照样往
  前走。
- 一个锁可以用一个"用于测试"的参数跳过。那个参数会留在生产里。
