# ステップ 4 — ゲート付きの骨組み（段の契約）

**区間：** 立ち上げ。
**いつ：** 一度、立ち上げの締めに、サイジングの後、いかなる機能よりも前。ここで初期インフラ
のすべてと、インテグレーションとデプロイの連鎖を作る。
**形式：** 長い一回の送信、最後にあなたの目視承認。
**規模：** ユーザーを持つことになるすべてのプロジェクトで必須。使い捨てのプロトタイプでは
飛ばせる。だがプロトタイプが生き残ったら（常に生き残る）、この段が最初に払うべきものだ。

## 何のためか

機能を持つ前に、システムを**空のまま**起動し、テストし、デプロイさせること。最後にデプロイ
を発見するのは非常に高くつく。私のあるシステムでは立ち上げの一か月後に来て、五つの連続した
保留項目を要した [Ref. 32](../REFERENCIAS.md#ref-32)。骨組みが立ち上げでデプロイされて
いれば、その痛手は機能ゼロの状態で受けていた。

背後にある一般的な考え：**本番への道はプロダクトの一部**であり、最後の手続きではない。
プログラマのマシンで動くがデプロイできないシステムはシステムではない。デモだ。そして道が
機能すると知る唯一の方法は、まだ失うものがないときにそれを辿ることだ。だからこの段で、
後にループが使うすべてを組む：構造を持つリポジトリ、テスト環境、プッシュごとにテスト群を
走らせる継続的インテグレーション、そしてテスト環境への自動デプロイ。

## 1. 必要な文脈

ここに続くのは一般的なリストです。各プロンプトの前にあなたが作り終えていなければならない具体
的なファイルは、その内容と最低限受け入れられる状態とともに、第2節の、それぞれのプロンプトに
先立つ「プロンプトを送る前に」の枠に書いてあります。

- `docs/SIZING.md`（第3段）：選んだ選択肢が骨組みを定める。
- `docs/ARCHITECTURE.md`（第3段）：そこで選ばれたシステムの形——プログラムは一つか複数か、
  どの層に分かれるか、永続化は分割されるか、缶衝を置くか置かないか——が、骨組みが軸ごとに
  守らなければならないものだ。
- 環境の調査：どこで動くか（クラウド、自前のサーバー）、テスト環境と本番環境はあるか、誰が
  アクセスを持つか、何かあるなら今日どうデプロイしているか。
- デプロイ先の認証情報、無料サービスでも。
- プロジェクトの種類：新規、修正、既存のものの進化。

## 2. プロンプト

**最初：**

**プロンプトを送る前に**、次のものが存在していなければなりません。作るのはあなた（または業務
側とあなた）で、エージェントではありません：

- `docs/ENVIRONMENTS_SURVEY.md`：環境の調査、あなたが書きます。システムがどこで動くか（すで
  に持っているサーバー、クラウドのサービス、そのどれか）。テスト環境と本番環境があるか、すで
  に存在するか。誰が何にアクセスできるか。今どうデプロイしているか、何かあるなら（手で、スク
  リプトで、何もない）。プロジェクトの種類（新規、修正、既存のものの発展）。そしてテスト環境
  が持つことになるURLかドメイン、すでに分かっていれば。プロンプトはこれを「the environments
  survey」とパスなしで呼びます。この名前で保存するか、チャットで何という名前かを言ってくださ
  い。
- デプロイ先の資格情報。無料のサービスであっても：作成済みで、あなたが一度試してあり（管理画
  面に入ってみる）、リポジトリの外に保管されていること（あなたのマシンの環境ファイルか、ツー
  ルの秘密の管理場所の中）。エージェントにはそれがどこにあるかを伝えます。チャットに貼っては
  いけません。
- `PROJECT.md`（第2段）と `docs/SIZING.md`、`docs/ARCHITECTURE.md`（第3段）、締められた
  もの：骨組みはそこで選ばれた選択肢と形の上に建てられ、エージェントはそれらを読まなけ
  ればなりません。そして构箉中にどちらかが成り立たないと分かったら、逸脈する前にあなたに
  求めなければなりません。
- 最低限受け入れられる状態：デプロイ先のサービスにあなた自身が入れること、そして調査がどれが
  テスト環境かを述べていること。それがなければ骨組みはあなたのマシンに留まり、段は登れませ
  ん。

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

> [ja]
> システムの骨組みを、機能なしで構築します。`PROJECT.md`、`docs/SIZING.md`、
> `docs/ARCHITECTURE.md`、環境の調査を
> 読んでください。骨組みがテスト環境で動くために必要なもの（アクセス、URL、デプロイ方法）
> があるか評価してください。何か欠けていれば、始める前に私に求めてください。次に構築して
> ください：フォルダ構造。起動するサーバーとUI。通るスモークテスト一つを持つテスト構造。
> プッシュごとにそのテスト群を走らせる継続的インテグレーション。そしてテスト環境へのデプ
> ロイ。ワークフローのゲート（ある段階から次へ進むために何が緑でなければならないか）を
> `docs/GATES.md` に宣言してください。終わったら、テスト環境で動いている空のUIのスクリーン
> ショットを撮って私に見せてください。「ついでに」機能を追加しないでください。私の言語で
> 答えてください。
>
> 骨組みと継続的インテグレーションの連鎖は、`docs/ARCHITECTURE.md` が宣言した形に、軸ごと
> に対応しなければなりません：プログラムは一つか、互いに話す複数か。永続化は一つか複数
> か。どの層に分かれ、それぞれが単独でデプロイされるか。そしてピークを吸收する缶衝を置く
> か置かないか。骨組みを組むのはあなたで、連鎖を組むのもあなたです。だから決まったことに
> 従うのは期待されることであって、好意ではありません。構築中にもっと良い形を見つけた場合、
> あるいはその記録が前提にしている条件が不可能だと分かった場合、独断でも黙ってでも逸脈
> しないでください。逸脈を `docs/ARCHITECTURE.md` に書いてください——記録が何と言っている
> か、代わりに何を構築するか、なぜか、そしてそれがあなたが見つけた改善なのか満たせない
> 前提条件なのか——そして構築する前に私に承認を求めてください。誰も書かなかった逸脈は、
> 真でなくなった記録を残します。そしてその記録は、後に続く段が読むものです。
>
> 私の決定が必要になったら、UX-28（`docs/ANEXO_HEURISTICAS.md`）の四つの部分を、この順で示して聞い
> てください。その問いを必要にしているデータを箇条書きで、それらをつないで問いが見えるようにする五
> 行以内の段落、取りうる答えに番号を振った問いそのもの、そしてあなたの推奨。プロジェクトが `commun
> ication_depth` で宣言した技術的な深さで——`beginner`、`decision_maker`、`technical`——。宣言がなけ
> れば `decision_maker` を使ってください。
>
> 必要なのが決定ではなく何かを知ること——利用者に何が役立つのか、設計がどんな形を取るべきか——であるときは、UX-29（`docs/ANEXO_HEURISTICAS.md`）の四つの要求を伴って、会話として開いて届けてほしい。番号を振った答えの一覧は要らない。その一覧を書くのはまだ分かっていない者だからである。何が分かっていないのか、なぜそれが大事なのかを名指し、一度に一つだけ。その開いた場を、どんな選択肢よりも先に、設計にも残してほしい。そして、設計が言っていない低水準の設計規則を埋める前に、何を推論しようとしているのか、それをどこから取っているのかを言い、私にそれについて自分の規則があるかを訊いてほしい。決めるのか知るのか迷ったときは、その問いを知る側のものとして扱ってほしい。
>
> 何かをどう扱うかを提案する前に、カバー範囲がどこまで必要かを私に訊き、それを `coverage_depth` ——`demo`、`production`、`enterprise` ——に書いてほしい。宣言するのはプロジェクトであり、既定値はなく、宣言がなければ勝手に仮定しないでほしい。その同じ問いの中で、作るものには専門的な知識が要ることと、デモと専門的な製品の違いはまさに外に置く事例だということを言ってほしい。そのうえで、その事柄を深く調べ、UX-31（`docs/ANEXO_HEURISTICAS.md`）の八つの要求を伴って持ってきてほしい。一般的な事例、最も複雑な事例、解を豊かにする小さな事例群、そして機能の枠組みが予測可能にする最も複雑な使い方から出てくる境界事例を、すべての変種を列挙して。それらすべてを解く一つの枠組みを、事例ごとの継ぎ当てではなく。各事例について、どこで調べたのか、あなたの代替案と、それにかかる費用を。そして、私なら加えるのにあなたが見ていない事例があるかという問いを。労力を評価するのはあなたであり、何を中に残し何を外に出すかを選ぶのは私である。外に出したものは、外に置いたものとして書き残される。

何を求めているか：始める前にアクセスがあることを確認すること（それなしには骨組みはエージェ
ントのマシンに留まる）。骨組みとは何かの正確なリスト（構造、起動、一つのテスト、継続的
インテグレーション、テストへのデプロイ）。書かれたゲート。テスト環境の実際のスクリーン
ショット、デプロイされたことの唯一の有効な証拠。そして機能追加の明示的な禁止。モデルは
「ついでに」をやりがちで、それが正確な範囲を壊すからだ。そして第3段が選んだ形との対応。
骨組みを組むのはエージェントで、連鎖もエージェントだ。だから決まったことに従うのは期待
されることであって、好意ではない。逸脈——途中で見つけた改善、あるいは不可能だと分かった
前提条件——は形が住んでいる場所に書かれ、构箉する前に承認を求められる。事後の承認は承認
ではなく、通知だからだ。

**締め：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- エージェントが見せたテスト環境のスクリーンショット、そしてあなた自身のブラウザからのその
  URLへの訪問：同じものが見えなければなりません。システムの最初の人間の視界であり、一つの節
  目です。
- 緑の継続的インテグレーションの実行へのリンク。エージェントに求め、あなたが開いたもの。
- `docs/GATES.md`、読んだもの：各ゲートに検証可能な条件があること。
- 最低限受け入れられる状態：実際のURLで、あなたの目で、空の画面を見たこと。スクリーンショッ
  トしか見ていないなら、承認しないでください。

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

> [ja]
> 骨組みを承認します。`docs/STATUS.md` にテスト環境のURL、テストを実行するコマンド、デプロイ
> するコマンドを記録し、このステップを完了と印してください。その後デプロイを二度目に実行し、
> 二度目の実行が何も変えなかったことを私に見せてください。
>
> 私の決定が必要になったら、UX-28（`docs/ANEXO_HEURISTICAS.md`）の四つの部分を、この順で示して聞い
> てください。その問いを必要にしているデータを箇条書きで、それらをつないで問いが見えるようにする五
> 行以内の段落、取りうる答えに番号を振った問いそのもの、そしてあなたの推奨。プロジェクトが `commun
> ication_depth` で宣言した技術的な深さで——`beginner`、`decision_maker`、`technical`——。宣言がなけ
> れば `decision_maker` を使ってください。
>
> 必要なのが決定ではなく何かを知ること——利用者に何が役立つのか、設計がどんな形を取るべきか——であるときは、UX-29（`docs/ANEXO_HEURISTICAS.md`）の四つの要求を伴って、会話として開いて届けてほしい。番号を振った答えの一覧は要らない。その一覧を書くのはまだ分かっていない者だからである。何が分かっていないのか、なぜそれが大事なのかを名指し、一度に一つだけ。その開いた場を、どんな選択肢よりも先に、設計にも残してほしい。そして、設計が言っていない低水準の設計規則を埋める前に、何を推論しようとしているのか、それをどこから取っているのかを言い、私にそれについて自分の規則があるかを訊いてほしい。決めるのか知るのか迷ったときは、その問いを知る側のものとして扱ってほしい。
>
> 何かをどう扱うかを提案する前に、カバー範囲がどこまで必要かを私に訊き、それを `coverage_depth` ——`demo`、`production`、`enterprise` ——に書いてほしい。宣言するのはプロジェクトであり、既定値はなく、宣言がなければ勝手に仮定しないでほしい。その同じ問いの中で、作るものには専門的な知識が要ることと、デモと専門的な製品の違いはまさに外に置く事例だということを言ってほしい。そのうえで、その事柄を深く調べ、UX-31（`docs/ANEXO_HEURISTICAS.md`）の八つの要求を伴って持ってきてほしい。一般的な事例、最も複雑な事例、解を豊かにする小さな事例群、そして機能の枠組みが予測可能にする最も複雑な使い方から出てくる境界事例を、すべての変種を列挙して。それらすべてを解く一つの枠組みを、事例ごとの継ぎ当てではなく。各事例について、どこで調べたのか、あなたの代替案と、それにかかる費用を。そして、私なら加えるのにあなたが見ていない事例があるかという問いを。労力を評価するのはあなたであり、何を中に残し何を外に出すかを選ぶのは私である。外に出したものは、外に置いたものとして書き残される。

何を求めているか：次のセッションが見つけられる場所に三つのコマンドを残すこと、そしてデプ
ロイが繰り返し可能であることを証明すること（何も壊さずに二度実行する）。その二度目の実行
が、手順が運ではなく手順であることの証明だ。

## 3. 期待される成果物

- 構造を持ち、サーバーと画面が起動するリポジトリ。
- 緑のスモークテストと、継続的インテグレーションで走るテスト群（緑の実行へのリンク付き）。
- 機能するテスト環境へのデプロイ、URL付き、二度実行済み。
- `docs/GATES.md`：ゲートのリスト、それぞれ通過条件付き。
- 逸脈が書かれた `docs/ARCHITECTURE.md`（あった場合）：何と書いてあったか、代わりに何を
  构箉したか、なぜか、そしてあなたの承認。
- テスト環境で動く空のシステムのスクリーンショット。
- 三つのコマンド（実行、テスト、デプロイ）で更新された `docs/STATUS.md`。

## 4. 完全性の検証

- テスト環境のURLを開いて空の画面を見られるか？（あなたがする。エージェントではない。）
- 緑の継続的インテグレーション実行へのリンクはあるか？
- デプロイは二度実行され、二度目は何も壊さなかったか？
- ゲートはそれぞれ検証可能な条件付きで書かれているか？
- 骨組みは第3段が選んだ形に、軸ごとに対応しているか？
- 各逸脈は理由付きで書かれているか。そして构箉する前に、事後ではなく、あなたに承認を
  求めたか？
- 頼んでいない機能があるか？ あるなら、エージェントは正確な範囲に違反した。

## 5. 警告サイン

- 骨組みは「ローカルで動く」がデプロイは「後で見よう」。だめ。デプロイが骨組みだ。
- スクリーンショットがテスト環境ではなくエージェントのマシンのもの。URLを求めること。
- ゲートが「コードの品質が良い」のようなことを言っている。ゲートは検証可能な条件だ：
  「テスト群が緑」「テストへのデプロイが機能した」。
- 骨組みがアーキテクチャの言っていない形をしていて、誰もそれを名指ししていない。書かれな
  かった逸脈は、真でなくなった記録を残す。そしてその記録は、後に続く段が読むものだ。
- 逸脈が最後の報告に、すでに构箉された状態で現れた。承認は前に来る。後では承認ではなく、
  通知だ。
