# Passo 9 — Qualidade do código verificada por máquina, com comporta (contrato do degrau)

**Fase:** ciclo.
**Quando:** monta-se uma vez, ao abrir o primeiro bloco funcional (assim que termina o arranque),
e a partir daí roda sozinho em cada commit, como comporta da integração contínua; cada pendência
se fecha com a qualidade em verde, depois do teste em vermelho (8) e antes do caso de teste
manual (10). No fechamento de cada bloco e antes de cada implantação, o relatório de qualidade se
lê com o dono. Num legado, a primeira corrida é a linha base e os achados entram na lista de
pendências com a sua marca de velocidade.
**Forma:** um único disparo para montar; depois, rotina de cada mudança e leitura por bloco.
**Tamanho:** obrigatório no seu nível mínimo em todo projeto (um linter e um limite de tamanho na
cadeia); completo, com testes de mutação incluídos, em qualquer projeto com usuários. Os testes de
mutação ficam como reforço opcional só quando não há usuários reais (uma ferramenta interna, um
protótipo que mais ninguém roda).

## Para que serve

O dono não lê o código, e esse é o ponto do método. Mas o código existe, alguém vai mantê-lo (o
próximo agente, o próximo desenvolvedor), e um código que funciona hoje e é ilegível amanhã é
dívida que se cobra no mês três. Se ninguém o lê, **uma máquina tem que olhá-lo**: ferramentas
que, em cada commit, medem o que um revisor humano olharia e o convertem num número com um
limite. Eu fiz isso em todos os meus projetos, sem nomeá-lo como degrau, e uma auditoria de
qualidade me devolveu um componente de mais de duas mil linhas e um arquivo de projeto de quase
dez mil [Ref. 41](../REFERENCIAS.md#ref-41): nenhum dos dois teria passado um limite de tamanho
escrito. A catraca estática, que impede que um número de qualidade piore
[Ref. 35](../REFERENCIAS.md#ref-35), é a forma que dou a este degrau.

O que se mede por máquina, em ordem de importância: que o código respeite um estilo único (o
*linter* e o *formatador*); que nenhuma função nem nenhum arquivo passe de um tamanho; que a
*complexidade* de cada função fique abaixo de um limite; que não haja código duplicado nem código
morto; que as dependências estejam declaradas e usadas; que a *cobertura* dos testes nunca baixe
(a catraca); e, se a linguagem permitir, que os tipos fechem. Nada disto substitui o teste em
vermelho: um código impecável pode estar errado. O que evita é o código correto que ninguém pode
voltar a tocar.

E a peça que deixo de tratar como reforço opcional em qualquer projeto com usuários: os **testes
de mutação**. Deixei-os como "opcional, recomendado" numa versão anterior deste documento, e uma
avaliação externa do método me fez notar a contradição: se a Parte F diz que a mutação é, até onde
sei, a única medida que nos estudos de 2026 distinguiu os testes que provam dos que decoram, não
faz sentido deixá-la fora de "completo" justamente nos projetos onde mais um teste decorativo
prejudica alguém. Uma ferramenta planta erros de propósito no código (troca um "maior" por "maior ou
igual", apaga uma linha, inverte uma condição) e roda os testes; cada erro que os testes não
capturam é um *mutante que sobrevive*, e a proporção de capturados é a pontuação. É a medida que
complementa o vermelho demonstrado do degrau 8: o vermelho prova que um teste vigia a mudança de
hoje; a mutação mede quanto a bateria inteira vigia. E é, até onde sei, a única que nos estudos
de 2026 distinguiu os testes que provam dos que decoram (Parte F do documento principal).

**Se você está começando.** Um *linter* é um programa que lê o código e marca o que está mal
escrito ou é perigoso (uma variável que não se usa, uma comparação que sempre dá o mesmo), como o
corretor ortográfico de um processador de texto. Um *formatador* o arruma com um estilo único
(recuos, espaços) para que todo o código pareça escrito pela mesma mão. A *complexidade* de uma
função é quantos caminhos diferentes ela pode tomar (cada "se" a aumenta); uma função com
quarenta caminhos ninguém entende. *Código duplicado* é o mesmo bloco copiado em dois lugares: no
dia em que se conserta um, o outro fica errado. A *cobertura* é que porcentagem do código é
executada por algum teste. E uma *catraca* é um mecanismo que só deixa melhorar: o número de hoje
é o piso de amanhã. Os *testes de mutação* são um programa que quebra o código de propósito, uma
mudança pequena por vez, e olha se algum teste percebe; se nenhum percebe, esse pedaço de código
não está vigiado.

**E uma coluna que faltava, que entra com D-084: o documento de cumprimento diz quem verificou
cada critério.** `docs/CODE_QUALITY.md` e `docs/USABILITY.md` informam resultado por resultado desde
a âncora 3, e até 2026-11-02 não diziam **quem o disse**, então um critério que um programa verifica
e um critério que uma pessoa julga liam-se igual. Não é uma hipótese: no ciclo que medi, um documento
de cumprimento teve de ser corrigido e **seis** critérios passaram de «verificado» a «não
verificável», ficando um só verificado, porque o verificador dos outros era uma pessoa que nunca
executou os casos. O agente não mentiu: o documento não tinha onde dizer de quem era o critério.

O que entra é a declaração com o seu denominador, que é a mesma peça que `CQ-19.1` pede a qualquer
instrumento: `criteria_total` —quantas regras do catálogo se aplicam ao projeto, contando as que
ninguém verificou—, `criteria_verified_by_a_program`, `criteria_verified_by_a_person` —assinadas, com
nome e data— e `verification_debt`. E, critério por critério, `verified_by` com o **instrumento que o
catálogo já declara** para essa regra: não o escolhe o agente, sai do dado, que desde que existe diz
que um `manual_case` é julgado por uma pessoa e devolve «passou ou falhou, com um nome e uma data». A
regra que isto deixa: um critério cujo instrumento é `manual_case` e não tem assinatura escreve-se
`not_verifiable` e nunca como cumprido. Um critério que tem de ser julgado por uma pessoa e que
ninguém julgou não é um critério em regra: é um critério à espera da sua pessoa, e tem de se ler
assim.

## 1. Contexto necessário

O que segue é a lista genérica. Os arquivos concretos que você tem que ter prontos antes de cada
prompt, com o seu conteúdo e o seu estado mínimo, estão na seção 2, no bloco "Antes de enviar o
prompt" que precede cada um.

- A integração contínua rodando em cada push (degrau 4).
- O primeiro bloco funcional aberto, com ao menos uma pendência construída: sem código não há
  qualidade que medir.
- A sua decisão sobre os limites, ou a disposição de aceitar os que o agente propuser, com razão.
- A auditoria anterior (13, ou N3 num legado), se houve.

## 2. Prompts

**Inicial (montar a comporta):**

**Antes de enviar o prompt**, isto tem que existir, e você o faz (ou o negócio com você), não o
agente:

- A integração contínua rodando em cada push (degrau 4), e quanta cota resta a você: as
  verificações de qualidade acrescentam minutos.
- Ao menos uma pendência do primeiro bloco construída e fechada com o degrau 8, para que haja
  código real para medir e não o esqueleto vazio.
- A sua decisão sobre dois limites, escrita numa linha: o tamanho máximo de um arquivo e de uma
  função (para começar, trezentas linhas e quarenta), e se a cobertura só pode subir. O resto o
  agente propõe e você aprova.
- Num legado: `docs/AUDIT_[data].md` (N3), para que o agente não reporte o conhecido e a primeira
  corrida seja a linha base.
- Estado mínimo aceitável: a cadeia roda, há código de uma pendência fechada, e você escreveu os
  dois limites.

> We are going to make the code quality verified by machine, because nobody is going to read the
> code. Set up, in continuous integration, on every push: (1) a linter and a formatter with one
> configuration for the whole repository, failing the build on any violation; (2) limits on the
> size of every file and every function ([file lines] and [function lines]) and on the complexity
> of every function, failing the build when exceeded; (3) detection of duplicated code and of dead
> code (unused functions, variables, imports, dependencies); (4) a test coverage report with a
> ratchet: the measured coverage of today becomes the floor, and the build fails if it drops; (5)
> type checking if the language allows it. Run all of it now on the current code and write
> `docs/CODE_QUALITY.md` with: the tools, the configuration, every limit with its current measured
> value, and the list of what fails today with where it is. Do not fix anything yet: what fails
> today becomes pending items, and I decide which limits apply now and which are raised with a
> date. Make the whole set a gate in `docs/GATES.md`: nothing is merged with quality red.
>
> Extend this gate to the screen frontier, as Annex H section 4 declares: no
> business rule inside a screen, one typed client for every server call, one
> home for shared state, no user-visible string outside the translation
> catalogue, a stable identifier and role on every interactive element,
> styling only through tokens, and automatic basic accessibility checks.
> Every rule carries its stable id, its severity and its named verifier; the
> thresholds and the exceptions are declared by me in the project
> configuration file, and a rule switched off with no written exception is a
> failure of the gate, not a decision. `docs/CODE_QUALITY.md` and
> `docs/USABILITY.md` report result by result, never as a single number. The
> catalogue is `docs/ANEXO_HEURISTICAS.md`: cite it, do not copy it.
>
> And the compliance documents say who verified, which is not the same thing as what was verified.
> `docs/CODE_QUALITY.md` and `docs/USABILITY.md` carry at their head four declarations, each one under
> its fixed key in English even when the file is in my language: `criteria_total`, how many rules of
> the catalogue apply to this project, counting the ones nobody has verified yet;
> `criteria_verified_by_a_program`, how many of those a program verified, with the command next to the
> figure; `criteria_verified_by_a_person`, how many a person signed, with a name and a date; and
> `verification_debt`, `none` when every criterion has its verifier, or `pending_verifier` and then the
> criteria nobody has verified yet, with who owes each verification and since when. Then, criterion by
> criterion, `verified_by` with the instrument the catalogue declares for that rule -- `auto_gate`,
> `matrix_query`, `e2e_per_profile` or `manual_case` -- read from the data and never chosen by you. And
> the rule this exists for: a criterion whose instrument is `manual_case` and carries no signature is
> written `not_verifiable`, never as met. A criterion a person has to judge and nobody judged is not a
> criterion in good standing: it is a criterion waiting for its person, and it has to read that way.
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

> [pt]
> Vamos fazer com que a qualidade do código seja verificada por máquina, porque ninguém vai ler o
> código. Monte, na integração contínua, em cada push: (1) um linter e um formatador com uma só
> configuração para todo o repositório, que façam a construção falhar diante de qualquer
> violação; (2) limites ao tamanho de cada arquivo e de cada função ([linhas por arquivo] e
> [linhas por função]) e à complexidade de cada função, que façam a construção falhar ao serem
> ultrapassados; (3) detecção de código duplicado e de código morto (funções, variáveis,
> importações e dependências sem uso); (4) um relatório de cobertura de testes com catraca: a
> cobertura medida hoje passa a ser o piso, e a construção falha se baixar; (5) verificação de
> tipos se a linguagem permitir. Rode tudo agora sobre o código atual e escreva
> `docs/CODE_QUALITY.md` com: as ferramentas, a configuração, cada limite com o seu valor medido
> atual, e a lista do que hoje falha com onde está. Não conserte nada ainda: o que hoje falha se
> converte em pendências, e eu decido que limites se aplicam já e quais se sobem com data. Faça do
> conjunto uma comporta em `docs/GATES.md`: nada se funde com a qualidade em vermelho.
>
> Estenda esta comporta até a fronteira da tela, como o Anexo H declara na
> sua seção 4: nenhuma regra de negócio dentro de uma tela, um único cliente
> tipado para cada chamada ao servidor, um único lugar para o estado
> compartilhado, nenhum texto visível fora do catálogo de traduções,
> identificador e papel estáveis em todo elemento interativo, estilos apenas
> por tokens e verificações automáticas básicas de acessibilidade. Cada
> regra leva o seu identificador estável, a sua severidade e o seu
> verificador com nome; os limites e as exceções são declarados por mim no
> arquivo de configuração do projeto, e uma regra desligada sem exceção
> escrita é uma falha da comporta, não uma decisão. `docs/CODE_QUALITY.md` e
> `docs/USABILITY.md` informam resultado por resultado, nunca como um único
> número. O catálogo é `docs/ANEXO_HEURISTICAS.md`: cite-o, não o copie.
>
> E os documentos de cumprimento dizem quem verificou, que não é o mesmo que o que se verificou.
> `docs/CODE_QUALITY.md` e `docs/USABILITY.md` levam na sua cabeça quatro declarações, cada uma com a
> sua chave fixa em inglês mesmo que o arquivo esteja no meu idioma: `criteria_total`, quantas regras
> do catálogo se aplicam a este projeto, contando as que ninguém verificou ainda;
> `criteria_verified_by_a_program`, quantas dessas um programa verificou, com o comando ao lado da
> cifra; `criteria_verified_by_a_person`, quantas uma pessoa assinou, com nome e data; e
> `verification_debt`, `none` quando cada critério tem o seu verificador, ou `pending_verifier` e então
> os critérios que ninguém verificou ainda, com quem deve cada verificação e desde quando. Depois,
> critério por critério, `verified_by` com o instrumento que o catálogo declara para essa regra
> —`auto_gate`, `matrix_query`, `e2e_per_profile` ou `manual_case`—, lido do dado e nunca escolhido por
> você. E a regra pela qual isto existe: um critério cujo instrumento é `manual_case` e não tem
> assinatura escreve-se `not_verifiable`, nunca como cumprido. Um critério que tem de ser julgado por
> uma pessoa e que ninguém julgou não é um critério em regra: é um critério à espera da sua pessoa, e
> tem de se ler assim.
>
> Quando você precisar de uma decisão minha, peça-a com as quatro partes da UX-28
> (`docs/ANEXO_HEURISTICAS.md`) e nesta ordem: os dados que tornam a pergunta necessária,
> enumerados; um parágrafo de no máximo cinco linhas que os ligue e deixe ver a dúvida; a pergunta
> com as suas respostas possíveis enumeradas; e a sua recomendação. Diga-o na profundidade técnica
> que o projeto declarou em `communication_depth` —`beginner`, `decision_maker` ou `technical`—;
> se o projeto não declarou nenhuma, use `decision_maker`.
>
> Quando o que precisas não é uma decisão mas averiguar algo — o que serve aos usuários, ou que
> forma o desenho tem de tomar —, pede-o aberto, como conversa, com as quatro exigências da UX-29
> (`docs/ANEXO_HEURISTICAS.md`): sem lista de respostas numeradas, porque a lista seria escrita por
> quem ainda não sabe; nomeando o que não sabes e por que importa, uma coisa de cada vez; deixando
> esse espaço aberto também no desenho, antes de qualquer opção; e antes de completar uma regra de
> desenho de baixo nível que o desenho não diz, diz-me o que vais inferir e de onde o tiras, e
> pergunta-me se tenho regras próprias para isso. Na dúvida entre decidir e averiguar, trata a
> pergunta como das que averiguam.
>
> Antes de propor como algo vai ser tratado, pergunta-me até onde a cobertura tem de chegar e
> escreve-o em `coverage_depth` — `demo`, `production` ou `enterprise`: quem o declara é o
> projeto, não há valor por omissão e, se não estiver declarado, não suponhas nenhum. Diz-me nessa
> mesma pergunta que o que se constrói pede conhecimento profissional e que a diferença entre uma
> demonstração e um produto profissional são justamente os casos que ficam de fora. Depois
> investiga o assunto em profundidade e traz, com as oito exigências da UX-31
> (`docs/ANEXO_HEURISTICAS.md`): o caso geral, o caso mais complexo, as casuísticas menores que
> enriquecem a solução e os casos de borda que saem do uso mais complexo que o quadro funcional
> torna previsível, enumerados em todas as suas variantes; um quadro que os resolva a todos e não
> um remendo por caso; de cada caso, onde o investigaste, as tuas alternativas e o que custa; e a
> pergunta de se há algum caso que eu acrescentaria e que tu não viste. O esforço qualificas tu; o
> que fica dentro e o que fica fora escolho eu, e o que fica fora fica escrito como deixado de
> fora.
>
> Responda no meu idioma.

O que estou pedindo: as cinco verificações que um revisor humano faria, feitas por máquina e com
a construção em vermelho como consequência, porque uma verificação que não bloqueia é um
conselho; os limites com o seu valor medido, para que o limite saia do número e não de uma
opinião; a catraca de cobertura, que é a peça que faz com que a qualidade não se degrade sozinha;
e **não consertar nada ainda**, porque num sistema com código já escrito a primeira corrida
sempre dá vermelho e a decisão sobre o que se conserta agora e o que se tolera com data é minha.

**Rotina (vai no contrato de convivência):**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- `docs/CODE_QUALITY.md` lido por você: você entende cada limite e por que está ali?
- A sua decisão sobre a lista do que hoje falha: o que se conserta agora (uma pendência cada um) e
  o que se tolera com data, escrita no mesmo arquivo.
- `docs/WORKING_AGREEMENT.md`, onde vai a rotina.
- Estado mínimo aceitável: a comporta está em verde ou cada vermelho tem pendência ou data.

> Every pending item is closed with the quality gate green: linter, formatter, size and
> complexity limits, no new duplication, no dead code, coverage at or above the ratchet. A quality
> failure is fixed in the same commit, never silenced with an exception, and a limit is never
> raised to pass; if a limit must change, say so with the reason and I decide. At the close of
> every block, show me `docs/CODE_QUALITY.md` with the numbers of the block against the previous
> one.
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

> [pt]
> Toda pendência se fecha com a comporta de qualidade em verde: linter, formatador, limites de
> tamanho e complexidade, sem duplicação nova, sem código morto, cobertura igual ou maior que a
> catraca. Uma falha de qualidade se conserta no mesmo commit, nunca se silencia com uma exceção,
> e um limite nunca se sobe para passar; se um limite tiver que mudar, diga-o com a razão e eu
> decido. No fechamento de cada bloco, mostre-me `docs/CODE_QUALITY.md` com os números do bloco
> contra o anterior.
>
> Quando você precisar de uma decisão minha, peça-a com as quatro partes da UX-28
> (`docs/ANEXO_HEURISTICAS.md`) e nesta ordem: os dados que tornam a pergunta necessária,
> enumerados; um parágrafo de no máximo cinco linhas que os ligue e deixe ver a dúvida; a pergunta
> com as suas respostas possíveis enumeradas; e a sua recomendação. Diga-o na profundidade técnica
> que o projeto declarou em `communication_depth` —`beginner`, `decision_maker` ou `technical`—;
> se o projeto não declarou nenhuma, use `decision_maker`.
>
> Quando o que precisas não é uma decisão mas averiguar algo — o que serve aos usuários, ou que
> forma o desenho tem de tomar —, pede-o aberto, como conversa, com as quatro exigências da UX-29
> (`docs/ANEXO_HEURISTICAS.md`): sem lista de respostas numeradas, porque a lista seria escrita por
> quem ainda não sabe; nomeando o que não sabes e por que importa, uma coisa de cada vez; deixando
> esse espaço aberto também no desenho, antes de qualquer opção; e antes de completar uma regra de
> desenho de baixo nível que o desenho não diz, diz-me o que vais inferir e de onde o tiras, e
> pergunta-me se tenho regras próprias para isso. Na dúvida entre decidir e averiguar, trata a
> pergunta como das que averiguam.
>
> Antes de propor como algo vai ser tratado, pergunta-me até onde a cobertura tem de chegar e
> escreve-o em `coverage_depth` — `demo`, `production` ou `enterprise`: quem o declara é o
> projeto, não há valor por omissão e, se não estiver declarado, não suponhas nenhum. Diz-me nessa
> mesma pergunta que o que se constrói pede conhecimento profissional e que a diferença entre uma
> demonstração e um produto profissional são justamente os casos que ficam de fora. Depois
> investiga o assunto em profundidade e traz, com as oito exigências da UX-31
> (`docs/ANEXO_HEURISTICAS.md`): o caso geral, o caso mais complexo, as casuísticas menores que
> enriquecem a solução e os casos de borda que saem do uso mais complexo que o quadro funcional
> torna previsível, enumerados em todas as suas variantes; um quadro que os resolva a todos e não
> um remendo por caso; de cada caso, onde o investigaste, as tuas alternativas e o que custa; e a
> pergunta de se há algum caso que eu acrescentaria e que tu não viste. O esforço qualificas tu; o
> que fica dentro e o que fica fora escolho eu, e o que fica fora fica escrito como deixado de
> fora.

O que estou pedindo: que a qualidade seja parte do fechamento de cada pendência e não uma tarefa
à parte; a proibição de silenciar (um modelo diante de um linter em vermelho tende a acrescentar
a exceção em vez de consertar, porque é mais rápido) e de subir o limite; e a leitura por bloco,
que é o único momento em que você olha os números.

**Obrigatório em qualquer projeto com usuários (opcional só sem usuários reais): testes de
mutação.**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- A comporta de qualidade montada e em verde, com a cobertura medida em `docs/CODE_QUALITY.md`.
- Ao menos um bloco funcional fechado com o degrau 8, para que haja testes para mutar.
- A sua decisão sobre o escopo, escrita numa linha: todo o código (caro, e só faz sentido uma
  vez, como linha base) ou só as linhas mudadas por cada pendência (o normal).
- Estado mínimo aceitável: há cobertura medida e há um bloco fechado.

> Add mutation testing to the quality gate, [on the whole codebase | only on the lines changed by
> each pending item]: a tool that plants small deliberate bugs in the code (a flipped condition, a
> deleted line, a changed operator) and runs the tests. Run it now and write in
> `docs/CODE_QUALITY.md`: the tool, the scope, the number of mutants planted, how many the tests
> killed, how many survived and where. Do not fix anything yet: every surviving mutant in code
> that matters becomes a pending item for a test that catches it, and I decide which ones matter.
> From now on, report the mutation score at the close of every block next to the coverage, and
> treat a drop as a quality failure.
>
> And in the row of every affirmation whose test you just mutated, write in
> `docs/PROFILE_MATRIX.md` the mutant that test caught: the row is where the
> coverage of an affirmation can be counted, and a mutant that survived leaves
> that cell empty (Annex H, CQ-28.3).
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

> [pt]
> Acrescente testes de mutação à comporta de qualidade, [em todo o código | só nas linhas mudadas
> por cada pendência]: uma ferramenta que planta erros pequenos de propósito no código (uma
> condição invertida, uma linha apagada, um operador trocado) e roda os testes. Rode-a agora e
> escreva em `docs/CODE_QUALITY.md`: a ferramenta, o escopo, a quantidade de mutantes plantados,
> quantos os testes mataram, quantos sobreviveram e onde. Não conserte nada ainda: cada mutante
> que sobrevive em código que importa se converte numa pendência para um teste que o capture, e
> eu decido quais importam. De agora em diante, relate a pontuação de mutação no fechamento de
> cada bloco junto à cobertura, e trate uma queda como uma falha de qualidade. Responda no meu
> idioma.
>
> E na linha de cada afirmação cuja prova acabas de mutar, anota em `docs/PROFILE_MATRIX.md` o
> mutante que essa prova apanhou: a linha é onde a cobertura de uma afirmação se pode contar, e um
> mutante que sobreviveu deixa essa célula vazia (Anexo H, CQ-28.3).
>
> Quando você precisar de uma decisão minha, peça-a com as quatro partes da UX-28
> (`docs/ANEXO_HEURISTICAS.md`) e nesta ordem: os dados que tornam a pergunta necessária,
> enumerados; um parágrafo de no máximo cinco linhas que os ligue e deixe ver a dúvida; a pergunta
> com as suas respostas possíveis enumeradas; e a sua recomendação. Diga-o na profundidade técnica
> que o projeto declarou em `communication_depth` —`beginner`, `decision_maker` ou `technical`—;
> se o projeto não declarou nenhuma, use `decision_maker`.
>
> Quando o que precisas não é uma decisão mas averiguar algo — o que serve aos usuários, ou que
> forma o desenho tem de tomar —, pede-o aberto, como conversa, com as quatro exigências da UX-29
> (`docs/ANEXO_HEURISTICAS.md`): sem lista de respostas numeradas, porque a lista seria escrita por
> quem ainda não sabe; nomeando o que não sabes e por que importa, uma coisa de cada vez; deixando
> esse espaço aberto também no desenho, antes de qualquer opção; e antes de completar uma regra de
> desenho de baixo nível que o desenho não diz, diz-me o que vais inferir e de onde o tiras, e
> pergunta-me se tenho regras próprias para isso. Na dúvida entre decidir e averiguar, trata a
> pergunta como das que averiguam.
>
> Antes de propor como algo vai ser tratado, pergunta-me até onde a cobertura tem de chegar e
> escreve-o em `coverage_depth` — `demo`, `production` ou `enterprise`: quem o declara é o
> projeto, não há valor por omissão e, se não estiver declarado, não suponhas nenhum. Diz-me nessa
> mesma pergunta que o que se constrói pede conhecimento profissional e que a diferença entre uma
> demonstração e um produto profissional são justamente os casos que ficam de fora. Depois
> investiga o assunto em profundidade e traz, com as oito exigências da UX-31
> (`docs/ANEXO_HEURISTICAS.md`): o caso geral, o caso mais complexo, as casuísticas menores que
> enriquecem a solução e os casos de borda que saem do uso mais complexo que o quadro funcional
> torna previsível, enumerados em todas as suas variantes; um quadro que os resolva a todos e não
> um remendo por caso; de cada caso, onde o investigaste, as tuas alternativas e o que custa; e a
> pergunta de se há algum caso que eu acrescentaria e que tu não viste. O esforço qualificas tu; o
> que fica dentro e o que fica fora escolho eu, e o que fica fora fica escrito como deixado de
> fora.

O que estou pedindo: a medida que a cobertura não dá (a cobertura diz que código foi executado; a
mutação diz que código está vigiado); o escopo restrito às linhas mudadas, que é o que faz com que
o custo se possa pagar em cada pendência; **não consertar nada ainda**, porque decidir que mutante
importa é meu; e a pontuação no fechamento de cada bloco, junto à cobertura, com uma queda tratada
como vermelho.

## 3. Resultado esperado

- O linter, o formatador, os limites, a detecção de duplicação e código morto, a cobertura com
  catraca e os tipos, rodando em cada push e em vermelho quando corresponde.
- `docs/CODE_QUALITY.md` com ferramentas, configuração, limites com valor medido, e a lista do
  que falha com a sua pendência ou a sua data.
- A comporta em `docs/GATES.md` e a rotina no contrato.
- Em qualquer projeto com usuários: a pontuação de mutação em `docs/CODE_QUALITY.md`, por bloco,
  junto à cobertura, e uma pendência por cada mutante que sobrevive em código que importa.

- Na cabeça de `docs/CODE_QUALITY.md` e de `docs/USABILITY.md`: `criteria_total`,
  `criteria_verified_by_a_program`, `criteria_verified_by_a_person` e `verification_debt`; e,
  critério por critério, `verified_by` com o instrumento que o catálogo declara para essa regra.

## 4. Verificação de completude (você a faz, sem ler código)

- Peça a ele o link da última corrida da cadeia: a qualidade está em verde?
- Peça a ele que coloque de propósito, num ramo, uma função de cem linhas e uma variável sem uso:
  a cadeia fica em vermelho pelas duas coisas?
- A cobertura de hoje é maior ou igual à do fechamento do bloco anterior? Peça os dois números.
- Há alguma exceção ao linter no código? Peça a lista; cada uma tem que ter razão escrita.
- Subiu algum limite desde a primeira corrida? Com que razão e quem o decidiu?
- Se o projeto tem usuários reais: os testes de mutação estão rodando? Se não, que razão escrita
  justifica não tê-los?
- Se há testes de mutação: quantos mutantes sobreviveram no último bloco, e cada um tem pendência
  ou razão escrita?
- Cada instrumento da cadeia vem com o seu recibo: quantos elementos esperava percorrer ao lado de
  quantos percorreu, de que depende, e o que informa quando não pôde olhar? Peça uma corrida na
  qual o instrumento não pôde olhar: se esse resultado se lê igual ao verde, CQ-19 não está
  cumprida, não importa o que diga a porcentagem.

- Toma um critério que diga «cumprido» e pergunta quem o disse: se o seu instrumento é
  `manual_case`, tem de haver um nome e uma data. Se não estão, esse critério não está cumprido:
  está à espera da sua pessoa, e o documento tem de dizer `not_verifiable`.
- `criteria_total` conta também as regras que ninguém olhou ainda? Um total igual à soma do que foi
  verificado é o denominador acomodado que `CQ-19.1` proíbe.

## 5. Sinais de alerta

- A qualidade passou em verde de primeira sobre código já escrito. Quase nunca é verdade: os
  limites estão frouxos demais.
- O agente propõe "desativar esta regra porque é muito estrita". Às vezes tem razão; sempre tem
  que passar por você com a razão escrita.
- A cobertura sobe porque se acrescentaram testes que não provam nada (o verde que esconde um
  defeito, degrau 8). A catraca mede quantidade; o vermelho demonstrado mede qualidade. Vão
  juntos.
- Um arquivo cresceu até o limite e se partiu em dois arquivos com o mesmo conteúdo. É a
  duplicação disfarçada de cumprimento.
- A cobertura é alta e a pontuação de mutação é baixa. São testes que executam o código sem
  verificar nada: o caso exato que o vermelho demonstrado do degrau 8 tenta evitar.
- O projeto tem usuários reais e ninguém rodou os testes de mutação nem escreveu por quê não.
  "É opcional" deixou de ser uma razão válida para um projeto com usuários.
- O documento de cumprimento tem todos os seus critérios em «cumprido» e nenhuma assinatura. O mais
  provável não é que o sistema esteja impecável: é que se contou como verificado o que ninguém
  verificou. Pede os nomes e as datas, critério por critério.
