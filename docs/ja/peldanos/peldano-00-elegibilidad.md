# ステップ 0 — このプロジェクトはこの方法で取り組めるか？（段の契約）

**区間：** 立ち上げ。
**いつ：** 一度だけ、リポジトリを開く前、他の何よりも前に。
**形式：** 対話。エージェントが評価して質問し、あなたが決める。
**規模：** どんなに小さくても、すべてのプロジェクトで必須。
**状態：** 排除基準X1とX2は確定済み。重み付け基準（D1からD10）はまだ較正中で、仮説として
印している。

## 何のためか

方法が機能しえないプロジェクトに入り込まないこと。エージェントがエンドツーエンドで自分を
検証できないなら、あるいは決定するドメインのオーナーがいないなら、方法は「AIでプログラミ
ングする」に退化し、あなたがコードを読む羽目になる。この段は入口の扉だ。一度だけ通り、
通れないなら、後で知るより先に知る方がよい。

そして、はっきりさせておきたい根本の考えがある。**この方法はどんなプロジェクトにも役立つ
わけではなく、それは欠陥ではない**。すべてに役立つと約束する方法は何も言っていない。この
段がすることは境界を書面にすることであり、入るか入らないかの決定が希望ではなく決定になる
ようにする。二つの排除基準は、私が受け入れたプロジェクトではなく、断ったプロジェクトから
来ている [Ref. 46](../REFERENCIAS.md#ref-46)。

## 1. 必要な文脈

ここに続くのは一般的なリストです。各プロンプトの前にあなたが作り終えていなければならない具体
的なファイルは、その内容と最低限受け入れられる状態とともに、第2節の、それぞれのプロンプトに
先立つ「プロンプトを送る前に」の枠に書いてあります。

一般的な名前で。エージェントが十分かどうかを評価し、足りないものを求める。

- 依頼の調査：顧客は何を望むか、誰のために、システムなしで今何が起きているか。
- 技術の調査：どんな技術があるか、または提案されているか、以前のシステムはあるか、その
  システムにリポジトリはあるか、どう管理されているか。
- テスト可能性の調査：画面をプログラムから実行でき、インターフェースの各要素にその各種の
  操作（クリック、入力、状態の読み取り）でアクセスでき、テストが画面を辿ってバックエンド
  への効果を検証できるか。
- ドメインのオーナーは誰で、決定するためにどれだけ時間があるか。
- 誤りにどんな帰結があるか（金銭、健康、運用、なし）。
- 環境とアクセス：テスト環境はあるか、エージェントはアクセスできるか、読み取り専用で
  参照できる本番はあるか。

## 2. プロンプト

プロンプトは英語です。モデルがより正確に、より少ないトークンで指示に従う言語だからです。
それぞれに翻訳が付き（HTMLではボタンで）、その下に何を求めているか、なぜ各条項があるかの
説明があります。モデルには英語を貼り付けます。

**最初：**

**プロンプトを送る前に**、次のものが存在していなければなりません。作るのはあなた（または業務
側とあなた）で、エージェントではありません：

- `docs/INITIAL_SURVEY.md`：初期調査。顧客と話したあとに、あなたが手で書きます（フェーズ0の
  取り込みの結果です）。半ページから一ページ、記入用紙ではなく散文で、六つのことを書きます。
  (1) 依頼：顧客は何を望むか、顧客自身の言葉で、誰のために、そしてシステムのない今は何が起き
  ているか（ノート、表計算、手でやっている人）。(2) 技術：何があるか、または何が提案されてい
  るか、以前のシステムはあるか、そのシステムにリポジトリはあるか、どう管理されているか（ブラ
  ンチ、誰が上げるか、テストはあるか）。(3) テスト可能性：画面をプログラムから操作できるか、
  インターフェースの各要素を見つけ、クリックし、入力し、読み取る手段があるか。分からなけれ
  ば、分からないと書く。(4) ドメインのオーナー：誰か、名前と役割とともに、決定のために週にど
  れだけの時間があるか。(5) 誤りの帰結：金銭、健康、運用、なし。(6) 環境：テスト環境はある
  か、エージェントはアクセスできるか、読み取り専用で参照できる本番はあるか。知らないことは
  「分からない」と書き残してください。エージェントに質問させないために自分で埋めてはいけませ
  ん。この段の妙味は、エージェントが何を聞くかを見ることにあるからです。
- `docs/ELIGIBILITY_CRITERIA.md`：基準シート。主文書から写します（第0段のシート：二つの排除
  基準X1とX2、そして重み付けをする基準D1からD10）。答えの列、出所の列、緑か赤かの列は空のま
  まにしておきます。自分で埋めないでください。埋めるのはエージェントです。
- プロジェクトのフォルダ。作成済みで、そこでエージェントを開いていて、`docs/` の中にはその二
  つのファイル以外にまだ何もない状態。
- 最低限受け入れられる状態：二つのファイルが存在し、調査が六つのことに触れていて（いくつかが
  「分からない」でも構いません）、エージェントがそのフォルダに立っていること。

> We are going to assess whether this project can be run with the Urazuke method. Read the
> initial survey in `docs/INITIAL_SURVEY.md` and the criteria sheet in
> `docs/ELIGIBILITY_CRITERIA.md`. First, evaluate whether the survey is sufficient to answer
> every criterion. If any criterion cannot be answered from the survey, ask me for the missing
> information before going on; do not assume. Then fill in the sheet criterion by criterion:
> the answer, where it comes from, and for each exclusionary criterion whether it is green or
> red. Do not decide: present me the completed sheet with your reading and your doubts, and I
> will decide.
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
> このプロジェクトがUrazukeの方法で進められるかを評価します。`docs/INITIAL_SURVEY.md` の
> 初期調査と `docs/ELIGIBILITY_CRITERIA.md` の基準シートを読んでください。まず、調査が
> すべての基準に答えるのに十分か評価してください。調査から答えられない基準があれば、先へ
> 進む前に足りない情報を私に求めてください。推測しないでください。次にシートを基準ごとに
> 埋めてください：答え、その出所、そして各排除基準について緑か赤か。決定はしないでくだ
> さい。完成したシートをあなたの読みと疑問とともに私に提示してください。私が決めます。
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

何を求めているか：二つの入力（調査と基準シート）を読むこと。**答える前に調査が十分か
評価し**、不十分なら推測ではなく質問すること（これは方法のすべてのプロンプトの中心的な
条項だ）。後で辿れるよう、各答えの出所とともにシートを埋めること。排除基準を緑か赤で印す
こと。そして**決定しないこと**。適格性を決めるのは私だからだ。最後の行は私の言語で答える
ことを求めている。プロンプトは英語でも、会話まで英語である必要はないからだ。

**締め：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- あなたの決定、一行で。エージェントが提示した完成したシートを読んだあとに下すもの：可、不
  可、または条件付き可。条件があるなら、プロンプトを貼る前に書いておきます。一つ一つが検証可
  能であること（「第3段の前に本番への読み取りアクセスを得る」は可、「顧客が協力する」は不
  可）、そして三つを超えないこと。
- エージェントの質問に対してあなたが与えた答え。この同じチャットのセッションの中で与えたも
  の。プロンプトは最終シートにそれらを含めるよう求めていて、セッションが別なら、エージェント
  はそれを持っていません。
- 最低限受け入れられる状態：シートの各基準に答えと出所が見えていて、あなたがもう決めているこ
  と。まだ迷っているなら、締めを送らないでください。質問を続けてください。

> Decision: [go / no-go / go under these conditions: …]. Write the final sheet to
> `docs/ELIGIBILITY.md` with the date, who decided, the answer to every criterion with its
> source, and the conditions if any. Include the questions you asked and my answers.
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
> 決定：[可 / 不可 / 次の条件で可：…]。最終シートを `docs/ELIGIBILITY.md` に書いてくだ
> さい。日付、誰が決めたか、各基準への答えとその出所、条件があればその条件とともに。あなた
> がした質問と私の答えを含めてください。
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

何を求めているか：決定を日付とオーナー付きで書き残すこと（第6段）、条件があればそれと
ともに、そして質問と答えの痕跡とともに。それが何も推測しなかったことの証拠だ。

## 3. 期待される成果物

一ページの `docs/ELIGIBILITY.md`（またはあなたのプロジェクトが使う名前）。内容：

- 日付と誰が決めたか。
- 二つの排除基準、その答えと出所付き：
  - X1：アクセス可能で標準的に管理されたリポジトリがある（またはプロジェクトが新規）。
  - X2：インターフェースをプログラムから実行でき、各要素にその各種の操作でアクセスでき、
    バックエンドへの効果の検証がある。
- 重み付け基準、それぞれ答え、出所、重み付き（重みが較正されたとき）。
- 決定：可、不可、または条件付き可、そして書かれた条件。
- エージェントがした質問と答え、痕跡が残るように。

## 4. 完全性の検証（あなたが行う、コードを読まずに）

- 二つの排除基準に明示的な答えと出所があるか？ どちらかが赤なら、決定は「不可」か、それを
  解決する条件があるか？
- 「たぶんそう」「おそらく」で答えられた基準があるか？ あるなら段は登れていない。エージェ
  ントは質問すべきだった。
- 決定は日付と名前付きで書かれているか？
- 条件（あれば）は検証可能か？（「第3段の前に本番への読み取りアクセスを得る」は可。「顧客
  が協力する」は不可。）

## 5. 警告サイン

- エージェントが一つも質問せずにシート全体を埋めた。調査が完璧だった（決してそうではない）
  か、推測したかだ。
- 決定が「条件付き可」で、条件が三つより多い。おそらく言いたくない「不可」だ。
- 基準X2が「はい、少し作業すれば」と答えられた。今日画面をプログラムから操作できないなら、
  その「少しの作業」はプロジェクト全体だ。
