# ステップ 5 — 計画とは保留項目のこと：詳細な仕様はそれぞれの中に住む（段の契約）

**区間：** ループ。
**いつ：** 記録は最初の機能ブロックを開くとき、立ち上げが終わった直後に作る。新しいブロック
はそれぞれ、顧客の依頼を仕様付きの保留項目に変換することから始まる。ルーチンはプロジェクト
全体を通じて毎セッション使う。完了した保留項目の文書化は、閉じるときに同じセッションで書く。
**形式：** 各ブロックを開くとき一回の送信。その後は毎セッションのルーチン。
**規模：** すべてのプロジェクトで必須。他のすべての段を辿れるようにする段だ。番号付きで仕様
のある保留項目なしには、仕様も証拠もぶら下げる場所がない。

## 何のためか

順序とゲートを持つ単一の作業キューを持ち、それがプロジェクトの真実であること。「計画」が
一方に「タスク」が他方にあるのではない。保留項目のリストが計画そのものだ。二週間で追い越
されて陳腐化する長い仕様 [Ref. 17](../REFERENCIAS.md#ref-17) と、なぜやったか誰も知らない
仕事 [Ref. 7](../REFERENCIAS.md#ref-7) を防ぐ。

だがそれ以上のものがあり、それがこの段を単なるタスクリストから区別する。古典的方法には、
システムがすべきことすべてを記述し、完成する前に古びる長い要件仕様書があった。ここでは
その文書が分解される：**詳細な仕様は各保留項目の中に住む**。よく書かれた保留項目が持つ
もの：ぶら下がるセマンティックツリーのノード。顧客の言葉による、それを生むユーザー
ストーリーまたはユースケース。詳細な記述。適用される事業ルール、その決定と日付付き。
入出力データ。影響を受ける画面、プロトタイプがあればそれも。境界ケースと例外。「前提、
もし、ならば」の形の受け入れ基準。そしてどう検証するか。保留項目の総和がシステムの仕様で
あり、トレーサビリティ（要件 → 保留項目 → テスト → コミット）は別のマトリクスではない。
保留項目そのものだ。

そして三つ目、円環を閉じるもの：**閉じた保留項目は文書である**。保留項目が閉じるとき、
消されも空のまま保管されもしない。その仕様、それを生んだ決定、閉じたときの証拠（赤と緑の
数字、スクリーンショット、計測した数字）、コミット、日付とともに残る。閉じた保留項目の
キューはシステムの機能的な履歴だ：何を、なぜ、いつ構築し、どうテストしたか。そこから変更
日誌、マニュアルの新しい節、そして六か月後の「なぜシステムはこうするのか？」への答えが
出てくる。

そして 2026-11-29 から、このステップはもう一つの作品を書く。それはそれまでのすべてを数えられるものに変える
**仕様の表**である。これは機能の一覧ではない。システムが満たさなければならないことについてのあらゆる言明
——支えるボリューム、意図された応答時間、一般的な場合の設計条件、個別事例の設計条件、境界事例の設計条件、
作らなければならない部品——が、区分（機能的か非機能的か）と、それを覆うテストと、それが失敗するのを見た
赤とともに、一行として入る。それは `docs/PROFILE_MATRIX.md` に住む。附属文書 H のマトリクスが育ったもので
ある。そして仕様の文書——`docs/SPEC.md`——は、**その表の横ではなく、その表から書かれる**。こうして同じ真実
の三つめの写しは生まれない。それこそ、このステップが存在して避けようとしていることである。セルを埋めるの
は一つのステップではなく、各セルが誰のものかを言う。言明とその区分はここ、赤は 8、変異体は 9、測られた数
値は 19 である（附属文書 H、CQ-28 と CQ-29）。

## 1. 必要な文脈

ここに続くのは一般的なリストです。各プロンプトの前にあなたが作り終えていなければならない具体
的なファイルは、その内容と最低限受け入れられる状態とともに、第2節の、それぞれのプロンプトに
先立つ「プロンプトを送る前に」の枠に書いてあります。

- ブロックに対する顧客の依頼、散文で、顧客が言う通りに、その曖昧さとともに。取り込みで
  ユースケースやユーザーストーリーを作ったならなお良い。それらはブロックの自然な単位だ。
- セマンティックツリー（第2段）、各保留項目をそのノードにぶら下げるため。
- 監査と人間によるテストの発見、既にあれば。
- `PROJECT.md` と `docs/STATUS.md`。
- ステップ 3 ですでに宣言した言明——ボリューム、ハードウェアの外枠、意図された応答時間——。表がここで生ま
  れた時点で、それらは仕様の表の行として入るからである。

## 2. プロンプト

**ブロックを開くために：**

**プロンプトを送る前に**、次のものが存在していなければなりません。作るのはあなた（または業務
側とあなた）で、エージェントではありません：

- このブロックに対する顧客の依頼。散文で、顧客が言う通りに、その曖昧さとともに書いたもの。
  `docs/INITIAL_SURVEY.md` のブロック名の見出しの下か、独自のファイル（たとえば
  `docs/blocks/BLOCK_01_REQUEST.md`）に置きます。プロンプトは「the client's request for
  this block」とパスなしで呼ぶので、チャットでどこにあるかを言ってください。取り込みでユース
  ケースやユーザーストーリーを書いたなら、それもそこへ。ブロックの自然な単位です。オーナーが
  優先順位をくれたなら、それも。あなたが「改善」してはいけません。曖昧さは、エージェントが質
  問すべきものです。
- `docs/SEMANTIC_TREE.md`（第2段）、最新のもの：各保留項目はそこのノードにぶら下がります。
- `PROJECT.md` と `docs/STATUS.md`（第2段）、最新のもの。
- 監査（第13段）や人間によるテスト（前のブロックの締めでの人間の視界）があったなら：その発見
  を、`docs/AUDIT_[日付].md` か生きた状態に書き留めて。このブロックの保留項目の候補だからで
  す。
- ステップ 3 がすでに走っているなら、`docs/SIZING.md` と `docs/ARCHITECTURE.md` を手元に。そこで宣言した
  ものが仕様の表の行になり、二度は訊かれないからである。
- 最低限受け入れられる状態：ブロックの依頼が顧客の言葉で書かれていて、木にそのブロックのノー
  ドがあるか、依頼からどれが足りないかが見えること。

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

> [ja]
> このブロックでやるべきことすべてを、それぞれ完全な仕様を持つ番号付きの保留項目に変換
> します。`PROJECT.md`、`docs/SEMANTIC_TREE.md`、このブロックに対する顧客の依頼、そして
> `docs/STATUS.md` にあるものを読んでください。依頼が検証可能な保留項目を書けないほど
> どこかで曖昧なら、私に聞いてください。推測で解決しないでください。次に `docs/PENDING.md`
> を作成または拡張し、やるべきこと一つにつき一項目、それぞれに：番号（PND-001から）。一行の
> タイトル。ぶら下がるセマンティックツリーのノード。顧客の言葉による、それを生むユーザー
> ストーリーまたはユースケース。詳細な記述。適用される事業ルール、それぞれ決定と日付付き、
> または「ルール欠落、質問済み」と印して。入出力データ。影響を受ける画面。境界ケースと例外。
> 「前提、もし、ならば」の形の受け入れ基準。完了をどう検証するか。そして状態。項目が必要と
> するノードが木に存在しなければ、提案して印してください。私が与えた優先順位で項目を並べて
> ください。与えていなければ、順序を提案してその理由を教えてください。私の言語で答えて
> ください。
>
> このブロックは付録Hの掛け金も担います。画面に触れる保留項目はすべて、
> `docs/PENDING.md` に次を宣言してください：属する収束グループ（付録
> H、B1）、その機能を持つプロファイル、影響を受けるプロファイルごとの受け入れ基準。
> 受け入れ基準は「プロファイルXを与えられたとき、この人はYができ、Zはできない」とい
> う形で書きます。さらに `docs/PROFILE_MATRIX.md` に行を追加
> または更新してください：機能、そのグループ、そのプロファイル、その入り口の経路です。
> どのテストがそれを覆うかを言う列は、ここでは空のままにして、テストが存在するステップ 8
> で埋めます。
> その行のないまま画面に触れる項目は、計画されていないものとして扱います。行はここで書
> き、後でコードの中で発明しません。カタログは
> `docs/ANEXO_HEURISTICAS.md` にあります：引用し、繰り返さ
> ないでください。
>
> そして `docs/PROFILE_MATRIX.md` は機能より多くを載せる。システムが**満たさなければならない**ことについ
> てのあらゆる言明が、その区分——`functional` または `non_functional`——とともにそこに行を得る。支えるボ
> リューム、意図された応答時間、一般的な場合の設計条件、個別事例と境界事例の設計条件、そして作らなければ
> ならない部品である。私がステップ 3 で宣言したものはここで入る。それ以前には表が存在しなかったからだ。各
> 行は、それを覆うテスト、そのテストが失敗するのをどう見たか、そしてどのステップが各セルを埋めるかを言う。
> 言明とその区分はここ、赤は 8、変異体は 9、測られた数値は 19 である。担当のステップで空のセルはペンディン
> グを閉じない。そのステップより前に空であるのは問題ない。`docs/SPEC.md` はその表**から**書き、決して横に
> は書かず、表を動かしたのと同じペンディングで更新してほしい。そして言明がいくつあるかは書かず、行から導
> 出してほしい。さらにブロックが閉じる前に、言明ごとに、どれが表に届き、どれが散文に残ったかを私に言って
> ほしい（附属文書 H、CQ-28、CQ-29）。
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

何を求めているか：依頼を検証可能な項目に変換し、**依頼が検証可能な項目を書けるほど十分で
ないときは質問する**こと（曖昧さは選ぶのではなく質問して解決する）。各保留項目の完全な
仕様、フィールドごとに、それは古典的な要件工学を小さな単位に分解したものだ。ぶら下がる木
のノード、範囲外の保留項目を検知できるようにするもの。決定付きか欠落と印された事業ルール、
第6段との結び付け。古典的な形の受け入れ基準、第8段のエンドツーエンドテストの台本。そして
理由付きの提案された順序、あなたが確認または変更するため。

**毎セッションのルーチン（共働の約束に入れる）：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- `docs/PENDING.md`。ブロックが仕様化されていて、あなたが顧客になったつもりで保留項目を一つ
  ずつ読み、訂正をすでに済ませてあるもの（この段で最も重要な作業であり、最も飛ばしたくなる作
  業です）。
- `docs/WORKING_AGREEMENT.md`（第1段）、このルーチンが加わる先。
- 最低限受け入れられる状態：一行の仕様しか持たない保留項目が一つもないこと。あるなら、構築を
  始めないでください。先に完成させてもらってください。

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

> [ja]
> コードに触れる前に `docs/PENDING.md` を開き、どの項目をなぜ取るかを私に告げ、その仕様を
> 読み直してください。すべてのコミットはその保留項目を引用します。保留項目は書かれた証拠
> （赤と緑のテストの数、スクリーンショット、計測した数字）で閉じ、決して「完了」では閉じ
> ません。閉じるときは、完全な仕様とともに記録に残し、追加してください：証拠、コミット、
> 日付、そして途中で取られた決定。その記録が構築したものの文書です。途中でリストにない
> ものを見つけたら、仕様付きの新しい保留項目として追加してください。やらないでください。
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

何を求めているか：毎セッションの規律：何を取るかを告げて仕様を読み直す（エージェントは
記憶なしに始まり、仕様が保留項目についての記憶だ）、各コミットで保留項目を引用する、証拠で
閉じる、**完了した保留項目を同じ記録に文書化する**、そしてリスト外に現れたものは**やらずに
記す**。最後の条項が、モデルが「他に何か見つけた」ときに正確な範囲を守るものだ。

## 3. 期待される成果物

`docs/PENDING.md`（またはあなたのプロジェクトが使うツール）、保留項目ごとに：

- 番号、タイトル、状態（開 / 進行中 / 閉）、開始日と終了日。
- セマンティックツリーのノード。
- 顧客の言葉による、起源のストーリーまたはユースケース。
- 詳細な仕様：記述、決定と日付付きの事業ルール、データ、画面、境界ケース、受け入れ基準、
  どう検証するか。
- 閉じるとき：証拠、コミット、日付、途中で取られた決定。
- `docs/PROFILE_MATRIX.md`。遵守の言明ごとに一行。その区分、それを覆うテスト、どのように失敗するのを見た
  か、そしてどのステップが各セルを埋めるかとともに。
- `docs/SPEC.md`。仕様の文書。その表から書かれ、表を動かしたのと同じペンディングで更新される。

そして共働の約束の中のルーチン。

## 4. 完全性の検証

- 無作為に選んだ保留項目の仕様を、顧客になったつもりで読むこと：あなたが頼んだことを、
  あなたの元の言葉で記述しているか？ 受け入れ基準は、あなたが「よし」と言うために使うもの
  か？ あなたが知っていて載っていない境界ケースはあるか？
- 各保留項目は木のノードからぶら下がっているか？ 見覚えのないノードにぶら下がっているもの
  はあるか？
- 各保留項目はどう検証するかを言っているか？ 検証のない保留項目は閉じられない。
- 「欠落、質問済み」と印されたのに、あなたに聞かれていない事業ルールがあるか？
- 証拠もコミットもなしに「閉じた」保留項目があるか？ あるなら再び開くこと。閉じたものは
  その仕様と終了の文書を保持しているか？
- 無作為に三つのコミットを取ること：保留項目を引用しているか？
- 保留項目のないものがコードに現れたか？ そこでエージェントは範囲を外れた。
- 機能ではない言明——応答時間、ボリューム——を一つ取る。区分つきの行があるか。ペンディングの散文の中に住ん
  でいて表にないなら、数えることも対照することもできない。
- `docs/SPEC.md` は表と同じことを言っているか。一方にあって他方にない言明は指摘であり、いくつあるかの数は
  書かれない。行から導出される。

## 5. 警告サイン

- ある保留項目が三セッション以上「進行中」。三つの保留項目であるか、誰も取らなかった決定で
  詰まっているか（第6段）。
- 一日に閉じた保留項目がその日のコミットより多い。証拠なしに閉じられている。
- 仕様が一行。エージェントは形式のために書いたのであって、その上に構築するためではない。
  構築の時点で足りないものを発明する。
- リストに五十以上の開いた保留項目がある。計画ではなく不安の目録だ。優先順位を付けて
  保管すること。
- 誰かがシステムがなぜあることをするのか聞き、答えがどの閉じた保留項目にもない。完了の
  文書が書かれていない。
