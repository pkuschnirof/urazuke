# 步骤 18 — 漏洞的扫描与解决，放进链条并带日程（台阶契约）

**阶段：** 上线生产。
**时机：** 在上线生产阶段，第 15 级之后（扫描跑在持续集成里），第一次部署之前：没有任何一个
P0 还开着的时候才提升。之后，在每次 push 时，以及按它自己的日程（每周）跑，哪怕没有 push，因为
新漏洞会在你什么都不改的情况下出现。在遗留系统里，第一次运行是 N3 的一部分（审计的安全维度），
发现的东西带着速度标记进待办队列。
**形式：** 一次长发送用来搭建和运行；之后自动，带一份由你来读的报告。
**规模：** 在任何将会有用户的项目里必需：依赖扫描和密钥扫描不可协商；静态分析和配置基线，按比
例。

## 用途

第 13 级台阶的审计每隔一段时间用新鲜的眼睛看整个系统；这级台阶只看一件事，安全，而且一直看、由
机器看。它们是互补的：审计找需要判断力的东西（一道谁都不该有的管理员入口
[Ref. 40](../REFERENCIAS.md#ref-40)）；扫描找需要恒心的东西（昨天还没有已知漏洞、今天有了的那个依
赖 [Ref. 41](../REFERENCIAS.md#ref-41)）。第一次正式的安全审计让我确信安全是一项周期性的例行，而
不是一张打一次勾的清单 [Ref. 23](../REFERENCIAS.md#ref-23)；这级台阶就是那项例行做成了机器。

还有一条规则我希望写下来：**一次依赖更新就是一次变更**，它和其他任何变更一样要走循环。"升了个
版本把漏洞关掉"而没有回归、没有端到端，是在星期五弄坏生产最常见的方式。

**如果你是初学者。** 一个*漏洞*是一个别人可以用来进来、偷数据，或者让系统做它不该做的事的缺
陷。这级台阶由机器去找的有四类。在*依赖*里：你的系统用的别人的软件组件（有公开的数据库列出哪些
有已知缺陷，用一个 CVE 编号标识）。在*代码*里：*静态分析*不执行代码地读它，寻找危险模式，比如
一次*注入*（用户在表单里写的东西被数据库当成一条命令来解释）。在*历史*里：一个曾经被保存进仓库
的密钥（一个密码、一把钥匙）即使后来被删掉也还在那里。还有在*配置*里：本来不需要却开着的端口、
默认密码、缺失的*安全响应头*（服务器发给浏览器、用来保护它的指令）。

**还有许可，它不是漏洞，却在同一趟里一起走。** 你的系统用到的每一个别人的软件部件，都带着一份许可，说明你可以拿它做什么。有些很宽——拿去用、拿去卖、别来找我们；有些要求你说明用过它；而最苛刻的那种要求：如果你分发自己的程序，就要公开你的全部代码。那个部件不会挂着红牌子来：它通常在依赖树往下三层，是别的部件带进来的，没人挑过它。方法会**把它盘点出来并警告你**——告诉你内部有哪些非宽松的许可，以及它们在你分发的那一天要求你做什么——而接受那个后果、还是换掉那个部件，**由你决定**。你接受哪些许可，这份清单由你声明，因为什么算可以接受，取决于你怎么交付产品：跑在你自己服务器上的系统，和客户装在自己那里的系统，清单不一样。

## 1. 所需上下文

下面这份是通用清单。你在每条提示词之前必须已经做好的具体文件，连同它们的内容和最低状态，在第
2 节里，在每条提示词前面的"发送提示词之前"方框里。

- 持续集成（第 4 和 15 级台阶），扫描在那里跑。
- 环境调研：什么服务器、什么容器、哪些端口，用于配置基线。
- 之前的审计（13，或 N3），以免报告已经知道的东西。
- 你关于什么是 P0 的判断：能让人进来的、能暴露个人数据的、能不经控制就收钱或发送的。
- 你所接受的许可清单，以及你怎么分发产品，因为许可的盘点要对着那份清单去比对，而方法不会替你编一份。

## 2. 提示词

**初始（搭建、运行、提议）：**

**发送提示词之前**，下面这些必须已经存在，而且是你（或业务方和你一起）来做，不是代理：

- 持续集成在每次 push 时都在跑（第 4 和 15 级台阶），而且配额够用：扫描会给每次运行加上几分
  钟；去查一下你还剩多少。
- `docs/ENVIRONMENTS_SURVEY.md`，写着服务器、容器（如果有）、暴露的端口和谁管理域名，好让代理
  知道该套用哪条基线。
- `docs/AUDIT_[日期].md`（第 13 级台阶或 N3），好让它不报告已知的东西。
- 你那两行的 P0 判断准则，填进提示词的空位。对大多数系统来说：能不带凭证就进来的、能暴露个人数
  据的、能不经控制就收钱、发送或删除的。
- 代理对服务器的读访问权，用于配置基线；如果你不给，那一部分就算作未扫描，而且它必须说出来。
- 你所接受的许可清单，写下来，哪怕只有三行。如果还没定，就说出来：报告会把它标成未声明——也就是「没人看过许可」——而不会替你编一份。
- 最低可接受状态：持续集成在跑，你知道配额，而且你写下了什么是 P0。

> We are going to scan this system for vulnerabilities and fix what matters before production.
> Set up, in continuous integration, on every push and also on a weekly schedule: (1) a scan of
> every dependency against the known vulnerability databases; (2) static analysis of the code for
> the common classes of defect (injection, insecure deserialization, path traversal, weak
> cryptography, hard-coded secrets, insecure defaults); (3) a secrets scan over the whole
> repository history; (4) a check of the server and container configuration against a baseline
> (exposed ports, default credentials, permissions, security headers, transport encryption). Run
> all of it now and write `docs/SECURITY_[date].md` with every finding: where, the risk, the
> evidence, the priority (P0 must be fixed now by my criteria: [criteria]; P1 before production;
> P2 when possible), and whether a fix exists (an upgrade, a patch, a configuration change). If a
> part cannot be scanned from where you are, say so and mark it as not scanned; do not pass it as
> clean. Then propose the fixes for every P0 and P1, one pending item each. Do not apply any
> upgrade yet: an upgrade is a change and goes through the full routine.
>
> And in the same pass, inventory the LICENCE of everything this project drags in: every
> dependency, the transitive ones included, with its name, its version and its licence,
> contrasted against the list of licences I accept: [accepted licences]. For every licence
> outside that list, say what it obliges the day I distribute the product -- what would have to
> be published, what would have to be credited, what could not be done -- and not its name
> alone; a licence you could not determine is reported as undetermined and never as permissive.
> If I have not declared the list, report it as not declared instead of assuming one. The
> licences do not block: you inventory and warn, I accept the consequence or replace the piece,
> and whichever I choose gets written down beside its entry with the date.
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
> 我们要在这个系统里扫描漏洞，并在生产之前修掉要紧的那些。在持续集成里搭建，在每次 push
> 时、也按每周日程运行：(1) 对每个依赖在已知漏洞数据库上做扫描；(2) 对代码做静态分析，查
> 常见缺陷类别（注入、不安全的反序列化、路径穿越、弱加密、写死在代码里的密钥、不安全的默
> 认值）；(3) 对整个仓库历史做密钥扫描；(4) 对服务器和容器的配置做一次基线核查（暴露的端
> 口、默认凭据、权限、安全响应头、传输加密）。现在就全部跑一遍，并写出
> `docs/SECURITY_[日期].md`，列出每一项发现：在哪里、风险、证据、优先级（P0 按我的准则必
> 须马上修：[准则]；P1 在生产之前；P2 有条件就修），以及是否存在修复（一次升级、一个补
> 丁、一处配置变更）。如果有一部分从你所在的位置扫描不到，说出来并标为未扫描；不要把它算
> 作干净。然后为每个 P0 和 P1 提议修复，每个一个待办项。先不要应用任何升级：一次升级是一
> 次变更，要走完整的例行。
>
> 并且在同一趟里，把这个项目拖进来的一切东西的许可盘点出来：每一个依赖，也包括别的依赖带进来的，连同它的名字、它的版本和它的许可，对着我所接受的许可清单——[接受的许可]——去比对。对每一个落在那份清单之外的许可，告诉我它在我分发产品那一天要求我做什么——要公开什么、要署名什么、不能做什么——而不只是告诉我它的名字；你判定不出来的许可，要报成判定不明，绝不报成宽松。如果我没有声明那份清单，就把它报成未声明，而不要替我假定一份。许可不阻断：你做盘点并警告，我接受后果或者换掉部件，而我选了什么，会连同日期写在它那一条的旁边。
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

我在要求什么：扫描的各层（依赖、代码、历史里的密钥、配置，以及每一个依赖的许可），放进链条**并带日程**，因为新漏洞不会
等你下一次 push；一份有第 13 级台阶那种形状的报告，带着"未扫描"而不是"干净"的条款；由我给出的
P0 准则；以及不走循环就不许更新的禁令，那是避免星期五出事的东西。

**收尾（修复并变成闸门）：**

**发送提示词之前**，你手边必须有这些：

- `docs/SECURITY_[日期].md`，由你读过，其中两项发现核实过（向它要证据）。
- 填进提示词空位的已批准修复清单；对每次依赖更新，清楚它是一次变更，要跑回归和端到端。
- 最低可接受状态：没有任何一个 P0 没有裁决。

> Fix [list], each as its own pending item, with its test proved red where a test applies (an
> injection that no longer passes, a header that is now present, a secret that is now refused),
> and with the regression suite and the end-to-end suite green after every upgrade. Run the scan
> again and show me it is clean of P0 and P1. Make the scan a gate in `docs/GATES.md`: nothing is
> promoted to production with an open P0, and a new P1 opens a pending item automatically. Record
> the policy, the schedule and what is not covered in `docs/SECURITY.md`.
>
> And write the licence inventory in that same `docs/SECURITY.md`, with my decision beside every
> entry outside my list -- accepted with its consequence, or to be replaced -- with who decided
> and when, and with the schedule on which it is refreshed, because the licence of a dependency
> can change between two versions and an upgrade brings the new one in without anybody looking.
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
> 修复 [清单]，每项作为自己的待办项，在测试适用的地方带上它被证明为红的测试（一次不再通
> 过的注入、一个现在存在的响应头、一个现在会被拒绝的密钥），而且在每次升级之后回归套件和
> 端到端套件都是绿的。重新跑一遍扫描，给我看它在 P0 和 P1 上是干净的。把扫描做成
> `docs/GATES.md` 里的一道闸门：有 P0 开着就不往生产提升，而且一个新的 P1 自动开一个待办
> 项。把策略、日程和没有覆盖到的东西记进 `docs/SECURITY.md`。
>
> 并且把许可的盘点写进同一份 `docs/SECURITY.md`：在每一条落在我清单之外的条目旁边写上我的决定——带着后果接受了，还是要换掉——连同是谁决定的、什么时候决定的，以及它按什么日程重做一遍，因为一个依赖的许可可能在两个版本之间改变，而一次升级会把新的那个带进来，没人看一眼。
>
> 当你需要我做决定时，用 UX-28（`docs/ANEXO_HEURISTICAS.md`）的四个部分来问，并按这个顺序：让这个
> 问题成为必要的数据，列举出来；不超过五行的一段话，把这些数据连起来并让问题显现；问题本身，可能的
> 答案逐一编号；以及你的推荐。用项目在 `communication_depth` 中声明的技术深度来说——`beginner`、`de
> cision_maker` 或 `technical`——；项目没有声明就用 `decision_maker`。
>
> 当你需要的不是一个决定，而是弄清楚一件事——什么对用户有用，设计该取什么形状——时，请带着 UX-29（`docs/ANEXO_HEURISTICAS.md`）的四项要求，以开放的谈话方式来问：不要编号的答案清单，因为那份清单会由还不知道的那个人来写；点出你不知道什么、为什么要紧，一次只问一件事；在设计里也要留出这个开放的空间，在任何选项之前；并且在你补上设计没有说的低层设计规则之前，告诉我你准备推断什么、从哪里得来，并问我对此是否有自己的规则。在做决定跟弄清楚之间有疑问时，把这个问题当作弄清楚的那一类。
>
> 在你提出某件事要怎么处理之前，先问我覆盖要做到多深，并把它写进 `coverage_depth` ——`demo`、`production` 或 `enterprise`：由项目声明，没有默认值，没有声明就不要自己假定一个。在同一个问题里告诉我，所建的东西需要专业知识，而一个演示和一个专业产品的区别，正是那些被留在外面的情形。然后把这件事深入研究，带着 UX-31（`docs/ANEXO_HEURISTICAS.md`）的八项要求拿出来：一般情形、最复杂的情形、让方案更丰富的次要情形，以及由功能框架使其可预见的最复杂使用方式所产生的边界情形，把它们的所有变体都列出来；一个能解决全部情形的框架，而不是一个情形一块补丁；每个情形注明你在哪里研究到它、你的备选方案和它的代价；以及一个提问：是否有我会补上而你没有看到的情形。工作量由你评估；什么留在里面、什么留在外面由我选择，而留在外面的要写明是被留在外面的。

我在要求什么：一项修复一个待办项，在能做到的地方带上第 8 级台阶的红（一个没有测试就修好的漏洞
会在下一次重构时回来）；重跑一遍扫描作为证据；以及变成闸门，那是让这级台阶在没人看的时候仍然活
着的东西。

## 3. 预期结果

- 扫描带着它的全部层，在每次 push 和每周运行。
- 许可的盘点，连同每一个落在你清单之外的许可所施加的义务，以及写在旁边的你的决定。
- `docs/SECURITY_[日期].md`，带发现和未扫描的部分；`docs/SECURITY.md`，带策略、日程、闸门和覆
  盖范围。
- P0 和 P1 都修好了，每个带它的待办项，适用时带它的测试。
- `docs/GATES.md` 里的那道闸门。

## 4. 完整性检验

- 向它要最近一次扫描运行的链接：是绿的吗，是哪一天的？
- 报告说了它**没有**扫描什么吗？
- 每个 P0 都有带证据关闭的待办项，或者带日期开着的待办项吗？
- 让它在一个分支里故意引入一个有已知漏洞的依赖：链条会变红吗？
- 你知道下一次计划的扫描什么时候跑吗？
- 盘点里有没有带上每一个依赖的许可，也包括别的依赖带进来的那些？判定不出来的那些，出现时是「判定不明」而不是「宽松」吗？
- 每一个落在你清单之外的许可，出现时有没有带着它在你分发那天要求你做什么，以及你的决定——带着后果接受了，还是要换掉——连同是谁、在什么时候？

## 5. 警报信号

- 一个存在超过一个月的系统，扫描第一次就干净通过。这几乎从来不是真的：少了一层，或者只扫了分支
  没扫历史。
- 为了"把发现关掉"，在一次提交里更新了十个依赖。那次提交没有前也没有后；它是等着发生的那个星期
  五。
- 扫描有了，但不是闸门：它产出没人读的报告。
- 有一个"被接受"的 P0，没有待办项、没有日期、没有签字。
- 报告说所有许可都是宽松的，却一个也没点名。在真实的依赖树里这几乎不可能是真的：要么没走传递依赖，要么把判定不明的算成了干净的。
- 有一个落在你清单之外的许可被标成「已接受」，而你并没有书面接受过它。
