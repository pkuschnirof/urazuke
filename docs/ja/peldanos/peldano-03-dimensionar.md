# ステップ 3 — アーキテクチャを設計する前にサイジングする（段の契約）

**区間：** 立ち上げ。
**いつ：** 一度、定義の後、骨組みを組む前。事業がスケールを変えればやり直す。
**形式：** 対話。エージェントが計算して選択肢を提示し、あなたが選ぶ。
**規模：** 常に必須だが比例的。小さいプロジェクトならサイジングは半ページと一つの決定
（「SQLiteで何年も収まる」）でよい。やらないことだけは許されない。「どれだけ育つか」という
問いは五分で済み、間違った答えは数週間を要するからだ。

## 何のためか

構造的な決定（どのデータベースエンジンか、インターフェースは同期か非同期か、どれだけの
並行性か）を、好みではなく数字で行うこと。飛ばすと最も高くつく段であり、私は身をもって
知っている。私のあるシステムではJSONファイルで始め、計測したら年間340万行を生成すると
判明した。後からインターフェースを変えるのは再設計の一段階まるごとを要した
[Ref. 15](../REFERENCIAS.md#ref-15)。

心に留めておく価値のある要点がある。**事業だけが持つデータがある**（エンティティはいくつ、
エンティティあたりのイベントはいくつ、ピーク時のオペレータは何人、どれだけ保存するか）、
そしてモデルはそれを推論できない。推論できるのは派生物だ。だからプロンプトは、一次データ
が完全か評価し、足りないものを求めるよう要求する。自信ありげな顔で推定する代わりに。計算に
何が足りないかを知っているのはモデルであって、フォームではない。

そして持ち帰ってほしい二つ目の考え：**非対称な決定**。取っても不要だった場合は非常に安く、
取らずに必要だった場合は非常に高くつく決定がある。一行目から非同期の永続化インターフェース
が典型例だ。エンジンが結局同期なら、`await` が一つ余っただけ。結局非同期で、予見していな
かったら、すべてを書き直さなければならない。そうした決定は、今日必要でなくても、安いなら
常に取ること。

そして、この段の名前が初日から告げている後半があります。**設計**です。サイジングは目的では
ありません。プログラムは一つか互いに話す複数か、データベースは一つか複数か、部分の間に緩衝を
置くか置かないか——システムの粗い形を、数字を目の前にして選べるようにするものです。だからこの段
には三つめのプロンプトがあり、二つめが書き終えた記録につながっています。同じ数字を、あとで変える
のが最も高くつく決定に使うのです。

## 1. 必要な文脈

ここに続くのは一般的なリストです。各プロンプトの前にあなたが作り終えていなければならない具体
的なファイルは、その内容と最低限受け入れられる状態とともに、第2節の、それぞれのプロンプトに
先立つ「プロンプトを送る前に」の枠に書いてあります。

- 事業の**ボリュームデータの調査**、一般的な名前で：主要エンティティとその成長、エンティ
  ティあたりのイベント、同時オペレータとピークの時間帯、データの保存期間、例外的な負荷
  （キャンペーン、締め）、期待される成長。調査は本質的に不完全。エージェントが評価して
  求める。
- 以前のシステムがあるなら：推定ではなく実数を得るためのそのデータベースへの読み取り
  アクセス。
- `PROJECT.md` とセマンティックツリー（第2段）：木のエンティティがサイジングすべきもの。

- **システムの形を強いる量**。一般的な言い方で：利用者、関連するデータ、顧客と保存するデータ、
  一日あたり・顧客あたり・利用者あたりの取引、他のシステムとのインターフェースとインター
  フェースごとの交換、人工知能を使う機能と一日あたりの呼び出し、そしてそのどの行も名指して
  いないシステムに固有で特有のものすべて。これらは事業のデータです。エージェントは求めるので
  あって、推定しません。

## 2. プロンプト

**最初：**

**プロンプトを送る前に**、次のものが存在していなければなりません。作るのはあなた（または業務
側とあなた）で、エージェントではありません：

- `docs/VOLUME_SURVEY.md`：量の調査。ドメインのオーナーと一緒に（プロジェクトがあなた自身の
  ものなら、あなた一人で）書きます。セマンティックツリーの主要なエンティティごとに：今いくつ
  あるか、月にいくつ増えるか、それぞれがいくつの事象を生むか（予約一件が三つのメッセージを生
  む、承認一件がこれだけの照会を生む）。ピーク時に何人が操作し、ピークは何時か。データをどれ
  だけの期間保存するか。例外的な負荷は何か（キャンペーン、月末の締め、祝日明けの月曜）。どん
  な成長を見込んでいるか、そしてシステムを他に売る可能性はあるか。そして何より大事なこと：数
  字ごとに、それがどこから来たか（「担当者がそう言った」「九月のノートで数えた」「仮定」）。
  仮定は仮定と印します。データのふりをさせてはいけません。
- `PROJECT.md` と `docs/SEMANTIC_TREE.md`（第2段）、締められたもの：寸法を測るべきエンティ
  ティは木にあるものです。
- 以前のシステムにデータベースがあるなら：エージェントが推定ではなく実数を取り出せるよう、読
  み取り専用のアクセスを。接続文字列はリポジトリの外に保存し、変数の名前を調査に書き留めて。
- 最低限受け入れられる状態：木のどのエンティティにも出所付きの数字が少なくとも一つあること
  （いくつかが「仮定」でも構いません）。エージェントはあなたに仮定を問い直してきます。その要
  求こそ、この段が機能している証拠です。

> Before proposing any architecture we are going to size the system. Read `PROJECT.md` and the
> volume survey in `docs/VOLUME_SURVEY.md`. Distinguish primary data (facts only the business
> knows) from derived data (what can be computed from the primary data). Evaluate whether the
> primary data is complete enough to compute what follows; if any primary figure is missing, or
> is marked as an assumption, ask me for all the missing figures before going on. Never estimate
> a primary figure. If a previous system can be queried, use its real numbers and state where
> each came from. With the primary data complete, compute, showing the arithmetic: rows per year
> for the three largest tables, peak concurrency, data size at five years, and what breaks first
> if everything is multiplied by ten. Then present three options for persistence and concurrency,
> each with the cost of migrating to the others later. Do not choose: I choose. Do not write code.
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
> アーキテクチャを提案する前にシステムをサイジングします。`PROJECT.md` と
> `docs/VOLUME_SURVEY.md` のボリューム調査を読んでください。一次データ（事業だけが知る
> 事実）と派生データ（一次データから計算できるもの）を区別してください。一次データが以下を
> 計算するのに十分完全か評価してください。一次の数字が欠けているか、推定と印されているなら、
> 先へ進む前に足りない数字をすべて私に求めてください。一次の数字を決して推定しないでくだ
> さい。以前のシステムを参照できるなら、その実数を使い、それぞれの出所を述べてください。
> 一次データが完全になったら、計算を示しながら算出してください：最大の三テーブルの年間行数、
> ピーク時の並行性、五年後のデータ量、そしてすべてが十倍になったとき最初に壊れるもの。次に
> 永続化と並行性の三つの選択肢を、それぞれ後で他へ移行するコストとともに提示してください。
> 選ばないでください。私が選びます。コードを書かないでください。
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

何を求めているか、条項ごとに：一次と派生を区別すること（発明を防ぐ区別だ）。**足りない
一次データを求め、決して推定しないこと**。以前のシステムがあればその実数を出所とともに
使うこと。派生物を計算を見せて算出すること、あなたがやり直せるように。「十倍」のシナリオ、
最初に壊れるものを明らかにするもの。互いに移行するコスト付きの三つの選択肢、決定は「どれ」
だけでなく「間違えるといくらかかるか」だから。そして選ばず、コードも書かないこと。この段
は決定の段であって、構築の段ではないからだ。

**締め：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- エージェントが提示した三つの選択肢、読んだもの。そして少なくとも一つの計算を、あなたが手で
  やり直したもの（たとえば一番大きな表の年間行数）：同じ数にならなければなりません。
- エージェントが求めた一次データ。本当に取ってきたもの（ノートを見て、オーナーに聞いて）、そ
  してチャットで渡したもの。その場をしのぐためにあなたが推定したものが一つもないこと。
- あなたの選択。選択肢の記号と一行の理由付きで、あなたが、オーナーがいるならオーナーと一緒に
  決めたもの。
- 最低限受け入れられる状態：やり直した計算が一致し、仮定が出所付きのデータに変わり、選択肢が
  選ばれていること。計算が一致しないなら、締めないでください。質問してください。

> I choose option [B]. Record in `docs/SIZING.md`: the primary data with its source, the derived
> data with its arithmetic, the three options, the chosen one and why, and the decisions we are
> taking "just in case" even though they are not needed today (for example: the persistence
> interface is asynchronous from line one, even if the first engine is synchronous). Include the
> questions you asked and my answers.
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
> 選択肢[B]を選びます。`docs/SIZING.md` に記録してください：出所付きの一次データ、計算付き
> の派生データ、三つの選択肢、選んだものとその理由、そして今日は必要でなくても「念のため」
> 取る決定（例えば：永続化インターフェースは最初のエンジンが同期でも一行目から非同期）。
> あなたがした質問と私の答えを含めてください。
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

何を求めているか：出所と計算付きの完全な記録。選んだものと理由。そして書かれた非対称な
決定。暗黙のままでは守られないから。

**アーキテクチャ：**

**プロンプトを送る前に**、次のものが必要です。量を書くのはあなたで、エージェントでは
ありません。

- 前のプロンプトで閉じた `docs/SIZING.md`。出所つきの一次データ、計算つきの派生データ、選んだ
  選択肢、そして非対称な決定。システムの形はその数字に照らして選びます。数字がなければ、照らす
  相手がありません。
- システムの量を、それぞれの出所とともに規模調査（`docs/VOLUME_SURVEY.md`）に足したもの。利用者
  は何人か。関連するデータはどれだけか。顧客は何件で、保存するデータはどれだけか。一日あたり、
  顧客あたり、利用者あたりの取引は何件か。他のシステムとのインターフェースはいくつで、
  インターフェースごと・一日あたりの交換は何件か。人工知能を使う機能はいくつで、一日あたりの
  呼び出しは何回か。そして、そのどの行も名指していない、あなたのシステムに固有で特有のものすべ
  て。この最後の行は埋め草ではありません。システムの形が他人の一覧に照らして選ばれるのを防ぐ行
  です。
- 分からない量は、数字ではなく「分からない」と書いてください。エージェントはそれを求めてきます。
  その求めこそ、この段が機能している証拠です。ここで作られた数字は、あとで変えるのが最も高くつ
  く決定——システムの形——で支払うことになります。
- 最低限受け入れられる状態：サイジングが閉じていること、各量が値と出所を持つか「分からない」と
  書かれていること、そしてあなたに選ぶ時間があること。この選択は委譲できません。

> Now we are going to choose the shape of the system, against the numbers we have just measured
> and not by taste. Read `docs/SIZING.md`, `PROJECT.md` and the volume survey in
> `docs/VOLUME_SURVEY.md`. The magnitudes that force the shape are these, and they are facts of
> my business, never yours to estimate: how many users; how much relevant data; how many clients
> and how much stored data; how many transactions per day, per client and per user; how many
> interfaces with other systems and how many exchanges per interface per day; how many features
> will use artificial intelligence and how many calls to it per day; and whatever is particular
> to this system that none of those lines names. Evaluate whether those magnitudes are complete;
> if any one of them is missing, or is written as something I do not know, ask me for all the
> missing ones before going on, and never estimate one. With them complete, present the shape of
> the system along these axes, and for each axis give the option you recommend, the magnitude
> that forces it, and what it would cost to migrate to the other options later: one program or
> several that talk to each other; one persistence or a split one; which layers the system is
> divided into and whether each one can be deployed on its own; with or without a buffer between
> the parts that absorbs the peaks; and, when the magnitudes say the demand is high, what the
> system does so as not to saturate its own stack -- if it does nothing, say so in those words
> instead of leaving it out. Then, outside those axes, write what is particular to this system
> and no axis covers: that space is part of the answer and not an extra. Do not choose: I
> choose. Once I have chosen, record it in `docs/ARCHITECTURE.md`: the magnitudes with their
> source, the shape chosen axis by axis with the magnitude that forces it and the cost of
> migrating, what is particular to this system, what it does under high demand, and the
> questions you asked me with my answers. Do not write code.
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
> ここからは、いま測った数字に照らして、好みではなくシステムの形を選びます。`docs/SIZING.md`、`PROJECT.md`、そして `docs/VOLUME_SURVEY.md` の規模調査を読んでください。形を決めるのは次の量であり、これらは私の事業の事実で、あなたが推定するものでは決してありません。利用者は何人か。関連するデータはどれだけか。顧客は何件で、保存するデータはどれだけか。一日あたり、顧客あたり、利用者あたりの取引は何件か。他のシステムとのインターフェースはいくつで、インターフェースごと・一日あたりの交換は何件か。人工知能を使う機能はいくつで、一日あたりの呼び出しは何回か。そして、そのどの行も名指していない、このシステムに固有で特有のものすべて。これらの量が揃っているか評価してください。欠けているものがあれば、あるいは私が知らないと書かれていれば、先へ進む前に足りないものをすべて私に求め、どれも推定しないでください。揃ったら、次の軸でシステムの形を提示し、各軸について、あなたが推す選択肢、それを強いる量、そして後で他の選択肢へ移るのにかかる費用を挙げてください。プログラムは一つか、互いに話す複数か。永続化は一つか、分けるか。システムはどの層に分かれ、各層は単独で配備できるか。部分の間に、山を吸収する緩衝を置くか置かないか。そして、量が需要は高いと言うなら、自分のスタックを飽和させないためにシステムは何をするのか——何もしないなら、省くのではなくその言葉でそう言ってください。そのうえで、それらの軸の外に、どの軸も覆わない、このシステムに固有で特有のものを書いてください。その場は答えの一部であり、おまけではありません。あなたは選ばないでください。選ぶのは私です。私が選んだら、`docs/ARCHITECTURE.md` に記録してください。出所つきの量、それを強いる量と移行の費用を添えた軸ごとの選ばれた形、このシステムに固有のもの、需要が高いときに何をするか、そしてあなたが私にした質問と私の答えです。コードは書かないでください。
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

何を求めているか、条項ごとに：システムの形を**数字に照らして**選ぶこと、習慣に照らして選ばない
こと。量は私のものであり、推定せずに私に求めること——これは最初のプロンプトの同じ要求を、
取り消すのに最も高くつく決定に当てたものだ。固定した軸であること。どのシステムでも決まることは
あり、それは省略によってではなく目に見える形で決めたほうがよい。各軸が**それを強いる量を名指す**
こと。選ばれたアーキテクチャと、モデルの習慣から受け継いだアーキテクチャを分けるのは、それだけ
だ。移行の費用。問いは「どれか」だけではなく「間違えたらいくらかかるか」でもあるからだ。軸の外
の開いた場。軸の一覧はシステムに固有のものを覆わないし、UX-29 はその場を設計にも求めている。
需要が高いときに何をするかを、**何もしないときにも宣言すること**。「何もしない」は答えであり、
沈黙は答えではない。そして選ばないこと、コードを書かないこと。この段は依然として決定の段であり、
建設の段ではない。

## 3. 期待される成果物

`docs/SIZING.md`。内容：

- 日付と誰が決めたか。
- 一次データの表：値、出所（事業が報告 / 以前のシステムで計測）、日付。出所「推定」のもの
  は一つもない。
- 派生データの表：値、どの一次データから出るか、計算。
- 「十倍」のシナリオ：最初に壊れるもの。
- 番号付きの三つの選択肢、互いに移行するコスト付き。
- 選んだものと理由、一、二文で。
- 非対称な決定、リストで。
- エージェントがした質問と答え。

そして `docs/ARCHITECTURE.md` が次を備えていること：

- 日付と、誰が選んだか。
- 量と、その値と出所。出所が「仮定」のものは一つもないこと。
- 選ばれた形を軸ごとに：選択肢、それを強いる量、他へ移行する費用。
- 軸の外にある、このシステムに固有で特有のもの。
- 自分のスタックを飽和させないために需要が高いときにシステムが何をするか、または何もしないと言う
  一文。
- エージェントがした質問と、その答え。

## 4. 完全性の検証

- 出所「推定」または出所なしの一次データがあるか？ あるなら段は登れていない。エージェント
  は求めるべきだった。
- 各派生データはどの一次データからどんな計算で出るかを示しているか？ 一つの計算を手でやり
  直して合うか？
- 三つの選択肢があり、理由が書かれた一つが選ばれているか？
- ボリュームが十倍になったら何が起きるかを言っているか？
- 非対称な決定は書かれているか、暗黙のままか？
- エージェントは質問したか？ 一つも質問せずに数字を提示したなら、疑うこと。

- `docs/ARCHITECTURE.md` は存在し、日付と選んだ人が書かれているか。
- 各軸は、それを強いる量を名指しているか。横に数字のない軸は、書式をまとった好みだ。
- 他の選択肢へ移行する費用が、軸ごとに書かれているか。
- 軸の外に何か書かれているか。固有のものが何もないなら、形は他人の一覧に照らして選ばれたので
  あって、あなたのシステムに照らして選ばれたのではない。
- 需要が高いときに何をするかを言っているか。「何もしない」は数えるが、何も言わないのは数えない。

## 5. 警告サイン

- 三つの選択肢のシナリオが同じ結論に至る。エージェントは既に選んでいて、他の二つは形式の
  ために組んだ。
- 派生の数字が、元になる一次データより精度が高い（「約5,000家族」から「1,234,567行」）。
  その精度は偽物だ。
- 「十倍」のシナリオが「何も起きない」と言う。常に何かが起きる。見つからなかったなら、
  探さなかったのだ。
- 選ばれた形が、エージェントがいつも出してくるものであり、数字がどの行にも出てこない。測る前に
  選び、あとから正当化する材料を探したのだ。
- アーキテクチャの量が、エージェントが何も訊かずに、揃って切りのよい値で出てきた。推定したか、
  揃っているか見ずに規模調査から写したかのどちらかだ。
