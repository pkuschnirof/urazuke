# ステップ 2 — プロジェクトの定義、セマンティックツリー、必読（段の契約）

**区間：** 立ち上げ。
**いつ：** 一度書く、約束の後。セマンティックツリーと生きた状態はプロジェクト
全体を通じて、各ブロックと各新しい決定とともに最新に保つ。
**形式：** 対話。エージェントが起草し、足りないものを質問し、あなたが修正する。
**規模：** すべてのプロジェクトで必須。小さいプロジェクトならプロジェクトファイルは五十行、
セマンティックツリーは二十ノードでよい。存在しないことだけは許されない。

## 何のためか

エージェントの各セッションはゼロから始まる。昨日を覚えていない。プロジェクトが何で、どんな
状態で、どの決定が既になされたかを教える短い地図を与え、何かに触れる前にそれを読むよう
義務付けること。防ぐ失敗は二つある。地図を読まなかったための捨てる仕事
[Ref. 9](../REFERENCIAS.md#ref-9)、そして読めなくなるまで育つ地図
[Ref. 41](../REFERENCIAS.md#ref-41)。実践的なルール：**プロジェクトファイルは綱領であって、
履歴ではない**。起きたことは別の場所へ。

地図には二つの部品があり、二つ目が最も多くの仕事をする。一つ目はプロジェクトファイル：
システムは何か、誰のためか、何で**ない**か、なされた決定。二つ目は**セマンティックツリー**：
システムを木として分解したもので、ドメインがあり、各ドメインの下にそのアクター、プロセス
（ユースケース）、状態を持つエンティティ、画面、インテグレーション。そして各ノードから、
それに触れる保留項目と決定がぶら下がる。この木は、あなたが要件工学の古典的な方法（インタ
ビュー、ユースケース、ドメインモデル）で行った調査から生まれ、エージェントが構築し、あなた
が修正し、モデルにプロジェクト全体を読まなくても触れるノードの正確な文脈を与える。そして、
コードを読まずに、エージェントが理解しているシステムが事業が求めたものであることをあなたが
検証できるようにするものだ。

## 1. 必要な文脈

ここに続くのは一般的なリストです。各プロンプトの前にあなたが作り終えていなければならない具体
的なファイルは、その内容と最低限受け入れられる状態とともに、第2節の、それぞれのプロンプトに
先立つ「プロンプトを送る前に」の枠に書いてあります。

- 事業の調査：顧客は何をするか、誰がシステムを使うか、どんな問題を解決するか、何をしては
  ならないか。インタビュー、名前を挙げられるユースケースやユーザーストーリー、そして事業の
  エンティティとその状態とともに、不完全でもよい。
- 共働の約束（第1段）。
- 以前のシステムがあるなら：そのコードまたは文書への読み取りアクセス。
- 既になされた決定、あれば、口頭のものでも。
- 事業が実際に各々のものを呼ぶ言葉と、システムを使うことになる人の種類が誰なのか。
  [附属書H](../ANEXO_HEURISTICAS.md)の二つの**前提入力**で、この段がそれらを書く場所だ：
  それらがなければ第8段のプロフィール行列はでっち上げになり、使いやすさのルールは比べる
  相手を持たない。

## 2. プロンプト

**最初：**

**プロンプトを送る前に**、次のものが存在していなければなりません。作るのはあなた（または業務
側とあなた）で、エージェントではありません：

- `docs/INITIAL_SURVEY.md`（第0段）、業務の調査で補完したもの。取り込みのインタビューをもと
  にあなたが書きます。何か方法を使ったなら（インタビュー、ユースケース、ユーザーストーリー、
  画面のプロトタイプ）、どれを使ったかを言って、その結果を貼ってください。次のものが必要で
  す：顧客は何をしているか。誰がシステムを使うか（アクターを、役割の名前で）。どんな問題を解
  くか。何をしてはいけないか、独立した節で、二項目でも。オーナーが名指しするユースケースか
  ユーザーストーリー、オーナー自身の言葉で、十行でも。業務のエンティティとその状態（「予約は
  保留、確定、キャンセルである」）、不完全でも。画面の絵や写真、あれば。外部の連携（メッセー
  ジング、決済、別のシステム）。そしてすでに下された決定、口頭だったとしても、日付と誰が下し
  たかとともに。
- `docs/WORKING_AGREEMENT.md`（第1段）、日付とバージョン付きで締められたもの。
- 以前のシステムがあるなら：そのコードかドキュメントへの読み取りアクセス、パスかリンクを調査
  に書き留めて。
- 最低限受け入れられる状態：調査に「何でないか」の節が少なくとも二項目あり、オーナーの言葉に
  よるユースケースが少なくとも一つあり、状態を伴うエンティティが少なくとも一つあること。それ
  がなければ、出てくる木は作り話になり、あなたには比べるものがありません。
- そして附属書Hの二つの前提入力のために：調査では、アクターを**事業が使う言葉で**名前を
  挙げること（受付の人が「カウンターの子」と呼ばれているなら、それがデータであって「運用
  ユーザー」ではない）。そして既にあるユーザー種別の一覧があれば何でも、メールの中のもの
  でも。どちらもないなら、そう言うこと：エージェントはそれを**尋ねる**べきで、でっち上げる
  べきではない。

> We are going to define the project in writing. Read the business survey in
> `docs/INITIAL_SURVEY.md` and the working agreement in `docs/WORKING_AGREEMENT.md`. Evaluate
> whether the survey is sufficient to describe the system, its users, its domain and its
> boundaries; if it is not, ask me for what is missing before writing anything. Then write two
> things. First, `PROJECT.md`, three hundred lines at most, with: what the system is and for
> whom; what it is NOT; the main modules as a list; the decisions already made, each with its
> date; and the instruction to read this file and the semantic tree at the start of every
> session. Second, `docs/SEMANTIC_TREE.md`: the system as a tree, with the domains at the top
> level and, under each one, its actors, its processes (the use cases, each with actor, trigger,
> steps, outcome and exceptions), its entities with their attributes, states and transitions,
> its screens, and its external integrations. Mark every node you inferred rather than read in
> the survey, so that I can confirm or correct it. Third, the two prior inputs that Annex H
> needs before a single screen exists: the user glossary, with the words people actually use
> for each thing as the business says them and not as the system calls them; and the list of
> profiles, saying who each one is and what they come to do. Take both from the survey, ask
> me for whatever is not in it instead of inventing it, write them as `docs/GLOSSARY.md` and
> `docs/PROFILES.md`, name them in `PROJECT.md`, and mark what you inferred there too. Separately, create
> `docs/STATUS.md` for the living state (what is being worked on, what is open): that file
> changes every day; the other two change only when the system changes.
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
> プロジェクトを書面で定義します。`docs/INITIAL_SURVEY.md` の事業調査と
> `docs/WORKING_AGREEMENT.md` の共働の約束を読んでください。調査がシステム、そのユーザー、
> ドメイン、境界を記述するのに十分か評価してください。不十分なら、何かを書く前に足りない
> ものを私に求めてください。次に二つのものを書いてください。第一に `PROJECT.md`、最大
> 三百行で、内容：システムは何で誰のためか。何で**ない**か。主要モジュールのリスト。既に
> なされた決定、それぞれ日付付き。そして毎セッションの最初にこのファイルとセマンティック
> ツリーを読むという指示。第二に `docs/SEMANTIC_TREE.md`：システムを木として、最上位に
> ドメイン、各ドメインの下にそのアクター、プロセス（ユースケース、それぞれアクター、
> トリガー、手順、結果、例外付き）、属性・状態・遷移を持つエンティティ、画面、外部インテ
> グレーション。調査で読んだのではなく推論したノードはすべて印してください。私が確認または
> 修正できるように。第三に、画面が一つも存在する前に
> 附属書Hが必要とする二つの前提入力：ユーザー用語集——人々が実際に各々のものを呼ぶ言葉で、
> 事業が言うとおりに、システムが呼ぶとおりにではなく——と、プロフィール一覧——それぞれが
> 誰で何をしに来るのかを言うもの。二つとも調査から取り、調査にないものはでっち上げる代わり
> に私に求め、`docs/GLOSSARY.md` と `docs/PROFILES.md` として書き、`PROJECT.md` で
> それらの名前を挙げ、そこでも推論したものに印を付けてください。
> 別途、生きた状態（取り組んでいること、開いていること）のために
> `docs/STATUS.md` を作成してください。そのファイルは毎日変わります。他の二つはシステムが
> 変わるときだけ変わります。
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

何を求めているか：調査を評価し、起草する前に質問すること。プロジェクトファイルが**短い**
こと（三百行の上限は恣意的だが必要だ。上限なしには育つ）。システムが何で**ない**かを明示
的に言うこと。言われていないことがモデルが発明するものだから。決定に日付があること。
**セマンティックツリー**を完全な構造（ドメイン、アクター、各部を持つユースケース、状態と
遷移を持つエンティティ、画面、インテグレーション）で構築すること。それは要件工学のドメイン
モデルを木の形にしたものだ。**推論したものを印す**こと。発明が隠れるのはそこだから。そして
生きた状態を別のファイルに分けること。地図が履歴にならないように。

そして附属書Hの二つの前提入力。第2段をモデルのための地図だけに終わらせないものだ。
**ユーザー用語集**は人々が実際に使う言葉の一覧だ：「予約枠」ではなく「順番」、「運用
ユーザー」ではなく「カウンターの子」。あとに来る二つのことに役立つ：メニューのグループを
ユーザーの仕事で名付けること、そして画面の文言が人々の言うことを言うこと。**プロフィール
一覧**はそれぞれが誰で何をしに来るのかで、第8段の行列が出てくる列だ。ここに書かれていなけ
れば第5段ででっち上げられ、でっち上げの行列は、自分のものでないボタンが誰かに見えている
原因になる。推し量る代わりに**尋ねる**ことを明示的に求める。事業のデータでシステムのデータ
ではないからだ。そして推論したものに印を付けることも、木と同じ理由で求める。

**締め：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- `PROJECT.md`、あなたが全部読んだもの（五分で頭に入るはずです）、あなたの訂正を書き留めて：
  本当でないこと、あなたのものでないこと、余計なこと。
- `docs/SEMANTIC_TREE.md`、顧客になったつもりでノードを一つずつ辿ったもの：推論と印された
  ノードにはそれぞれあなたの判定（確認したか、訂正したか）があり、足りないアクター、業務が使
  わない状態、誰も頼んでいない画面を書き留めてあること。
- 訂正のリスト、書き出したもの。プロンプトの空欄 [list] に入ります。最初からリストが空なら、
  エージェントではなく自分の読みを疑ってください。
- 最低限受け入れられる状態：「推論」と印されたノードで、あなたの判定が付いていないものが一つ
  もないこと。

> Apply these corrections: [list]. Finalize `PROJECT.md` and `docs/SEMANTIC_TREE.md` with
> today's date. Add to the working agreement two rules: the change history never goes into
> `PROJECT.md` (it goes to `docs/STATUS.md` or to the pending-items register); and every pending
> item must hang from a node of the semantic tree, and the tree is updated in the same commit
> whenever a block adds or changes a node.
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
> これらの修正を適用してください：[リスト]。`PROJECT.md` と `docs/SEMANTIC_TREE.md` を今日
> の日付で確定してください。共働の約束に二つのルールを追加してください：変更履歴は決して
> `PROJECT.md` に入れない（`docs/STATUS.md` または保留項目の記録へ行く）。そしてすべての
> 保留項目はセマンティックツリーのノードからぶら下がらなければならず、ブロックがノードを
> 追加または変更するたびに木は同じコミットで更新される。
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

何を求めているか：あなたの修正（とりわけ推論と印されたノードへの）、日付、そして約束への
二つの新ルール：プロジェクトファイルが履歴になるのを防ぐもの、そして各保留項目を木の
ノードに結び付けるもの。後者が木を生きたまま保ち、範囲外の保留項目を十秒で検知できるように
する。

## 3. 期待される成果物

- `PROJECT.md`（または `CLAUDE.md`）：短く、必読で、何か、誰のためか、何でないか、モジュール、
  日付付きの決定、そして木とともにこれを読むという命令。最大三百行。
- `docs/SEMANTIC_TREE.md`：セマンティックツリー、あなたが確認するまで推論ノードは印され、
  最初のブロックから、保留項目と決定がそのノードからぶら下がる。
- `docs/STATUS.md`：生きた状態、前の二つとは分離。
- 附属書Hの二つの前提入力。書かれ、`PROJECT.md` で名前を挙げられていること：**ユーザー
  用語集**（人々が実際に各々のものを呼ぶ言葉）と**プロフィール一覧**（それぞれが誰で何を
  しに来るのか）。推論したものに印を付けて。方法はその二つのファイルの名前を宣言する
  ——`docs/GLOSSARY.md` と `docs/PROFILES.md`——、他の三つと同じように。ゲートは誰も名前を
  知らないファイルを見ることができないし、宣言がない間は、第8段のマトリクスは存在を義務
  づけられていない一覧に対してでっち上げられ続けられた。求めるものは同じままだ：存在する
  こと、プロジェクトファイルから見つけられること、そして第5段より前にあることだ。そしてその
  名前は**プロトコルであり、訳さない**——共働の約束が、ファイルの名前についての
  ルールで言っている——。ゲートは文字どおりの経路を比べるので、`docs/用語集.md` は、中に仕事が済んでいても、存在しないファイルである。
  あなたの言語で書かれるのは中身だ。
- 三つすべてに最終更新日。
- 約束に、二つの新ルール。
- プロジェクトファイルに、このプロジェクトがどのバージョンの方法で動いているかを言う一行：
  固定した `catalog_version` と、そのバージョンが宣言する内容の指紋。一年後に、どの定義に対して
  各段が緑をもらったのかを知れるようにするのがこれで、バージョンを上げることを事故ではなく決定に
  するのもこれだ。

## 4. 完全性の検証

- `PROJECT.md` は五分で読めるか？ 読めないなら間違っている。綱領であって履歴ではない。
- システムが何を**しない**かを明示的に言っているか？（欠けているものがエージェントが発明
  するものだ。）
- 顧客になったつもりでセマンティックツリーを辿ること：あなたが知っているアクターは全員
  いるか？ 各エンティティは事業が使う状態を、それ以上でも以下でもなく持っているか？ 見覚え
  のないノードがあるか？ それは発明だ。今修正すること。
- 推論ノードは印されているか？ すべて確認または修正したか？
- 各決定に日付と誰が決めたかがあるか？
- エージェントは起草する前に事業について何か質問したか？ 何も聞かなかったなら、何を推測
  したか見直すこと。
- 生きた状態は別のファイルにあるか？
- ユーザー用語集は書かれているか、人々が実際に各々のものを呼ぶ言葉で？ 読んで、自分では
  言わない語を探すこと：あれば、それを書いたのは事業ではなくシステムだ。
- プロフィール一覧は書かれているか、それぞれが誰で何をしに来るのかを言って？ 自分の事業の
  指でプロフィールを数えること：一つ足りなければ、第8段の行列の一行と、第10段の手動テスト
  ケースの一群が足りない。
- 読み取りテスト：セッションを閉じ、新しいセッションを開き、システムが何をしないか、ある
  画面が木のどのノードからぶら下がるかを聞くこと。地図で答えるなら、結び付けは機能している。
- このプロジェクトがどのバージョンの方法で動いているか、その指紋とともに書かれているか？
  書かれていなければ、定義が変わった日に、閉じた段がまだ閉じているのかを誰も言えない。

## 5. 警告サイン

- プロジェクトファイルが一か月で20%以上育った。綱領でない何かが入り込んでいる。
- エージェントが、既に決定され書かれていることを提案してセッションを始める。地図を読んで
  いない。必読の結び付けが失敗した。
- 「何でないか」の節が空か、「特になし」と言っている。すべてのシステムに限界がある。書かれ
  ていなければ、モデルはそれを越える。
- 木のどのノードからもぶら下がらない保留項目がある。木が古くなったか、その保留項目が範囲外
  かだ。両方を見なければならない。
- 木のエンティティに、事業が一度も名付けなかった状態がある。モデルが論理的に思えたから発明
  したもので、その上に構築してしまう。
- ユーザー用語集がセマンティックツリーと同じ語を持っている。それはユーザー用語集ではない：
  システムの語彙を二度書き写したものだ。事業にどう呼んでいるか尋ねること。
- プロフィール一覧にプロフィールが「ユーザー」の一つしかない。それが本当であることはほぼ
  なく、何も守らない一行の行列で第8段に着く最もよくある道だ。
