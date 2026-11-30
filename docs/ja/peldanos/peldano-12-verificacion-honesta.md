# ステップ 12 — 誠実な検証と釣り合った報告（段の契約）

**区間：** ループ。
**いつ：** 各保留項目の各報告で、プロジェクト全体を通じて。エージェントがあなたに言う
すべてが持つべき形だ。
**形式：** ルーチン。エージェントの各報告が持つべき形。
**規模：** すべてのプロジェクトで必須、例外なし。何もコストがかからず、オーナーがコードを
読まずに済むようにするものだ。

## 何のためか

コードを読まないのなら、エージェントの報告は信頼できなければならない。楽観的でなく、
「見かけ上完全」でもなく、信頼できる。これが方法の本当に新しいところだ：コードの書き手が
証拠も作り、正しいときも間違っているときも同じ自信のある声でそうする。だから証拠は自身を
証明しなければならず、報告は検証したことと信じていることを分けなければならない。この
ルールは六月に書き [Ref. 8](../REFERENCIAS.md#ref-8)、十月に、認証エラーが「success」と
いう表示で報告されたとき、再び必要になった [Ref. 43](../REFERENCIAS.md#ref-43)。

モデルが過剰に報告しがちな理由を理解すること。悪意ではない。役に立ち完全であるよう訓練
されており、「これは検証できなかった」と言う報告は「完了」と言う報告より役に立たないと
感じられるからだ。だから悪い知らせ、盲点、やらなかったことを**明示的に求める**こと。求め
なければ、くれない。隠すからではなく、答えの一部と考えないからだ。

## 1. 必要な文脈

ここに続くのは一般的なリストです。各プロンプトの前にあなたが作り終えていなければならない具体
的なファイルは、その内容と最低限受け入れられる状態とともに、第2節の、それぞれのプロンプトに
先立つ「プロンプトを送る前に」の枠に書いてあります。

- なされた仕事と、それを求めた保留項目。
- 共働の約束（第1段）。既にやっていないことの告知を禁じており、そのルール(9)が書き込みの
  検証の**やり方**を言っている：ディスクから読み直し、読んだ内容を報告する。

## 2. プロンプト

**ルーチン（共働の約束に入れる。各報告に適用）：**

**プロンプトを送る前に**、次のものが存在していなければなりません。作るのはあなた（または業務
側とあなた）で、エージェントではありません：

- `docs/WORKING_AGREEMENT.md`（第1段）、ルーチンが入る先。
- そのセッションであなたが頼んだことのリスト、あなたが書いたもの（依頼の項目）。報告と突き合
  わせるためです。プロンプトは各項目を一つずつ扱うよう求めていて、あなたはいくつあったかを
  知っていなければなりません。
- 最低限受け入れられる状態：これ以上は何も。このルーチンは一度貼れば、ずっと効きます。

> When you report, separate three blocks: VERIFIED (what you tested, with the command and its
> output), BELIEVED (what you think works but did not test, and why not), and BLIND SPOTS (what
> you cannot see from where you are: another environment, real data, the user's browser). Cover
> every item I asked for, one by one, even when the answer is "I did not do it". No claim
> without its proof next to it. Do not say "done": say what is done and how you know it. If
> something went wrong, say it first.
>
> When you report, also report the Annex H groups: what was measured, what
> only warns and why, and which rule is switched off with its reason, who
> authorised it and its review date. Report the two dashboard figures with
> the fingerprint they were computed with (catalogue version, active and
> switched-off rules, frontend adapter, tool versions) and with the account
> of any movement. No figure closes a block: the green is decided rule by
> rule, and a switched-off rule with no written exception turns the whole
> report red.
>
> When what you report is a finding about how we work and not about what we built, close it with
> the fixed key `findings_by_destination`: each finding assigned to `product` if the defect is in
> the system, `method` if it is in the method being followed, `tool` if it is in the tool that
> runs it, and written into the register of that destination. A defect of the method or of the
> tool filed in the product's register is a defect nobody is ever going to fix.
>
> And when this closing touches manual test cases, declare its reach with three fixed keys:
> `cases_touched`, how many cases this closing touches; `cases_with_an_execution_row`, how many of
> those a person has signed with a date and a name; and `executed_by`, who signed them. When the
> answer is none, say it in so many words: a case that is written and that nobody ran is not half a
> verification, it is zero with the appearance of one (Annex H, CQ-21.2). Read the figures from the
> signed execution tables and from nothing else, never from your own reading of the system.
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
> 報告するときは三つのブロックに分けてください：検証済み（テストしたこと、コマンドとその
> 出力付き）、信じている（動くと思うがテストしなかったこと、そしてなぜか）、盲点（あなたの
> いる場所から見えないもの：別の環境、実データ、ユーザーのブラウザ）。私が頼んだ各項目を
> 一つずつ網羅してください。答えが「やらなかった」でも。隣に証拠のない主張はなし。「完了」
> と言わないでください。何が完了し、どうしてそれを知っているかを言ってください。何かが
> うまくいかなかったなら、最初に言ってください。
>
> 報告するときは、付録Hのグループも報告してください：何を測ったか、何が警告だけかとそ
> の理由、どのルールが切られているか、その理由・承認した人・見直し日。ダッシュボードの
> 二つの数値は、それを計算した指紋（カタログ版、有効なルールと切られたルール、フロント
> エンドのアダプタ、ツールの版）と、あらゆる動きの根拠とともに報告してください。どの数
> 値もブロックを閉じません。緑はルールごとに決まり、書面の例外なしに切られたルールは報
> 告全体を赤にします。
>
> あなたが報告するものが、何を作ったかではなく、どう働いているかについての発見であるときは、
> 固定のキー `findings_by_destination` で締めてください：各発見を、欠陥がシステムにあるなら
> `product`、従っている方法にあるなら `method`、それを走らせる道具にあるなら `tool` に
> 割り当て、その行き先の記録に書いてください。方法や道具の欠陥を製品の記録に書くことは、
> 誰も直さない欠陥です。
>
> そしてこの閉鎖が手動のテストケースに触れるときは、その到達を三つの固定の鍵で宣言してください。
> `cases_touched`、この閉鎖がいくつのケースに触れるか。`cases_with_an_execution_row`、そのうちい
> くつを人が日付と名前つきで署名したか。そして `executed_by`、誰が署名したか。答えが「ゼロ」であ
> るときは、はっきりそう言ってください。書かれたのに誰も走らせなかったケースは半分の検証ではな
> く、検証に見えるゼロです（付録 H、CQ-21.2）。数字は署名された実行の表から、そしてそこからだけ出
> てきます。あなた自身のシステムの読みからは決して出てきません。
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

何を求めているか、条項ごとに：三つのブロック、報告を誠実にする構造（証拠付きの検証済み、
なぜテストしなかったかの理由付きの信じている、見えないもの）。項目ごとの網羅、何も
「忘れられ」ないように。各主張の隣の証拠。そっけない「完了」の禁止。そして悪い知らせを
最初に。モデルは最後か永遠に残しがちだから。

そして D-080 以降は行き先です。方法の欠陥を製品の記録に送る報告は、正直であってなお役に
立ちません。直せたはずの人がそれを知らされなかったからです。記録は三つあり、ルーチンが
それを名指します。

**あなたの「まだ壊れている」に対して：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- あなたの検証。あなたが見ている場所（テスト環境、あなたのブラウザ）で行い、見たものを書き留
  めたもの：どのURLで、システムがバージョンを表示するならどのバージョンで、何をして、何を期
  待して、何が起きたか。
- 直しが含まれているとエージェントが言ったバージョン番号かコミット。前の報告から写したもの。
- 最低限受け入れられる状態：「[URL] を見て、バージョン [N] が見えて、[これ] をして、[これ]
  が起きる」と言えること。それがなければ「まだ壊れている」はただの印象で、エージェントは印象
  を診断することになります。

> Before diagnosing again, compare the version running where I see the problem with the version
> that contains your fix. Tell me both. If they differ, the problem is publication, not code.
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
> 再び診断する前に、私が問題を見ている場所で動いているバージョンと、あなたの修正を含む
> バージョンを比べてください。両方を教えてください。違うなら、問題はコードではなく公開
> です。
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

何を求めているか：「まだ壊れている」に対してゼロから診断し直すのではなく、まずバージョン
を比べること。「まだ壊れている」の半分は、リポジトリにはあるがあなたが見ている場所にない
修正だ [Ref. 45](../REFERENCIAS.md#ref-45)。

## 3. 期待される成果物

エージェントの各報告に：

- 三つのブロック（検証済み / 信じている / 盲点）、どれかが空でも。
- 頼んだ各項目に一行、その状態付き。
- 各「検証済み」に：コマンドと出力、またはテストとその結果、または数字とその計器。
- うまくいかなかったこと、最後ではなく最初に。
- そして報告が、作ったものについてではなく、どう働いているかについての発見を生むときは、
  `findings_by_destination`：各発見にその行き先——製品、方法、道具——をつけ、その行き先の
  記録に書きます。
- そして閉鎖が手動のケースに触れるとき、`cases_touched`、`cases_with_an_execution_row`、
  `executed_by`。答えがゼロであるときは、はっきりそう書く。
## 4. 完全性の検証

- 三つのブロックはあるか？「信じている」と「盲点」が常に空なら、エージェントは誠実では
  ない。見ていないものは常にある。
- 「検証済み」ブロックから無作為に主張を一つ選ぶこと：隣に証拠があるか？ 再現できるか？
- 頼んだ各項目を網羅しているか、それとも「忘れられた」ものがあるか？
- 悪い知らせは最初にあるか？
- そっけなく「完了」と言ったことがあるか？ 約束違反だ。
- 系のものではない発見に、行き先が割り当てられ、それぞれの記録に開かれましたか。方法と道具は
  製品の記録からは直りません。
- 報告は、この閉鎖がいくつの手動ケースに触れ、そのうちいくつを人が署名したかを言っているか。その
  数字がケースのファイルにしかないなら、誰も読まない。探しに行かなければならない数字は、誰も止め
  ない。
## 5. 警告サイン

- 盲点が一つもない報告が十連続。誰もすべては見えない。ブロックは真実ではなく習慣で空だ。
- 「検証済み」ブロックに「動くはず」のような文がある。変装した「信じている」だ。
- 報告が変更より長い。釣り合った報告は言うべきことを言う。膨らんだ報告は量で何かを覆って
  いる。
- 報告はそのブロックが検証済みだと言い、そのブロックの手動ケースは実行の表が空である。書かれたこ
  とは走ったことではない。
