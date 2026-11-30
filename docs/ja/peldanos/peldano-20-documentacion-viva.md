# ステップ 20 — 生きた文書と、人がAIなしで追えるマニュアル（段の契約）

**区間：** 本番リリース。
**いつ：** ユーザーマニュアルは各機能ブロックとともに、その締めに、新しい画面で育つ。完了の
文書である閉じた保留項目を養分として。三つの完全なマニュアルは本番リリース区間で、第15段の
後に生成し、プログラミングをしない人によるテストは本番への最初のデプロイの前に行う。同じ
コミットのルーチンは運用全体を支配する。
**形式：** ルーチン。加えてマニュアルを生成するときに長い一回の送信。
**規模：** 比例的。小さいシステムは最低限、インフラと復旧のマニュアルが必要。ユーザー向けは
一ページでよい。変わらないもの：構築した人が消えても、別の人が続けられなければならない。

## 何のためか

システムをエージェントなしで、あなたなしで、使い、保守し、復旧できるようにすること。
エージェントがいない日にデプロイできないなら、完成していない。古典的方法では文書は高価で
古びた。ここでは再生成は無料なので、ルールは「同じコミットで」「手で再現可能」になる。その
基準で共済組合のために私が書いたマニュアルが模範だ [Ref. 24](../REFERENCIAS.md#ref-24)。
そして数千行の履歴と化したプロジェクトファイルが反例だ [Ref. 41](../REFERENCIAS.md#ref-41)。

技術者でなくても判断できる、復旧マニュアルの品質基準：**プログラミングをしない信頼できる
人が、午前三時に、システムが落ちてエージェントが接続できない状態で、追えなければならない**。
どこかの手順に「開発者に相談」「場合による」とあれば、その手順は不完全だ。

そしてその試行は**三つのものを書き残す**。何も残さなければ、関門は何も測らずに満たされる
ことになる——飾りの関門を持つ最も安い方法だ。三つとは：端から端までの**測った時間**（人が
いつ始め、いつシステムが再び動いたか）、**つまずいた正確な地点**（マニュアルの手順を、
あなたの言葉ではなくその人の言葉で）、そして**理解できなかったすべての語**。三つとも日付と
試行をした人の名前とともに。そして理解できなかった各語は**保留項目を開く**：マニュアルで
説明するか、システム全体でそのものの名前を変えるかだ。その語の一覧はさらに、第2段のユーザー
用語集の最良の材料であり、第23段の振り返りはそれを変更提案として使う。

これらのマニュアルがなければ、説明のいらない一語で言えば：**持ち主は持ち主ではなく、借主
だ**。システムを持ち、代金を払い、作った人に許可を求めずには入れない。

そして無駄にしてはならない源：閉じた保留項目。それぞれが仕様、決定、証拠、日付を持って
いる。ユーザーマニュアルは最後にゼロから書くのではない。ブロックごとに、閉じた保留項目
から組み立て、変更日誌はそこから直接出てくる。

## 1. 必要な文脈

ここに続くのは一般的なリストです。各プロンプトの前にあなたが作り終えていなければならない具体
的なファイルは、その内容と最低限受け入れられる状態とともに、第2節の、それぞれのプロンプトに
先立つ「プロンプトを送る前に」の枠に書いてあります。

- 各マニュアルの読者は誰か：エンドユーザー、保守する人、インフラを運用する人。事業が知って
  いる。明確でなければエージェントが聞く。
- テスト環境で動くシステム、実際のスクリーンショットを撮るため。
- ブロックの閉じた保留項目、その終了の文書付き（第5段）。
- `docs/DEPLOYMENT.md`（第15段）と `docs/LOCKS.md`（第14段）、入力となるもの。

## 2. プロンプト

**ルーチン（共働の約束に入れる）：**

**プロンプトを送る前に**、次のものが存在していなければなりません。作るのはあなた（または業務
側とあなた）で、エージェントではありません：

- `docs/WORKING_AGREEMENT.md`、ルーチンが入る先。
- システムがどんなマニュアルを持つか、そしてそれぞれが誰のためのものか（最終利用者、保守する
  人、インフラを運用する人）の決定。`PROJECT.md` に書くか、チャットで言うか。「対応するマ
  ニュアル」という言い方が意味を持つようにするためです。
- 最低限受け入れられる状態：マニュアルのリストがあり、それぞれに読み手がいること。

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

> [ja]
> ユーザーが見るもの、オペレータがすること、またはシステムのデプロイ方法を変えるすべての
> 変更は、対応するマニュアルを同じコミットで更新します。各機能ブロックの締めに、そのブロ
> ックで閉じた保留項目の画面とフローを、テスト環境の実際のスクリーンショットとともにユーザー
> マニュアルに追加し、その項目を変更日誌に追加してください。どのマニュアルかわからなければ、
> 聞いてください。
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

何を求めているか：同じコミットのルール、マニュアルを最新に保つ唯一のもの。閉じた保留項目
がマニュアルと変更日誌になる瞬間としてのブロックの締め。そしてどのマニュアルへ行くか明確
でないときの質問。

**マニュアルを生成するために：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- テスト環境で、空ではなく現実的なデータとともに動いているシステム：スクリーンショットはそこ
  から出ます。
- 締めの文書化とともに閉じられた保留項目（第5段）。利用者マニュアルと変更履歴の出どころで
  す。
- `docs/DEPLOYMENT.md`（第15段）と `docs/LOCKS.md`（第14段）。インフラと復旧のマニュアルの材
  料です。
- 業務しか知らないこと、エージェントが尋ねたときのために用意しておくもの：誰が何に責任を持つ
  か、落ちたときどの電話にかけるか、誰がバックアップを取るか、利用者は何語で読むか。
- 最低限受け入れられる状態：テスト環境にデータがあり、午前三時に誰へ電話するかを知っているこ
  と。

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

> [ja]
> 今日テスト環境にあるシステムから三つのマニュアルを生成してください：ユーザーマニュアル
> （画面ごとに、実際のスクリーンショット付き、ユーザーの言語で、専門用語なし）。保守マニュ
> アル（どう構築されているか、すべてがどこにあるか、テスト群の実行方法、モジュールの追加
> 方法）。そしてインフラと復旧のマニュアル（デプロイ方法、ロールバック方法、バックアップの
> 復元方法、落ちたときに何をするか。AIなしで、午前三時に、手でやらなければならない人のため
> に書かれたもの）。どこかの節に事業だけが知ること（誰が何の責任者か、どの電話番号にかける
> か）が必要なら、私に聞いてください。穴を残さず、発明しないでください。各マニュアルは日付
> とシステムのバージョンを持ちます。
>
> そのあと本物の復元試行を走らせ、`docs/RESTORE_DRILL.md`
> に書くこと。まず `acceptable_data_loss_window` を
> 私に尋ねる——どれだけのデータ損失を受け入れるか。決めるのは私で、推測してはいけ
> ない。そして `backup_cadence` をそれに対して対照する。次に、シ
> ステムの複製の上で、本番では決して行わずに、`destroyed_and_restored`
> を記録する。データベースを**破壊し**、バックアップから復元し、表ごとに数え
> た `rows_before` と `rows_after`、そしてスキーマが残
> った移行 `schema_after` を書く。空のデータベースへの復元は証明が
> 少ないので、この試行はまず破壊する。手順を名指す手引きは起きた復元ではない。そし
> て復元する元のバックアップがないなら、段を閉じるのではなく、それを赤として私に言
> うこと。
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
>
> 私の言語で答えてください。

何を求めているか：読者付きの三つのマニュアル。テスト環境の**実際の**スクリーンショット
（絵でも記述でもなく）。復旧マニュアルのための午前三時の基準。文書化に合わせた形の完全性
の条項：事業だけが知ることは質問し、**穴を残さず発明しない**。そして日付とバージョン、
各マニュアルがどのシステムに対応するかわかるように。

## 3. 期待される成果物

- `docs/USER_MANUAL.md`（またはHTML）、埋め込まれた実際のスクリーンショット付き、ブロック
  ごとに育ったもの。
- `docs/MAINTENANCE_MANUAL.md`。
- `docs/INFRASTRUCTURE_AND_RECOVERY_MANUAL.md`：一歩ずつ、人のために。
- `docs/CHANGELOG.md`、閉じた保留項目を養分として。
- それぞれに日付と文書化するシステムのバージョン。
- 画面、運用、デプロイを変えるコミットに：更新されたマニュアル。
- **復旧マニュアルの試行の記録**。四つのものを持つ：した人の日付と名前。端から端までの測った
  時間。つまずいた正確な手順を、その人の言葉で。そして理解できなかった語の一覧。加えて、
  それらの語ごとに開いた保留項目。どこに書くかはあなたの選択——復旧マニュアル自体の末尾で
  足りる——。任意でないのは、それが存在することだ。
- `docs/RESTORE_DRILL.md`：本物の復元試行の受領書。あな
  たが宣言した `acceptable_data_loss_window`、それに
  対して対照した `backup_cadence`、そして**破壊して復元した**
  一回の走行——数えた `rows_before` と `rows_after`、
  そして `schema_after` を伴う。バックアップがないことを正直に書い
  ても、この段は閉じない（CQ-22.3）。

## 4. 完全性の検証

- ユーザーマニュアルを無作為の画面で開くこと：スクリーンショットは今日テスト環境にあるもの
  と一致するか？
- 復旧マニュアルをあなた、またはプログラミングをしない信頼できる人が追えるか？「落ちた」
  の節を読むこと：何をすべきか、順に、コマンド付きで言っているか？
- 画面を変えた最近のコミットを選ぶこと：マニュアルに触れたか？
- 変更日誌には最後のブロックで閉じた各保留項目の項目があるか？
- 「[要記入]」「責任者に相談」のような穴があるか？ そこでエージェントは質問すべきだった。
- 各マニュアルはどのバージョンのシステムに有効か言っているか？
- 復旧マニュアルの試行は記録を残したか：どれだけ時間がかかり、人がどこでつまずき、どの語を
  理解できなかったか、日付と名前付きで？ そしてそれらの語は、一つ一つが保留項目を開いたか？
  記録が「試行はした」とだけ言っているなら、その試行は繰り返せも比べられもしない：関門は紙
  の上で満たされている。

## 5. 警告サイン

- ユーザーマニュアルにもう存在しないバージョンのスクリーンショットがある。一度生成されて
  保守されなかった。同じコミットのルールが約束になかったか、適用されていない。
- 復旧マニュアルが「エージェントとのセッションを開く」で始まる。エージェントが前提条件
  なら、人のためのマニュアルではない。
- 構築者以外の誰も復旧マニュアルを読んだことがない。誰かにテスト環境で追ってもらうこと。
  つまずいた場所が直すべき場所だ。
- 試行はしたが記録されなかった、あるいは「うまくいった」として記録された。それでは、どれ
  だけ時間がかかったかも、どこで失敗しかけたかも誰も言えず、次回はゼロから始まる。
- 記録に、理解されなかった語の一覧が一語もない。時々そうなることはあり、それは本当だ。
  いつもそうなるなら、誰も尋ねなかったという意味だ。
