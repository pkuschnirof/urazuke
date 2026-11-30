# ステップ 11 — 生産者と消費者の対称性、そしてアンチパターンの記録（段の契約）

**区間：** ループ。
**いつ：** システムの二つの部分間の契約に触れる各保留項目とともに。契約の地図は、既に画面と
サーバーがある二つ目の機能ブロックを開くときに構築する。アンチパターンの記録は、何かが二度
目に壊れるたびに育つ。
**形式：** ループ内で自動。加えて痛手ごとに育つファイル。
**規模：** 対称性は常に必須。生産者/消費者の地図は単一モジュールのプロジェクトでは任意で、
画面とサーバーが分かれた途端に必須。

## 何のためか

一方の端（サーバー、ロボット、データベースのスキーマ）を変えたら、もう一方の端（画面、
カウンタ、消費者）を同じコミットで変えさせること。さもなければ遅かれ早かれ乖離し、ユーザー
は一方である数字を、他方で別の数字を見る [Ref. 26](../REFERENCIAS.md#ref-26)。そして既に
一度払った誤りは、二度払わないよう記すこと [Ref. 2](../REFERENCIAS.md#ref-2)。

背後にある一般原則、共済組合で課し、すべてのシステムに通用するもの
[Ref. 27](../REFERENCIAS.md#ref-27)：**すべてのリストには一人の所有者しかいない**。テーブル
の列、注文の可能な状態、何かが待つ理由：システムの一つの部分（生産者）だけがそれを定義し、
他のすべてはそこから読む。同じリストのコピーが二つあった途端、一方は古い。どちらかを知る
だけだ。第2段のセマンティックツリーは、そのリストが最初に宣言される場所だ。エンティティの
状態はそこにあり、コードはそれを単一の源から読まねばならない。

## 1. 必要な文脈

ここに続くのは一般的なリストです。各プロンプトの前にあなたが作り終えていなければならない具体
的なファイルは、その内容と最低限受け入れられる状態とともに、第2節の、それぞれのプロンプトに
先立つ「プロンプトを送る前に」の枠に書いてあります。

- システムのどの部分が何を消費するかの地図：どの画面がどのサービスを読むか、どのプロセスが
  どのテーブルに書くか。なければ最初のプロンプトが構築する。
- アンチパターンの記録 `docs/GOTCHAS.md`、空でも。

## 2. プロンプト

**地図を構築するために（一度）：**

**プロンプトを送る前に**、次のものが存在していなければなりません。作るのはあなた（または業務
側とあなた）で、エージェントではありません：

- 機能ブロックが少なくとも一つ構築されたシステム。部分と部分のあいだに契約がなければ、作る地
  図はありません。
- `docs/SEMANTIC_TREE.md` が最新であること：リスト（状態、種類、理由）はそこで宣言されてい
  て、地図は木と一致しなければなりません。
- リポジトリの外に住み、システムの何かを生産するか消費する部分の、あなたが書いたリスト（ロ
  ボット、データベースを読む表計算、別のチームのプロセス）。エージェントには見えなくても地図
  に載せてもらうためです。一つもないなら、ないと言ってください。
- 最低限受け入れられる状態：エージェントがリポジトリ全体を読めること、そして外に何があるかを
  あなたが伝えたこと。

> Build `docs/PRODUCER_CONSUMER_MAP.md`: for every contract in the system (a service, a table,
> a file format, a list of values), who produces it and who consumes it. If there are parts of
> the system you cannot access or do not understand, tell me instead of leaving them out of the
> map.
>
> And the map carries one more family, which is the ports you doubled for testing:
> `ports_with_a_test_double`, with `ports_total`, how many ports of the system have a double, and
> `ports_with_a_crossing_run`, how many of those have at least one run that crosses them to the real
> other side; and then, per port, its adapter, its double, and `crossing_run`: the exact command,
> and what it reached on the other side, which is `browser`, `operating_system`, `database`,
> `network` or `none`. The other side is whatever the port is doubling, and another double is never
> the other side (Annex H, CQ-21.1). `none` is a declared hole and it is worth more than silence: a
> port whose double no run crosses is where four dead controls fit underneath a green suite. Do not
> write a crossing run you did not run, and count a port with no crossing run inside `ports_total`
> instead of leaving it out so the figure reads better.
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
> `docs/PRODUCER_CONSUMER_MAP.md` を構築してください：システムのすべての契約（サービス、
> テーブル、ファイル形式、値のリスト）について、誰がそれを生産し誰が消費するか。アクセス
> できない、または理解できないシステムの部分があれば、地図から外す代わりに私に教えてくだ
> さい。
>
> そして地図はもう一つの族を持ちます。テストのためにあなたがダブルを置いたポートです。
> `ports_with_a_test_double`、そして `ports_total`、システムのいくつのポートがダブルを持つか、
> `ports_with_a_crossing_run`、そのうちいくつが本当の向こう側まで通り抜ける走行を少なくとも一つ
> 持つか。そのうえでポートごとに、そのアダプタ、そのダブル、そして `crossing_run`、すなわち正確
> なコマンドと、向こう側で何に届いたか——`browser`、`operating_system`、`database`、`network`、
> または `none`。向こう側とはそのポートがダブルで置き換えているものであり、別のダブルは決して向
> こう側ではありません（付録 H、CQ-21.1）。`none` は宣言された穴であり、沈黙より価値があります。
> どの走行も通り抜けないダブルを持つポートこそ、緑のテスト群の下に死んだ四つのコントロールが収ま
> る場所です。走らせていない走行を書かないでください。そして通り抜ける走行のないポートは、数字が
> よく見えるように外に出すのではなく、`ports_total` の中に数えてください。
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

何を求めているか：二つの側を持つ契約の目録、そしてこの段に合わせた形の完全性の条項：見え
ないものは宣言され、省略されない。隠れた穴のある地図は、地図がないより悪い。

そして D-087 が加えること。テストのダブルを置いたポートの族である。ダブルを持つポートは、生産者と
消費者の対称性の最も純粋な形である——アダプタが、ビューが消費するイベントを生産する——そして同時
に、方法が危険を一点に集める場所でもある。ビューが検証可能になるようにとダブルを置くことを促しなが
ら、その一点を見る走行を一つも求めていなかったからである。それを通り抜ける走行の列が、穴を**宣言さ
れた**穴に変える。プログラムが見られるのは、その列があり、向こう側に何があるかを名指していること。
それが本当かどうかを決めるのは、そのコマンドを読む人である。それは付録 H に書かれていて、ここで模
擬されているのではない。

**ルーチン（共働の約束に入れる）：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- `docs/PRODUCER_CONSUMER_MAP.md`、構築され、あなたが見直したもの：契約を一つ選んで、その両
  側があなたの知っているものかを確かめてください。
- `docs/WORKING_AGREEMENT.md`、ルーチンが入る先。
- 最低限受け入れられる状態：地図が存在し、少なくとも最初のブロックの契約が載っていること。

> Before closing any change that touches a contract, look up every consumer in the map and
> update them in the same commit. Always prefer that the producer defines the list (columns,
> causes, states) and the consumer reads it, rather than each keeping its own copy. If the map
> does not have that relationship, add it.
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
> 契約に触れる変更を閉じる前に、地図で各消費者を探し、同じコミットで更新してください。
> 常に、生産者がリスト（列、理由、状態）を定義し消費者がそれを読む方を、それぞれが自分の
> コピーを持つより優先してください。地図にその関係がなければ、追加してください。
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

何を求めているか：反射としての対称性（閉じる前に相手側を探す）、一人の所有者を持つリスト
のルール、そして地図が使われるにつれて自然に保守されること。

**何かが二度目に壊れたとき：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- 二度目だという証拠：一度目の保留項目かコミット。あなたが突き止めて（`docs/PENDING.md` の閉
  じた保留項目から探して）、プロンプトと一緒に貼れるようにしておきます。その参照がなければ、
  エージェントは何も検出できない一般的なアンチパターンを記録します。
- `docs/GOTCHAS.md`、空でも作ってあること。見出しに形式を書いて：匂い、根本原因、直し方、次
  はどう早く気づくか。
- 最低限受け入れられる状態：一度目を日付か保留項目の番号で名指しできること。

> This has happened to us before. Record it in `docs/GOTCHAS.md` with: how it smells (the early
> sign), the root cause, the fix, and how to detect it next time before it hurts. And add, if
> possible, a test or an automatic check that detects it.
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
> これは以前にも起きました。`docs/GOTCHAS.md` に記録してください：どう匂うか（早期の兆候）、
> 根本原因、修正、そして次回痛む前にどう検知するか。そして可能なら、それを検知するテスト
> または自動チェックを追加してください。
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

何を求めているか：アンチパターンの固定形式（匂い、根本原因、修正、早期検知）、そして何より
自動検証：記されたが自動化されていないアンチパターンは、人やセッションが変われば繰り返す。

## 3. 期待される成果物

- `docs/PRODUCER_CONSUMER_MAP.md`：生産者と消費者付きの契約のリスト。
- 契約に触れる各コミットに：更新された消費者、メッセージ内で名前付き。
- `docs/GOTCHAS.md`：アンチパターンごとに一項目、四つの部分（匂い、根本原因、修正、事前の
  検知法）と最初の発生日付き。
- 地図のなかに、テストのダブルを持つポートの族。`ports_total`、`ports_with_a_crossing_run`、そし
  てポートごとに、そのアダプタ、そのダブル、それを通り抜ける走行と、向こう側で届いたもの。
## 4. 完全性の検証

- 地図から契約を一つ選び、エージェントに各消費者がどこでそれを読んでいるか見せるよう求める
  こと。誰かがリストの自分のコピーを持っているなら、負債がある。
- 二つの異なる画面に表示される数字があるか？ 比べること：同じか？
- GOTCHASの各項目に四つの部分があるか？
- 既にGOTCHASにあった誤りが繰り返されたか？ そうなら、自動検証が欠けている。
- ダブルを持つポートを一つ取り、その走行を読む。そのコマンドはブラウザ、オペレーティングシステ
  ム、データベース、ネットワークまで通り抜けているか。それとも別のダブルで止まっているか。`none`
  の `crossing_run` は正直である。別のダブルを名指すものは、嘘をつく緑である。
## 5. 警告サイン

- 同じ値が複数のファイルに手書きで現れる（サーバーと画面に「PENDIENTE」「APROBADA」）。
  コピーが二つ。一方は乖離する。
- サーバーへの変更がサーバーのテストの緑で閉じられ、誰も画面に触れなかった。
- GOTCHASに「事前にどう検知するか」の部分のない項目がある。逸話であって、アンチパターン
  ではない。
- 地図にポートの族がなく、プロジェクトにはテストのダブルがある。ポートは方法が危険を集める場所で
  ある。地図になければ、誰も見に行かない。
