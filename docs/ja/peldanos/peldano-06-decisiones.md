# ステップ 6 — 決定はコードの隣に書く（段の契約）

**区間：** ループ。
**いつ：** ループの各セッションで、エージェントが書かれていない事業ルール、またはユーザーが
見るものを変える分岐に出くわすたびに。ブロックごとに二つか三つが普通。立ち上げ（第0段と
第3段）と本番リリース（第14段と第15段）でも。
**形式：** 短い対話。エージェントが決定があることを検知し、質問し、書き残す。
**規模：** すべてのプロジェクトで必須。小さいプロジェクトなら記録は十行の表でよい。重要なの
は事業ルールにオーナーがいることだ。

## 何のためか

すべての事業ルールとすべての構造的決定に、オーナー、日付、場所があるようにすること。さも
なければ六週間後、「承認済みプラス残高はキューに戻る」が顧客の決定だったのかエージェントの
思いつきだったのか誰も知らない。そして最悪を防ぐこと：妥当に思えたからとドメインルールを
発明するエージェント。

これには声に出して言いたい帰結がある。モデルは、ルールの穴に出くわすと、**それを埋める**。
止まらない。最もありそうなもので補完し、他のすべてを書くのと同じ自然さでそうする。だから
この段のルーチンは「決定を書け」ではなく「欠けていたら止まって質問しろ」だ。後者が難しい
ことで、約束で要求すべきことだ。ルールをコミットに私の言葉と日付で書き残す実践は共済組合で
課したもので [Ref. 29](../REFERENCIAS.md#ref-29)、構築前に決定を凍結する実践は私のツールから
来ている [Ref. 5](../REFERENCIAS.md#ref-5)。

## 1. 必要な文脈

ここに続くのは一般的なリストです。各プロンプトの前にあなたが作り終えていなければならない具体
的なファイルは、その内容と最低限受け入れられる状態とともに、第2節の、それぞれのプロンプトに
先立つ「プロンプトを送る前に」の枠に書いてあります。

- オーナーとの対話：唯一の文脈だ。エージェントは事業ルールを決められない。
- 決定を書く合意された場所：コミットメッセージ、保留項目の仕様、そして記録
  `docs/DECISIONS.md`。
- そしてもう一つの登録、`docs/ACCEPTED_RISKS.md`。リスクを受け入れる種類の決定のためのもので、
  何を受け入れるのか、あなたの言葉、そして、それが起きた日に何によって知るのかを書く。

## 2. プロンプト

**ルーチン（共働の約束に入れる）：**

**プロンプトを送る前に**、次のものが存在していなければなりません。作るのはあなた（または業務
側とあなた）で、エージェントではありません：

- `docs/WORKING_AGREEMENT.md`（第1段）、ルーチンが入る先。
- `docs/DECISIONS.md`、空でも作ってあること。見出しに形式を書いて：日付、誰が決めたか、その
  ままの言葉、それを必要とした保留項目。あなたが作っても、同じセッションでエージェントに頼ん
  でも構いません。大事なのは、最初の決定の前に、合意された場所が存在していることです。
- あなた自身が、応じられること。このルーチンは、エージェントが止まって質問したときに誰かが数
  週間ではなく数時間で答える場合にしか機能しません。ドメインのオーナーが別の人なら、プロンプ
  トを貼る前に、その人と連絡の手段と返答までの時間を取り決めてください。
- 最低限受け入れられる状態：記録の場所が存在し、決める人がいること。

> Whenever implementing something requires a business rule that is not written down, or you
> must choose between two approaches that change what the user sees, stop and ask me, in prose,
> with your recommendation and the alternative. Do not implement the one you prefer. When I
> decide, write the decision with my name and the date in the commit message, in the pending
> item's specification and in `docs/DECISIONS.md`, with the exact words I used. If I do not
> answer and you must move on, implement the most reversible option and mark it "decision by
> omission, pending confirmation", so that I can review it.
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
> 何かの実装に書かれていない事業ルールが必要なとき、またはユーザーが見るものを変える二つの
> アプローチから選ばなければならないときは、止まって私に聞いてください。散文で、あなたの
> 推奨と代替案とともに。あなたが好む方を実装しないでください。私が決めたら、決定を私の名前
> と日付とともにコミットメッセージ、保留項目の仕様、`docs/DECISIONS.md` に、私が使った言葉
> そのままで書いてください。私が答えず、先へ進まなければならないなら、最も可逆な選択肢を
> 実装し、「省略による決定、確認待ち」と印してください。私が見直せるように。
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

何を求めているか：書かれていないルールや見える分岐の前で**止まる**こと。推奨と代替案付きで
質問すること（あなたが十分ではなく十秒で決められるように）。三つの場所（コミット、保留項目、
記録）に、「改良された」言い換えではなくあなたの発言そのままで決定を記録すること。そして
あなたが答えないときのために、「省略による」と印した最も可逆な選択肢。それが決定が消える
ことなく先へ進めるようにするものだ。

**締め（各決定）：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- エージェントの質問、読んだもの。その推奨と代替案とともに。
- あなたの決定。あなたがオーナーでないならドメインのオーナーに相談のうえ、あなたの正確な言葉
  で一文にまとめたもの。永久に残ってほしい言葉です（コミットにも、保留項目にも、記録にも入り
  ます）。そして日付。
- 最低限受け入れられる状態：その一文がプロンプトを貼る前に書かれていること。チャットで即興し
  ないこと。あとで言い換えられたルールは、別のルールです。

> Rule: [exact wording]. Decided by me, [date]. Write it down and continue. If what I am
> accepting is a risk -- that something can go wrong and we are going to live with it -- write it
> in `docs/ACCEPTED_RISKS.md` with my exact words and, beside it, what is going to tell somebody
> the day the case happens and where that is looked at. A line in a log somebody reads is enough;
> "we will see it" is not. If the project has accepted no risk yet, say so in that file instead of
> leaving it absent.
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
> ルール：[正確な文言]。私が決定、[日付]。書き留めて続けてください。私が受け入れているのが
> リスクであるなら——何かがうまくいかないことがありうるし、それと共に暮らすということなら——、
> 私の言葉そのままで `docs/ACCEPTED_RISKS.md` に書き、その隣に、その事態が起きた日に詰かが
> 何によって知るのかと、それをどこで見るのかを書いてください。詰かが読む記録の一行で足りる。
> 「見ればわかる」は駄目です。プロジェクトがまだ何のリスクも受け入れていないなら、
> そのファイルを欠いたままにせず、そう書いてください。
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

何を求めているか：決定の最小形式：ルールの原文、誰が、いつ。三つ。どれか一つでも欠けれ
ば記録された決定ではない。

## 3. 期待される成果物

- `docs/ACCEPTED_RISKS.md`：受け入れたリスクごとに一行。何を受け入れるのか、あなたの言葉、誰が、
  いつ、そして——ここが新しい部分だ——その事態が起きた日に知らせる仕組みと、その仕組みをどこで
  見るのか。まだ一つも受け入れていないなら、そう書く。空の登録と、誰も書かなかった登録は同じに
  読め、反対のことである。
- `docs/DECISIONS.md`：決定ごとに一行または一段落、日付、誰が決めたか、原文の文、適用された
  保留項目またはコミット、「省略による」かどうか。
- 影響を受けた各保留項目の仕様に：決定と日付付きのルール。
- 事業ルールを実装する各コミットに：出所の文。

## 4. 完全性の検証

- 事業ルールに触れる三つのコミットを開くこと：それぞれ誰がいつ決めたかを引用しているか？
- 未確認の「省略による」決定があるか？ 確認するか戻すこと。放置しない。
- システムに、あなたのものと認識できないルールがあるか？ あるなら、エージェントが発明した。
  段の失敗であり、保留項目として書いて見直す。
- 文は原文か、エージェントに「改良」されたか？ あなたのものでなければならない。

## 5. 警告サイン

- 一週間の作業が過ぎて決定の記録が育っていない。作業が純粋に機械的だった（珍しい）か、
  エージェントが独りで決めたかだ。
- 記録された決定がすべて同じ洗練された文体で書かれている。エージェントの言い換えであって、
  あなたの言葉ではない。
- システムのユーザーが「なぜこうするのか？」と聞き、誰も決定を見つけられない。
