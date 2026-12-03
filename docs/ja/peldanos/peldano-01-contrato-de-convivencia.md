# ステップ 1 — 共働の約束（段の契約）

**区間：** 立ち上げ。
**いつ：** 一度だけ、適格性の直後。痛手がそれを求めたときに見直す。
**形式：** 一回の送信、あなたの調整を一往復。
**規模：** すべてのプロジェクトで必須。すべての段のうち最も安く、最も多くの苛立ちを防ぐ。

## 何のためか

最初の一行のコードの前に、あなたとエージェントがどう働くかを書面にすること。形式的に
見えるがそうではない。エージェントが範囲を広げて「助け」たり、負債を後回しにしたり、
やったと思うことをやったと報告したりするのを防ぐものだ。私のツールではこのファイルを
`SQ.md`（品質基準）と呼ぶ。名前は重要ではない。内容が重要だ。

こう考えてほしい。エージェントは毎朝、昨日の記憶なしにやってくる新しい協力者だ。約束とは
初日にあなたが言うことであり、毎日読み返すものだ。書かなければ、毎回言わなければならず、
毎回少しずつ違う言い方になる。私が初めてこれを書いたのは、二週間にわたって毎セッション
同じことを繰り返していたときだった [Ref. 1](../REFERENCIAS.md#ref-1)。そこに書いたことは
システム工学では何も新しくなかった。新しかったのは、記憶のない誰かのためにそれを書かねば
ならないことだった。

## 1. 必要な文脈

ここに続くのは一般的なリストです。各プロンプトの前にあなたが作り終えていなければならない具体
的なファイルは、その内容と最低限受け入れられる状態とともに、第2節の、それぞれのプロンプトに
先立つ「プロンプトを送る前に」の枠に書いてあります。

- プロジェクトからは何もない。最初のファイルだ。
- あなたから：あなたの働き方の好み（言語、どう質問してほしいか、何を時間の無駄と考えるか、
  エージェントにどの程度の自律を与えるか）。

## 2. プロンプト

**最初：**

**プロンプトを送る前に**、次のものが存在していなければなりません。作るのはあなた（または業務
側とあなた）で、エージェントではありません：

- プロジェクトからは何も。これが最初に書かれるファイルです。第0段をすでに済ませているなら
  `docs/ELIGIBILITY.md` が存在していて、エージェントがそれを見るのは良いことですが、必須では
  ありません。
- あなたの仕事の好み。始める前に考えて、手元の短いリストに書き出しておきます（紙でも、リポジ
  トリに残したいなら `docs/MY_PREFERENCES.md` でも構いません）：会話は何語がよいか。どれくら
  い質問してほしいか（少なく、推奨付きで、か、たくさんか）。何を自分の時間の無駄だと考える
  か。どれだけの自律性を与えるか（独りでコミットしてよいか、独りでテスト環境にデプロイしてよ
  いか、本番には決して、か）。何は我慢できないか。エージェントはこれについて質問してきます。
  リストは、その場で即興せずに一行で答えられるようにするためのものです。
- プロジェクトのフォルダが作成されていて、そこでエージェントを開いていること。
- 最低限受け入れられる状態：その五つの問いのどれにも答えられること。出てくる約束は、あなたの
  答えと同じだけの出来にしかなりません。

> Before we write any code, we are going to set the working agreement between you and me. Write
> `docs/WORKING_AGREEMENT.md` with at least these rules, each with one line explaining what it
> prevents: (1) My time is sacred: do not ask me what you can resolve on your own, and when you do
> ask, ask in prose, with your recommendation. (2) Zero technical debt: whatever breaks is fixed
> at the root, with its regression test, in the same session. (3) Exact scope: no more and no less
> than what was asked; if you see something else, log it as a pending item, do not do it. (4)
> Documentation is updated in the same commit as the change. (5) Never report as done something
> you have not verified, and separate what you verified from what you believe in three boxes and
> not two: verified by a machine; verified without a gate, which is a human measurement anyone
> can repeat and that no guard watches; and believed. Whatever sits in the middle box names the
> gate that would turn it green and says who measured it and when; without those two it is a
> belief with a better name. (6) Speak my
> language. (7) Every figure you hand me that a decision rests on comes with its receipt: what it
> counted, how many it expected to count, what it depended on, and what it reports when you could
> not look; if it reads the same when you could not look, it is not a figure. (8) A command you
> present as read-only runs without permission to write, and a check that exercises a destructive
> operation runs where its statement cannot land: that nothing changed is measured, not promised.
> (9) After writing a file, read it back from disk and report what you read and not what you wrote:
> that it exists, that it has the size you expected, that it starts and ends where it should, and
> that it has no bytes nobody put there. It is the mechanism of rule (5) and not a rule beside it:
> the layer that writes is not the disk, and its answer is not a reading. (10) The name of a file
> that the method or a gate asks you for is protocol and does not get translated: it travels in the
> language the data declares, and what gets translated is what is inside it. If I ask you for the
> documentation in my language, that is about the content: a file renamed into my language leaves the
> step red with the work done and nobody able to see why.
> Add any rules you think this project needs, marked as proposals, and bring each one with the
> measured failure that made it necessary: a rule without its failure does not come in. There is
> no rule budget -- what needs a written reason is a rule with nothing behind it, not the ninth
> one -- and the total in force is counted by a gate and never by a line written by hand. If you
> need to know something
> about how I work in order to write this, ask me.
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
> コードを書く前に、あなたと私の間の共働の約束を定めます。`docs/WORKING_AGREEMENT.md` を
> 少なくとも次のルールで書いてください。それぞれ、何を防ぐかを説明する一行付きで：(1) 私の
> 時間は神聖です。自分で解決できることを私に聞かないでください。聞くときは散文で、あなたの
> 推奨とともに。(2) 技術的負債ゼロ。壊れたものは根本から、回帰テスト付きで、同じセッション
> で直します。(3) 正確な範囲。頼まれた以上でも以下でもなく。他に何か見つけたら、保留項目と
> して記録し、やらないでください。(4) 文書は変更と同じコミットで更新します。(5) 検証して
> いないことを決して完了として報告しないでください。そして、検証したことと信じていることを、二つではなく三つの箱に分けてください：機械が検証したもの。番人なしで検証したもの——誰でも繰り返せる人の計測で、どの番人も見張っていないもの。そして信じているもの。真ん中の箱に入るものは、それを緑にする番人の名を挙げ、誰がいつ計測したのかを言ってください。その二つがなければ、それは名前のよい思い込みにすぎません。(6) 私の言語で話してください。(7) あなたが私に渡す数字のうち、何かを決めるのに使う
> ものはすべてレシートを伴います：何を数えたか、いくつ数える予定だったか、何に依存した
> か、そして見ることができなかったときに何を報告するか。見ることができなかったときに
> 同じに読めるなら、それは数字ではありません。(8) 読み取り
> 専用として提示するコマンドは書き込みの許可なしで走らせ、破壊的な操作を行使する確認は、その命令
> が着地できない場所で走らせてください。何も変わらなかったことは測るのであり、約束するのでは
> ありません。(9) ファイルを書いたあとは、ディスクから読み直し、書いた内容ではなく読んだ内容を
> 報告してください。存在すること、予期した大きさであること、始まりと終わりがあるべきところに
> あること、誰も置いていないバイトがないこと。これはルール(5)の仕組みであって、その隣に並ぶ別の
> ルールではありません。書き込む層はディスクではなく、その返事は読み取りではありません。(10)
> 方法やゲートがあなたに求めるファイルの名前はプロトコルであり、訳しません。名前はデータが
> 宣言する言語で旅をし、訳されるのは中にあるものです。私が自分の言語でドキュメントを求めるとき、
> それは中身のことです。私の言語に改名されたファイルは、仕事が済んでいるのに段を赤のまま残し、
> しかも誰にもその理由が見えません。
> このプロジェクトに必要だと思うルールを、提案と
> して印して追加してください。そのひとつひとつを、それを必要にした計測済みの不具合とともに持ってきてください：自分の不具合を持たないルールは入りません。ルールの予算はありません——書かれた理由が必要なのは、後ろに何もないルールであって、九番目のルールではありません——そして有効なルールの総数は番人が数え、手で書かれた一行が数えることは決してありません。これを書くために私の働き方について知る必要があれば、私に聞い
> てください。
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

何を求めているか：十の最低限のルール、それぞれが防ぐ失敗とともに（それがルールを助言
ではなくルールにする）。プロジェクト固有のルールを提案するが、あなたが受け入れるか拒否
できるよう提案として印すこと。そしてあなたについて知る必要があることを質問すること。
一つも質問せずに起草された約束は疑わしい。エージェントは一緒に働く相手を知らないのだ。

**締め：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- エージェントが書いた `docs/WORKING_AGREEMENT.md` の草案。あなたが全部読んだもの。エージェ
  ントが提案した各ルールについて、あなたの判定：受け入れるか、拒むか、そして拒むなら一行の理
  由。それがプロンプトの空欄 [X, Y] と [Z] に入り、埋めるのはあなたです。
- あなたの働き方について聞かれたことへの答え。すでにチャットで与えてあること。
- 最低限受け入れられる状態：判定のない提案ルールが一つも残っていないこと。受け入れも拒みもし
  なかったルールは、受け入れたかのように約束に残ります。

> I accept rules 1 to 10 and your proposals [X, Y]; I reject [Z] because [reason]. Every proposal
> that stays comes with the measured failure that made it necessary, in its own line: a rule
> without its failure does not stay, whatever the count, and the total in force is counted by a
> gate and not by a line written by hand. Finalize the
> agreement with today's date and a version number. Then add to the project file the
> instruction to read this agreement at the start of every session.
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
> ルール1から10とあなたの提案[X、Y]を受け入れます。[Z]は[理由]のため拒否します。残る提案はどれも、それを必要にした計測済みの不具合とともに、その行に書かれていること：自分の不具合を持たないルールは、数がいくつであろうと残りません。そして有効なルールの総数は番人が数え、手で書かれた一行が数えるのではありません。今日の日付
> とバージョン番号で約束を確定してください。その後、プロジェクトファイルに、毎セッションの
> 最初にこの約束を読むという指示を追加してください。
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

何を求めているか：日付とバージョンで約束を確定し、毎セッション読まれるようプロジェクト
ファイルに結び付けること。その結び付けなしには約束は存在するが作用しない。

## 3. 期待される成果物

`docs/WORKING_AGREEMENT.md`（または `SQ.md`、または `CONTRATO.md`）。内容：

- 日付とバージョン。
- 番号付きの各ルール、一、二文で、防ぐ失敗とともに。
- プロジェクト固有のルール、そうと印されて。
- 末尾に、エージェントは変更を提案するが単独では約束を編集しない、という一行。

そしてプロジェクトファイル（`PROJECT.md` または `CLAUDE.md`）に、毎セッションの最初に
これを読むよう命じる一行。

## 4. 完全性の検証

- 十の最低限のルールが、それぞれ防ぐ失敗とともにあるか？ ルール(7)と(8)は附属書H のレシート
  の二つの規則（CQ-19 と CQ-20）の**行動版**であり、その文面の写しではない。附属書はシステム
  の道具にレシートを要求し、この約束は会話のなかでエージェントが渡す数字のうち、判断がそれに
  依るものにそれを要求する。そして(9)はもう一つのルールではなく、(5)の**仕組み**である。
  「書いた」と「書かれている」のあいだには、誰も読んでいないディスクがある。そして(10)だけは
  振る舞いの話ではなく**住所**の話である。ファイルの名前は別の部品がそれを探す住所なので、
  自分の言語でドキュメントを求めることは中身を求めることであり、名前を求めることでは決してない。
- (5)はその三つの箱を持っているか。そして真ん中の箱に入っているものは、それを緑にする番人の名を挙げ、誰がいつ計測したのかを言っているか。その二つがなければ「番人なしで検証した」は名前のよい思い込みであり、その箱は逃げ道になる。ある具体的な主張が正しい箱に入っているかどうかを判断するのはあなただ：それはどの検査も見ることができない。
- 有効なルールの総数を言っているのは番人か、それとも手で書かれた一行か。数ではなく計数器を訊くこと：方法が計測した唯一の実在の約束は、一つの数字を言いながら別の数を持っていた。番人がそれを数えるまで。
- 願望として書かれたルールがあるか（「…するよう努める」「可能な限り…」）？ あるなら役に
  立たない。ルールは守られるか守られないかだ。
- プロジェクトファイルは毎セッションこれを読むよう命じているか？
- エージェントはあなたの働き方について少なくとも一つ質問したか？ 何も聞かずにすべて起草
  したなら疑わしい。あなたを知らない。

## 5. 警告サイン

- 約束に、それを必要にした計測済みの不具合を持たないルールがある。**それ**が信号であり、量ではない：約束を守れないものにするのは、ルールが何本あるかではなく、誰も正当化できないルールが一本あることだ。天井として置かれた数字は、方法を最も丁寧に適用したプロジェクトを——方法が求めたことをやったという理由で——違反に置き、受け継いだシステムの道は初日に赤で生まれることになる。総数は番人が数える。
- あるルールが「エージェントは必要と考えるときにこの約束を修正できる」と言っている。だめ。
- 二週間後、エージェントが約束が禁じることをして誰も気づかない。約束が読まれていない。
  プロジェクトファイルでの結び付けを見直すこと。
