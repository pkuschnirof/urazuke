# ステップ 18 — 脆弱性の走査と解決、連鎖の中で、そして暦とともに（段の契約）

**区間：** 本番リリース。
**いつ：** 本番リリースのフェーズで、第15段の後（走査は継続的インテグレーションで走る）、最
初のデプロイの前に：開いたP0があるものは昇格しない。その後は各プッシュで、そしてプッシュがな
くても独自の暦（週次）で。あなたが何も変えなくても新しい脆弱性は現れるからだ。レガシーでは、
最初の実行はN3の一部（監査のセキュリティの次元）であり、発見は速度の印とともにバックログに入
る。
**形式：** 組み立てて走らせるのに一回の送信。その後は自動で、あなたが読む報告とともに。
**規模：** ユーザーを持つことになるすべてのプロジェクトで必須：依存関係と秘密の走査は交渉の
対象ではない。静的解析と設定の基準線は比例的。

## 何のためか

第13段の監査は、ときどき新鮮な目でシステムを見る。この段はただ一つのこと、セキュリティを、い
つも、機械で見る。両者は補い合う：監査は判断力を要するものを見つけ（誰も持つべきでなかった管
理者の扉 [Ref. 40](../REFERENCIAS.md#ref-40)）、走査は根気を要するものを見つける（昨日は既知の
脆弱性を持っていなかったが今日は持っている依存関係 [Ref. 41](../REFERENCIAS.md#ref-41)）。最初
の正式なセキュリティ監査は、セキュリティが一度チェックを付けるリストではなく定期的なルーチン
だと私を納得させた [Ref. 23](../REFERENCIAS.md#ref-23)。この段はそのルーチンを機械にしたもの
だ。

そして書いておきたいルールが一つ：**依存関係の更新は変更である**。だから他のどんな変更とも同
じようにループから入る。回帰もエンドツーエンドもなしの「脆弱性を閉じるためにバージョンを上げ
た」は、金曜日に本番を壊す最もよくある形だ。

**初心者の方へ。** *脆弱性*とは、誰かが侵入したり、データを盗んだり、システムに本来すべきで
ないことをさせたりするのに使える欠陥のことです。この段が機械で探すものには四種類あります。*
依存関係*の中：あなたのシステムが使う他人のソフトウェア部品（どれに既知の欠陥があるかを列挙
する公開のデータベースがあり、CVEという番号で識別されます）。*コード*の中：*静的解析*はコー
ドを実行せずに読み、危険なパターンを探します。たとえば*インジェクション*（利用者がフォームに
書いたものを、データベースが命令として解釈してしまうこと）。*履歴*の中：いつかリポジトリに保
存された秘密（パスワード、鍵）は、後で消してもそこに残り続けます。そして*設定*の中：必要のな
かった開いたポート、既定のパスワード、欠けている*セキュリティヘッダ*（サーバーがブラウザを守
るために送る指示）。

**そして、脆弱性ではないが同じ一巡で運ばれるもの、ライセンス。** あなたのシステムが使う他人のソフトウェアの部品はどれも、それで何をしてよいかを言う許可を伴って届く。広いものもある——使え、売れ、こちらに請求するな——。使ったことを言うよう求めるものもある。そしてもっとも厳しいものは、あなたが自分のプログラムを配布するなら、自分のコード全体を公開するよう求める。その部品は赤い札を付けて来ない。たいていは依存関係の木の三段下にあり、別の部品が連れてきたものであり、誰も選んでいない。方法はそれを**棚卸しして警告する**——許容的でないどのライセンスを内側に抱えているか、配布する日に何を義務づけられるかを告げる——。そして、その帰結を受け入れるのか部品を取り替えるのかは**あなたが決める**。受け入れるライセンスの一覧を宣言するのはあなたである。何が受け入れられるかは製品の引き渡し方に依存するからだ。自分のサーバーで走る体系と、顧客が自分の場所に設置する体系は、同じ一覧を持たない。

## 1. 必要な文脈

ここに続くのは一般的なリストです。各プロンプトの前にあなたが作り終えていなければならない具体
的なファイルは、その内容と最低限受け入れられる状態とともに、第2節の、それぞれのプロンプトに
先立つ「プロンプトを送る前に」の枠に書いてあります。

- 継続的インテグレーション（第4段と第15段）、走査が走るところ。
- 環境の調査：どのサーバー、どのコンテナ、どのポート。設定の基準線のために。
- 以前の監査（13、またはN3）。既知のものを報告させないために。
- 何がP0かについてのあなたの基準：侵入を許すもの、個人データを露出するもの、統制なしに請求や
  送信を許すもの。
- 受け入れるライセンスの一覧と、製品の配布のしかた。ライセンスの棚卸しはその一覧に対して対照され、方法はそれを作り出さないからである。

## 2. プロンプト

**最初（組み立て、走らせ、提案する）：**

**プロンプトを送る前に**、次のものが存在していなければなりません。作るのはあなた（または業務
側とあなた）で、エージェントではありません：

- 各プッシュで走っている継続的インテグレーション（第4段と第15段）、十分なクォータとともに：
  走査は実行ごとに分を足します。あといくつ残っているか調べてください。
- `docs/ENVIRONMENTS_SURVEY.md`、サーバー、あればコンテナ、公開されたポート、ドメインを管理
  するのは誰かとともに。エージェントがどの基準線を当てるべきか知るためです。
- `docs/AUDIT_[日付].md`（第13段またはN3）。既知のものを報告しないために。
- プロンプトの空欄のための、あなたのP0の基準を二行で。ほとんどのシステムでは：認証情報なしに
  侵入を許すもの、個人データを露出するもの、統制なしに請求、送信、削除を許すもの。
- 設定の基準線のための、サーバーへのエージェントの読み取りアクセス。与えないなら、その部分は
  未走査のままになり、エージェントはそう言わなければなりません。
- 受け入れるライセンスの一覧を、三行でもよいので書いたもの。まだ決めていないならそう言うこと。報告はそれを宣言されていないものとして——つまり「誰もライセンスを見なかった」として——印をつけ、勝手に作り出すことはしない。
- 最低限受け入れられる状態：継続的インテグレーションが走り、クォータを知っていて、何がP0かを
  書いたこと。

> We are going to scan this system for vulnerabilities and fix what matters before production.
> Set up, in continuous integration, on every push and also on a weekly schedule: (1) a scan of
> every dependency against the known vulnerability databases; (2) static analysis of the code for
> the common classes of defect (injection, insecure deserialization, path traversal, weak
> cryptography, hard-coded secrets, insecure defaults); (3) a secrets scan over the whole
> repository history; (4) a check of the server and container configuration against a baseline
> (exposed ports, default credentials, permissions, security headers, transport encryption). Run
> all of it now and write `docs/SECURITY_[date].md` with every finding: where, the risk, the
> evidence, the priority (P0 must be fixed now by my criteria: [criteria]; P1 before production;
> P2 when possible), and whether a fix exists (an upgrade, a patch, a configuration change). If a
> part cannot be scanned from where you are, say so and mark it as not scanned; do not pass it as
> clean. Then propose the fixes for every P0 and P1, one pending item each. Do not apply any
> upgrade yet: an upgrade is a change and goes through the full routine.
>
> And in the same pass, inventory the LICENCE of everything this project drags in: every
> dependency, the transitive ones included, with its name, its version and its licence,
> contrasted against the list of licences I accept: [accepted licences]. For every licence
> outside that list, say what it obliges the day I distribute the product -- what would have to
> be published, what would have to be credited, what could not be done -- and not its name
> alone; a licence you could not determine is reported as undetermined and never as permissive.
> If I have not declared the list, report it as not declared instead of assuming one. The
> licences do not block: you inventory and warn, I accept the consequence or replace the piece,
> and whichever I choose gets written down beside its entry with the date.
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
> このシステムの脆弱性を走査し、本番の前に重要なものを直します。継続的インテグレーションの中
> に、各プッシュで、そして週次の暦でも、次を組み立ててください：(1) 既知の脆弱性のデータベー
> スに対する各依存関係の走査。(2) よくある種類の欠陥（インジェクション、安全でないデシリアラ
> イズ、パストラバーサル、弱い暗号、コードに直接書かれた秘密、安全でない既定値）についての
> コードの静的解析。(3) リポジトリの履歴全体に対する秘密の走査。(4) サーバーとコンテナの設定
> の、基準線に対する検証（公開されたポート、既定の認証情報、権限、セキュリティヘッダ、通信の
> 暗号化）。今すべて走らせ、`docs/SECURITY_[日付].md` に各発見を書いてください：どこで、リス
> ク、証拠、優先度（P0は私の基準で今すぐ直すもの：[基準]。P1は本番の前。P2はできるときに）、
> そして修正が存在するか（更新、パッチ、設定の変更）。あなたのいる場所から走査できない部分が
> あれば、そう言って未走査と印してください。きれいだと見なさないでください。その後、各P0とP1
> の修正を、一つにつき一つの保留項目として提案してください。まだどの更新も適用しないでくださ
> い：更新は変更であり、完全なルーチンを通ります。
>
> そして同じ一巡で、このプロジェクトが引きずっているすべてのもののライセンスを棚卸ししてほしい。各依存関係、別の依存関係が連れてきたものも含めて、その名前、そのバージョン、そのライセンスとともに、私が受け入れるライセンスの一覧——[受け入れるライセンス]——に対して対照して。その一覧から外れる各ライセンスについては、製品を配布する日に私が何を義務づけられるのか——何を公開しなければならないか、何を帰属表示しなければならないか、何ができなくなるか——を、その名前だけでなく教えてほしい。あなたが決定できなかったライセンスは、不定として報告し、けっして許容的としては報告しないこと。私が一覧を宣言していなければ、勝手に想定せず、宣言されていないものとして報告してほしい。ライセンスはブロックしない。あなたが棚卸しして警告し、私が帰結を受け入れるか部品を取り替える。そして私が選んだことは、その項目の隣に日付とともに書かれて残る。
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

何を求めているか：走査の各層（依存関係、コード、履歴の中の秘密、設定、そして各依存関係のライセンス）を、連鎖の中で**そ
して暦とともに**。新しい脆弱性はあなたの次のプッシュを待たないからだ。第13段の形をした報告、
「きれい」の代わりに「未走査」の条項付きで。私が与えるP0の基準。そしてループを通さずに更新す
ることの禁止。それが壊れた金曜日を避けるものだ。

**締め（直してゲートにする）：**

**プロンプトを送る前に**、次のものを手元に用意しておいてください：

- あなたが読んだ `docs/SECURITY_[日付].md`、二つの発見を検証したもの（証拠を求めてくださ
  い）。
- プロンプトの空欄のための、承認した修正のリスト。各依存関係の更新については、それが変更であ
  り回帰とエンドツーエンドを走らせることになるという自覚。
- 最低限受け入れられる状態：判定のないP0が一つもないこと。

> Fix [list], each as its own pending item, with its test proved red where a test applies (an
> injection that no longer passes, a header that is now present, a secret that is now refused),
> and with the regression suite and the end-to-end suite green after every upgrade. Run the scan
> again and show me it is clean of P0 and P1. Make the scan a gate in `docs/GATES.md`: nothing is
> promoted to production with an open P0, and a new P1 opens a pending item automatically. Record
> the policy, the schedule and what is not covered in `docs/SECURITY.md`.
>
> And write the licence inventory in that same `docs/SECURITY.md`, with my decision beside every
> entry outside my list -- accepted with its consequence, or to be replaced -- with who decided
> and when, and with the schedule on which it is refreshed, because the licence of a dependency
> can change between two versions and an upgrade brings the new one in without anybody looking.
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
> [リスト]を直してください。それぞれを独自の保留項目として、テストが当てはまるところではその
> テストを赤で証明して（もう通らなくなったインジェクション、今はあるヘッダ、今は拒否される秘
> 密）、そして各更新の後に回帰とエンドツーエンドのテスト群が緑であること。走査をもう一度走ら
> せ、P0とP1がきれいであることを見せてください。走査を `docs/GATES.md` のゲートにしてくださ
> い：開いたP0があるものは本番に昇格せず、新しいP1は自動で保留項目を開きます。方針、暦、そし
> て覆われていないものを `docs/SECURITY.md` に記録してください。
>
> そして、その同じ `docs/SECURITY.md` にライセンスの棚卸しを書いてほしい。私の一覧から外れる各項目の隣に私の決定——帰結込みで受け入れたのか、取り替えるのか——を、誰が決めたのかといつ決めたのかとともに、そしてそれを見直す暦とともに。依存関係のライセンスは二つのバージョンの間で変わりうるし、更新は誰も見ないまま新しいものを連れてくるからである。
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

何を求めているか：修正ごとに一つの保留項目、可能なところでは第8段の赤とともに（テストなしに
直された脆弱性は次のリファクタとともに戻る）。証拠としての繰り返された走査。そしてゲートへの
変換。それが、誰も見ていないときにこの段を生かし続けるものだ。

## 3. 期待される成果物

- 走査が、そのすべての層とともに、各プッシュで、そして週次で走っていること。
- ライセンスの棚卸しが、あなたの一覧から外れる各ライセンスの義務と、その隣に書かれたあなたの決定とともにあること。
- `docs/SECURITY_[日付].md`、発見と未走査のものとともに。`docs/SECURITY.md`、方針、暦、ゲー
  ト、覆われている範囲とともに。
- P0とP1が直されていること。それぞれ保留項目と、当てはまるところではテストとともに。
- `docs/GATES.md` の中のゲート。

## 4. 完全性の検証

- 走査の最後の実行へのリンクを求めること：緑ですか、そして何日のものですか？
- 報告は何を走査**しなかった**かを言っていますか？
- 各P0に、証拠とともに閉じられた保留項目があるか、日付とともに開いた保留項目がありますか？
- 既知の脆弱性を持つ依存関係を、ブランチにわざと入れるよう求めること：連鎖は赤になりますか？
- 次の予定された走査がいつ走るか知っていますか？
- 棚卸しは各依存関係のライセンスを携えているか。別の依存関係が連れてきたものも含めて。そして、決定できなかったものは、許容的としてではなく不定として現れているか。
- あなたの一覧から外れる各ライセンスは、配布する日に何を義務づけるかとともに、そしてあなたの決定——帰結込みで受け入れたのか、取り替えるのか——を、誰がいつ決めたかとともに、隣に携えて現れているか。

## 5. 警告サイン

- 一か月以上動いているシステムで、走査が一度目できれいに通った。ほとんどの場合それは真実では
  ない：層が一つ抜けているか、履歴ではなくブランチだけを走査した。
- 「発見を閉じるために」一つのコミットで十の依存関係が更新された。そのコミットには前も後もな
  い。壊れた金曜日が待っている。
- 走査はあるがゲートではない。誰も読まない報告を生み出す。
- 保留項目も日付も署名もなしに「受け入れられた」P0がある。
- 報告がすべてのライセンスは許容的だと言い、ひとつも名指していない。実際の木でそれが本当であることはほとんどない。推移的なものを巡回していないか、不定のものをきれいなものとして数えたかである。
- あなたの一覧の外のライセンスが「受け入れ済み」と印されているのに、あなたは書面で受け入れていない。
