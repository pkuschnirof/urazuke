# ステップ 22 — エラーの監視と周期報告：保留項目のないエラーは一つもない（段の契約）

**区間：** 運用。
**いつ：** 運用のフェーズで、最初のデプロイとともに、第21段とともに、第16段の記録の上に
組み立てる。それ以降は独りで走り、その場の警報とオーナーと読む周期報告とともに。新しいエラーは
それぞれ修正の保留項目としてループに入り、それを再現する赤のテストとともに閉じられる。レガ
シーでは最初の読みが基準線だ：初日に既に存在していたエラーは速度の印とともに保留項目になり、
なぜ許容するのかいつまで許容するのかを言う保留項目なしに「既知」のまま残るものは一つもない。
**形式：** 組み立てるのに一回の送信。その後は周期的なルーチン。
**規模：** 利用者のいるすべてのプロジェクトで必須：中央での捕捉と報告は交渉の対象ではない。
その場の警報は比例的。

## 何のためか

本番のシステムは、どの利用者も報告しないエラーを生む：白い画面を見てもう一度やり直した人のも
の、失敗して誰も見ていない夜のジョブのもの、エラーを返したのにコードが飲み込んだ外部呼び出し
のもの。それらを捕まえなければ、多すぎるようになるまで存在しない。この段は第21段の相方だ：あ
ちらは性能を見張り、こちらはエラーを見張り、二つとも同じ場所、ループに、修正の保留項目として
終わる。根底のルールは二つ。**保留項目のないエラーは一つもない**：新しいエラーは一つ開き、進
化・修正の道の修正モードが求めるように、それを再現する赤のテストとともに閉じられる。そして、
なぜ許容するのかいつまで許容するのかを言う保留項目なしに**「既知のエラー」は存在しない**。
「あのエラーはずっとあった」はシステムが腐る合図の一言だ。成功として報告された認証エラー
[Ref. 43](../REFERENCIAS.md#ref-43) と、根本原因までの四往復 [Ref. 22](../REFERENCIAS.md#ref-22)
が二つの先例だ。前者は機械で捕捉しなければエラーが隠れることの、後者は再現のないエラーは何度
も直されることの。

**初心者の方へ。** *エラー*とは、システムがしようとしてできなかったことすべてです：読み込ま
れなかった画面、途中で切れた夜のジョブ、失敗した別のサービスへの呼び出し。*処理されない例外*
とは、コードが予期しておらず、していたことを中断させるエラーです。エラーを*捕捉する*とは、そ
のすべてのデータ（いつ、どのバージョンで、どの識別子で、*スタック*、つまり失敗までのプログラ
ムの手順のリスト）とともに、利用者の画面の中で失われるままにせず、一つの中央の場所に保存する
ことです。*まとめる*とは、同じエラーが起きた千回を、カウンタ付きの一項目にすることです。そし
て*フローごとのエラー率*とは、誰かが予約を登録した百回のうち、何回が失敗したかです。

## 1. 必要な文脈

ここに続くのは一般的なリストです。各プロンプトの前にあなたが作り終えていなければならない具体
的なファイルは、その内容と最低限受け入れられる状態とともに、第2節の、それぞれのプロンプトに
先立つ「プロンプトを送る前に」の枠に書いてあります。

- 可観測性（16）：エラーは相関識別子、バージョン、アクターとともに届く。
- 錠の表（14）：帰結のある行動の中のエラーはその場の警報。
- デプロイされた本番（15）、捕捉に利用者のブラウザも含めて。
- 警報の経路と報告のサイクル、第21段と共有するもの。

## 2. プロンプト

**最初（組み立てて実証する）：**

**プロンプトを送る前に**、次のものが存在していなければなりません。作るのはあなた（または業務
側とあなた）で、エージェントではありません：

- `docs/OBSERVABILITY.md`（16）、締められたもの：エラーは識別子、バージョン、環境、アクター
  とともに出なければなりません。
- `docs/LOCKS.md`（14）：帰結のある行動のリスト。そのエラーはその場の警報になります。
- 経路と報告のサイクル、第21段と同じもの、オーナーと決めたもの。そして、既知のエラーについて
  時間あたり何回の発生から警報がほしいか、プロンプトの空欄のために。
- エラーをどこにどれだけの期間保存するか（記録と同じ場所、またはエラー捕捉のサービス）、あな
  たが決めたもの、個人データを含まないというルールとともに。
- 最低限受け入れられる状態：エラーがもう識別子とともに出ていること（16）、そしてそれを読む人
  のいる経路があること。

> We are going to make sure that no error in production goes unseen. Using the records of step 16,
> set up: (1) centralized capture of every error and unhandled exception in the backend, in the jobs
> and in the user's browser, with the correlation id, the version, the environment, the actor (never
> personal data) and the stack; (2) grouping of errors by cause, so that one defect is one entry,
> with its count, first and last occurrence, versions affected and the flows it touches; (3) alerts
> to [channel] for every new error type, for a known error that crosses [N] occurrences per hour,
> and for any error inside a consequential action of `docs/LOCKS.md`; (4) a cyclic report, [weekly],
> generated automatically, with: new errors, recurring errors and their trend, the errors fixed in
> the period with their pending item, the error rate per flow against the previous period, and what
> you propose for each open one; (5) the rule that every new error type opens a corrective pending
> item, closed with the test that reproduces it in red, and that there is no "known error" without a
> pending item that says why it is tolerated and until when. Show me one error provoked on purpose
> in the test environment, in the browser, followed by its id to the backend record, the alert and
> the report. Tag every captured error with its source, and keep the errors of the tools that watch
> the system (the panel, the resident agent, the monitoring itself) apart from the errors of the
> system: the report lists them in a separate section, and only the system's errors open pending
> items. Document it in `docs/MONITORING.md`.
>
> And prove `error_reconstructed` in that same document: take ONE real error, follow it from
> where it was thrown to its line in the register, and show me the same trace on both sides.
> Counting errors is not seeing them: a counter of 5xx counts while the collector discards the
> line for not having the expected shape, and then the figure is a count over something nobody
> could look at.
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
> 本番のどんなエラーも見られないまま過ぎないようにします。第16段の記録を使って、次を組み立て
> てください：(1) バックエンド、ジョブ、そして利用者のブラウザにおける、すべてのエラーと処理
> されない例外の中央での捕捉。相関識別子、バージョン、環境、アクター（決して個人データではな
> く）、スタックとともに。(2) 原因によるエラーのまとめ。一つの欠陥が一つの項目になるように。
> その件数、最初と最後の発生、影響を受けたバージョン、触れるフローとともに。(3) [経路]への警
> 報：新しい種類のエラーごとに、時間あたり[N]回の発生を超えた既知のエラーについて、そして
> `docs/LOCKS.md` の帰結のある行動の中のあらゆるエラーについて。(4) 周期報告、[週次]、自動で
> 生成され、次を含むもの：新しいエラー、繰り返すエラーとその傾向、その期間に直されたエラーと
> その保留項目、前の期間に対するフローごとのエラー率、そして開いているものそれぞれについてあ
> なたが提案すること。(5) 新しい種類のエラーはそれぞれ修正の保留項目を開き、それを再現する赤
> のテストとともに閉じられるというルール。そして、なぜ許容されなぜいつまでかを言う保留項目の
> ない「既知のエラー」は存在しないというルール。テスト環境でブラウザにわざと引き起こしたエ
> ラーを一つ、その識別子によってバックエンドの記録、警報、報告まで追って見せてください。捕捉
> したすべてのエラーに発生源を付け、システムを観測する道具（パネル、常駐エージェント、監視そ
> のもの）のエラーをシステムのエラーと分けて保管してください。レポートはそれらを別の節に列挙
> し、保留項目を開くのはシステムのエラーだけです。`docs/MONITORING.md` に文書化してください。
>
> そして同じ文書で `error_reconstructed` を証明すること。**
> 一つ**の実際の誤りを取り、投げられた場所から記録簿の行まで追い、両側で同じトレ
> ースを見せる。誤りを数えることは、それを見ることではない。5xx の計数器は数え
> る一方で、収集器は期待した形をしていないという理由でその行を捨てる。そうなると、
> その数字は誰も見られなかったものについての数えである。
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

**道具のエラーはシステムのエラーではない。** 集中捕捉は発生源で分けます。システムのエラーと、それを観測する道具（パネル、常駐エージェント、監視そのもの）のエラーは別の発生源で保管し、レポートは別々の節に列挙し、保留項目を開くのはシステムのエラーだけです。練習 Turnera では、最初の周期レポートが六つの「バグ」を開きましたが、それは Forge のパネルが停止中のサーバーと話していただけでした。（決定 D-038。）

何を求めているか：エラーが隠れる三つの場所での捕捉（バックエンド、ジョブ、ブラウザ）、追える
ように第16段の識別子とともに。まとめ、それがなければ報告は一万行のリストだ。重要な三つの警報
（新しいもの、増えている繰り返すもの、帰結のあるもの）。フローごとの率を持つ報告、それがオー
ナーの理解する数字だ。二つのルール。そしてブラウザから報告までの、エンドツーエンドの実証。

**各サイクルのルーチン（共働の約束に入る）：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- 生成されたばかりのエラーの周期報告、あなたが読んだもの。
- 繰り返すものに保留項目があることを検証するために手元に置く `docs/PENDING.md`。
- 最低限受け入れられる状態：プロンプトを貼る前にあなたが報告を読んだこと。

> With every cyclic error report: go through it with me; open the corrective pending items for
> the new errors, each with the way to reproduce it; confirm that every recurring error has a
> pending item or a written reason with a date; and tell me which errors disappeared and why,
> with the commit that fixed each one. An error that disappeared without a fix is not solved: it
> is hiding, and it stays in the report until its cause is known.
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
> エラーの周期報告のたびに：私と一緒に見ていってください。新しいエラーの修正の保留項目を、そ
> れぞれ再現の仕方とともに開いてください。繰り返す各エラーに保留項目か日付付きの書かれた理由
> があることを確認してください。そしてどのエラーが消えたか、なぜかを、それぞれを直したコミッ
> トとともに言ってください。修正なしに消えたエラーは解決していません：隠れているのであり、そ
> の原因がわかるまで報告に残ります。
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

何を求めているか：サイクルの規律と、消えるエラーのルール。最も直観に反し、最も価値のあるもの
だ：独りで去ったエラーは独りで戻ってくる。

## 3. 期待される成果物

- バックエンド、ジョブ、ブラウザでのエラーの中央での捕捉、原因でまとめられ、個人データなし
  で。
- 新しいエラー、増えている繰り返すエラー、帰結のあるエラーによる警報。
- フローごとのエラー率を持つ周期報告。
- `docs/MONITORING.md` の完成（第21段とともに）。約束の中のルーチン。
- 開いている各エラーに一つの保留項目。保留項目のない「既知」は一つもない。
- `docs/MONITORING.md` に：`error_reconstructed`。
  つまり、実際の誤りを投げられた場所から記録簿の行まで追い、両側で同じトレースを示
  したもの。誤りを数えることは、それを見ることではない（CQ-19.2）。

## 4. 完全性の検証

- テストでブラウザにあなた自身がエラーを引き起こすこと（失敗するとわかっている行動）：あなた
  の識別子とともに捕捉に現れ、警報が届きましたか？
- 最後の報告を読むこと：保留項目も理由もない繰り返すエラーがありますか？
- 報告から「直された」エラーを一つ取ること：その保留項目に、それを赤で再現したテストがありま
  すか？
- フローごとのエラー率はありますか、そして前の期間に対して下がりましたか上がりましたか？
- エラーの捕捉の中で個人データを探すこと：あってはなりません。

## 5. 警告サイン

- 実際の利用者がいるのに一か月のあいだ本番のエラーがゼロ。そんなシステムはない。捕捉がブラウ
  ザかジョブを見ていない。
- 千回発生したエラーに「既知、影響なし」というコメント。保留項目も日付もなしに。
- エラーがサービスの再起動で「直される」。消えて、戻ってくる。
- エラーの報告と資源の報告を別の人が読んでいて、誰も突き合わせない：第21段の遅いクエリが第22
  段のタイムアウトの原因なのに。
