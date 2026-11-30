# 步骤 7 — 构建之前先测量，用一把自己也要被验证的量具（台阶契约）

**阶段：** 循环。
**时机：** 每当一个待办项依赖一个数字或一个原因假设时，在构建**之前**。在启动阶段，容量估算
是第一个案例。在小项目里，"测量"就是用一条命令数一数，并把数字连日期记下来。
**形式：** 每次测量一次发送；当假设是你的时，有时是一次对话。
**规模：** 按比例。棘轮和查询预算是给有数据量的系统的。不随规模改变的是：没有一个决定什么
的数字出自印象。

## 用途

让每个喂给决定的数字都出自一个带测试的程序，而不是文本搜索、印象，或者"我觉得大概一百
个"。并让量具本身被审计，因为量具会撒谎：我的一把量具在计数器为零时看不见 84 次调用，另一
把说 27 而其实是 44 [Ref. 35](../REFERENCIAS.md#ref-35)、[Ref. 36](../REFERENCIAS.md#ref-36)。
我在那之后写下的五条规则是：带守卫的量具；仪器不存在就构建它；双向审计；近似的要标出来；执
行者验证规划者的数字。

这是我最晚形式化的一级台阶，原因值得一说：我以为"动手前先测量"这么基本的工程常识，模型会
自己应用。它不会。模型非常善于产出带数字的断言（"那种循环大约有 120 个"），而那些断言在测过
和估过的时候听起来一模一样。你没法靠语气分辨。唯一的办法是要求仪器："你用什么测的？给我看
命令。"没有命令，那就是印象，不管它有几位小数。这些规则是我在会话中纠正代理时强制推行的，
在它们成为教义之前 [Ref. 45](../REFERENCIAS.md#ref-45)。

## 1. 所需上下文

下面这份是通用清单。你在每条提示词之前必须已经做好的具体文件，连同它们的内容和最低状态，在第
2 节里，在每条提示词前面的"发送提示词之前"方框里。

- 假设，你的或代理的："我觉得问题是 X"、"应该有一百来个"。
- 对要测量之物的访问权：代码、只读的数据库、日志。
- 仓库里已有的量具，如果有。

## 2. 提示词

**初始：**

**发送提示词之前**，下面这些必须已经存在，而且是你（或业务方和你一起）来做，不是代理：

- 假设，写成一句话，你的或者取自代理的："我觉得日程表对它显示的每个预约都查一次数据库"、"大
  概有一百个循环吧"。它填进提示词的 [X] 空里，要测量的量填进另一个空。
- 对要测量的东西的访问权：代码（它已经有了）；如果测的是真实数据，数据库的只读权限，连接串放
  在仓库之外，变量名在聊天里说；日志，连同它的路径。
- 仓库里已经存在的量具，如果有的话，把它们的名字说出来，好让代理复用而不是另造一个。
- 一个用来测试量具的已知案例：一种你事先就知道答案的情形（"零个预约时，它必须恰好数出那两次
  基础查询"）。如果你想不出来，让代理提一个，但由你来验证：一把用它自己发明的案例验证过的量
  具，等于没验证。
- 最低可接受状态：假设一句话装得下，而且有一个已知案例可以用来检验这件仪器。

> Before building anything, we are going to measure. The hypothesis is: [X]. Write a meter (a
> script that lives in the repository) that measures [the quantity], and a test for the meter
> that checks it against a known case where the answer is known in advance. If measuring
> requires access or data you lack, ask me; do not approximate silently. If some part can only
> be approximated, mark it as approximate and tell me the margin. Run the meter, show me the
> number together with the command that produces it, and audit it in both directions: from the
> code to the measurement (is everything that should be counted, counted?) and from the
> measurement to the code (does everything counted actually exist?). Only then propose what to
> build.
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
> 在构建任何东西之前，我们要先测量。假设是：[X]。写一把量具（一个活在仓库里的脚本）来测
> 量 [那个数量]，再写一个量具的测试，对一个事先知道答案的已知案例检验它。如果测量需要你没
> 有的访问权或数据，问我；不要悄悄近似。如果某部分只能近似，标为近似并告诉我误差范围。运
> 行量具，把数字连同产生它的命令给我看，并双向审计它：从代码到测量（该数的都数了吗？）和
> 从测量到代码（数到的都真的存在吗？）。只有那时才提议要构建什么。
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

我在要求什么，逐条：量具**在仓库里**（不是一条会丢的零散命令）；对已知案例的**量具测试**
（守卫）；适配测量的完整性条款（索要访问权，不悄悄近似）；把近似的标出来并附误差范围；数字
**连同产生它的命令**，让你能运行；双向审计，那是揭穿我那两把撒谎量具的东西；以及顺序：先测
量，再提议。

**当有预算时：**

**发送提示词之前**，你手边必须有这些：

- 测出来的那个数字，是你自己用代理给的命令跑出来的，而且跑出来的结果一样。如果你没跑过，就别
  在它上面定预算。
- 你愿意给的余量，由你决定：比测出来的多一点，不是"以防万一"翻一倍。
- 最低可接受状态：量具是你自己跑的。

> Set the budget for [queries / loops / time] on this path at the measured value plus a small
> margin, and protect it with a test that fails if it is exceeded. Tell me the number and the
> margin.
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
> 把这条路径上 [查询 / 循环 / 时间] 的预算定在测得的值加一个小余量，并用一个超过就失败的测
> 试保护它。告诉我数字和余量。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：预算是测得的值加一点点，不是一个整数，并且有一个超过就失败的测试。这样一次性
能退化会出现在测试套件里，而不是生产里 [Ref. 37](../REFERENCIAS.md#ref-37)。

**当规划者给了数字时（规则五）：**

**发送提示词之前**，你手边必须有这些：

- 代理的一份计划，里面带着数字（"有 121 个循环"、"是 27 次查询"），就摆在对话里。
- 测量那个量的量具，已经存在（这级台阶的初始提示词）。如果那个数字没有对应的量具，先发初始提
  示词，再发这条。
- 最低可接受状态：计划里的每个数字，你都知道用哪把量具去核。

> Before executing the plan, verify every number the plan asserts with the meter. If any does
> not match, stop and tell me; do not execute on a wrong number.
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
> 在执行计划之前，用量具验证计划断言的每一个数字。如果有任何一个不符，停下来告诉我；不要
> 在错误的数字上执行。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：执行者不信任规划者的数字，哪怕是同一个模型在另一次会话里。在我的案例中，计划
的四条断言有三条是错的；有仪器的地方，数字是精确的。

## 3. 预期结果

- 仓库里的量具（`tools/measure_*.py`、`scripts/meter-*.mjs` 或类似），附其测试。
- 数字，附产生它的命令和日期。
- 双向审计，写成两三行。
- 近似的标为近似，附误差范围。
- 如果有预算：值、余量，以及保护它的测试。
- 提交里："measured: [number] with [meter]"。

## 4. 完整性检验

- 你自己能运行量具的命令并得到同样的数字吗？（你来运行；不需要理解它，只需要执行。）
- 量具有测试吗？对哪个已知案例？
- 报告里有没有哪个数字背后没有量具？问它从哪里来。
- 近似的标出来了吗？
- 如果计划带了数字，代理在执行之前验证了它们，并告诉你哪些不符吗？

## 5. 警报信号

- 一个数字在两份报告之间变了，而代码没变。两份中有一份没测。
- 量具得零。几乎从来不是零；几乎总是量具没看见某样东西。
- 代理提议"边测边建"以节省时间。顺序就是方法：先数字，后计划。
