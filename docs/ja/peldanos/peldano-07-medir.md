# ステップ 7 — 構築の前に計測する、自身も検証される計器で（段の契約）

**区間：** ループ。
**いつ：** 保留項目が数字または原因の仮説に依存するたびに、構築の**前**に。立ち上げでは
サイジングが最初の事例。小さいプロジェクトでは「計測する」とはコマンドで数えて数字を日付
とともに記すことだ。
**形式：** 計測ごとに一回の送信。仮説があなたのものなら、ときに対話。
**規模：** 比例的。ラチェットとクエリ予算はボリュームのあるシステム向け。規模で変わらない
もの：何かを決める数字は印象からは出ない。

## 何のためか

決定に入力されるすべての数字が、テキスト検索でも、印象でも、「百くらいだと思う」でもなく、
テスト付きのプログラムから出るようにすること。そして計器自体を監査させること。計器は嘘を
つくからだ。私のものの一つはカウンタゼロのまま84回の呼び出しを見ておらず、別のものは44
なのに27と言っていた [Ref. 35](../REFERENCIAS.md#ref-35)、
[Ref. 36](../REFERENCIAS.md#ref-36)。その後私が書いた五つのルール：ガード付きの計器。計器が
なければ作る。双方向で監査する。近似は印す。そして実行者は計画者の数字を検証する。

この段は私が形式化するのに最も時間がかかったもので、語る価値のある理由がある。「触る前に
計測しろ」というこれほど基本的な工学のことを、モデルは独りで適用するだろうと当然視して
いた。適用しない。モデルは数字付きの主張（「その種のループは120ほどある」）を作るのが非常に
うまく、その主張は計測されたときも推定されたときもまったく同じに聞こえる。口調で区別する
術はない。唯一の方法は計器を要求することだ：「何で計測した？ コマンドを見せて」。コマンドが
なければ、小数点がいくつあろうと印象だ。これらのルールは、教義になる前に、セッション中に
エージェントを訂正しながら私が課したものだ [Ref. 45](../REFERENCIAS.md#ref-45)。

## 1. 必要な文脈

ここに続くのは一般的なリストです。各プロンプトの前にあなたが作り終えていなければならない具体
的なファイルは、その内容と最低限受け入れられる状態とともに、第2節の、それぞれのプロンプトに
先立つ「プロンプトを送る前に」の枠に書いてあります。

- 仮説、あなたのものかエージェントのもの：「問題はXだと思う」「百くらいのはず」。
- 計測したいものへのアクセス：コード、読み取り専用のデータベース、ログ。
- リポジトリに既にある計器、あれば。

## 2. プロンプト

**最初：**

**プロンプトを送る前に**、次のものが存在していなければなりません。作るのはあなた（または業務
側とあなた）で、エージェントではありません：

- 仮説。一文で書いたもの、あなたのものでも、エージェントから取ったものでも：「予定表は予約ご
  とにデータベースへ一回照会していると思う」「ループは百くらいあるはずだ」。プロンプトの空
  欄 [X] に入り、計測する量はもう一つの空欄に入ります。
- 計測する対象へのアクセス：コード（すでに持っています）。実データに対する計測なら読み取り専
  用のデータベース、接続文字列はリポジトリの外に、変数の名前はチャットで。ログなら、そのパ
  ス。
- リポジトリにすでにある計器があれば、その名前。別のものを作らずに再利用してもらうためです。
- 計器のテストのための既知の事例：あなたが前もって答えを知っている状況（「予約が零件なら、基
  礎の二つの照会をちょうど数えるはずだ」）。思いつかないならエージェントに提案してもらっても
  構いませんが、検証するのはあなたです。計器自身が考え出した事例で検証された計器は、検証され
  ていません。
- 最低限受け入れられる状態：仮説が一文に収まり、計器を検証できる既知の事例があること。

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

> [ja]
> 何かを構築する前に計測します。仮説は：[X]。[量]を計測する計器（リポジトリに住むスクリ
> プト）と、答えが前もってわかっている既知の事例に対してそれを検証する計器のテストを書いて
> ください。計測にあなたが持っていないアクセスやデータが必要なら、私に求めてください。黙って
> 近似しないでください。ある部分が近似しかできないなら、近似と印して誤差の幅を教えてくだ
> さい。計器を実行し、それを生むコマンドとともに数字を見せ、双方向で監査してください：コード
> から計測へ（数えるべきものはすべて数えられているか？）、計測からコードへ（数えられたもの
> はすべて実際に存在するか？）。その後初めて何を構築するか提案してください。私の言語で答えて
> ください。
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

何を求めているか、条項ごとに：**リポジトリ内**の計器（失われる単発のコマンドではなく）。
既知の事例に対する**計器のテスト**（ガード）。計測に合わせた形の完全性の条項（アクセスを
求める、黙って近似しない）。近似を誤差の幅付きで印す。それを生む**コマンド付き**の数字、
あなたが実行できるように。双方向の監査、私の嘘をついた二つの計器の正体を暴いたもの。
そして順序：まず計測、次に提案。

**予算があるとき：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- 計測された数字。あなた自身が、エージェントがくれたコマンドで走らせて、同じ数が出たもの。走
  らせていないなら、その上に予算を置かないでください。
- あなたが与えるつもりの余裕。あなたが決めたもの：計測値より少し多く、「念のため」に倍、では
  なく。
- 最低限受け入れられる状態：あなたが計器を走らせたこと。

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

> [ja]
> この経路の[クエリ / ループ / 時間]の予算を、計測値プラス小さな余裕に設定し、超えたら
> 失敗するテストで守ってください。数字と余裕を教えてください。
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

何を求めているか：予算が丸い数字ではなく計測値プラス少しであること、そして超えたら失敗
するテストがあること。こうして性能の退行は本番ではなくテスト群で現れる
[Ref. 37](../REFERENCIAS.md#ref-37)。

**計画者が数字を出したとき（ルール五）：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- 中に数字の入ったエージェントの計画（「ループが121ある」「照会は27だ」）が、会話に見えてい
  ること。
- その量を計測する計器が、すでにあること（この段の最初のプロンプト）。その数字のための計器が
  ないなら、先に最初のプロンプト、そのあとにこれを。
- 最低限受け入れられる状態：計画のどの数字についても、どの計器で検証するかを知っていること。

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

> [ja]
> 計画を実行する前に、計画が主張するすべての数字を計器で検証してください。一致しないものが
> あれば、止まって私に教えてください。間違った数字の上で実行しないでください。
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

何を求めているか：実行者が計画者の数字を信用しないこと、別のセッションの同じモデルでも。
私の場合、計画の四つの主張のうち三つが間違っていた。計器があったところでは、数字は正確
だった。

## 3. 期待される成果物

- リポジトリ内の計器（`tools/measure_*.py`、`scripts/meter-*.mjs` など）、そのテスト付き。
- 数字、それを生むコマンドと日付付き。
- 双方向の監査、二、三行で書かれて。
- 近似はそうと印され、誤差の幅付き。
- 予算があるなら：値、余裕、それを守るテスト。
- コミットに："measured: [number] with [meter]"。

## 4. 完全性の検証

- あなたが計器のコマンドを実行して同じ数字が出るか？（あなたが実行する。理解する必要は
  ない。実行するだけでよい。）
- 計器にテストはあるか？ どの既知の事例に対して？
- 報告に計器の裏付けのない数字があるか？ どこから出たか聞くこと。
- 近似は印されているか？
- 計画が数字を持っていたなら、エージェントは実行前にそれを検証し、どれが合わなかったか
  あなたに言ったか？

## 5. 警告サイン

- コードが変わっていないのに二つの報告の間で数字が変わった。どちらかは計測されていない。
- 計器がゼロを出す。ほとんどの場合ゼロではない。ほとんどの場合計器が何かを見ていない。
- エージェントが時間を稼ぐために「計測しながら」構築することを提案する。順序が方法だ：
  まず数字、次に計画。
