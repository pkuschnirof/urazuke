# Passo 8 — Testes como cadeados, provados em vermelho (contrato do degrau)

**Fase:** ciclo.
**Quando:** com cada pendência, ao fechá-la: o teste em vermelho e em verde, a regressão das
vizinhas e o teste de ponta a ponta do fluxo tocado. A bateria completa de ponta a ponta de todos
os fluxos, no fechamento de cada bloco e antes de cada implantação em produção.
**Forma:** um disparo; o agente executa e relata, você lê o relatório.
**Tamanho:** obrigatório em todo projeto. É o coração do método: se há um degrau que não se pode
negociar, é este.

## Para que serve

Um teste que você nunca viu falhar, você não sabe se prova algo. A regra aqui não é "escreva
testes": é "demonstre que o teste fica em vermelho contra o código antigo, e depois em verde com
o novo". Evita os testes que passam porque não provam nada, e o verde que esconde um bug
[Ref. 44](../REFERENCIAS.md#ref-44).

Por que isto é mais importante com um modelo do que com um programador humano: o modelo escreve
o código e o teste **na mesma sessão, com o mesmo entendimento**. Se entendeu mal o pedido, o
teste vai provar o que ele entendeu, e vai passar. O vermelho contra o código antigo é a única
forma barata de comprovar que o teste está olhando o que importa: se o código antigo o passa, o
teste não distingue o antes do depois, e então não serve. O caso que melhor mostra isso é o dos
contadores que não coincidiam [Ref. 26](../REFERENCIAS.md#ref-26).

Há uma objeção séria a este degrau, e quero deixá-la escrita porque vão usá-la contra: o mesmo
agente que escreve o teste e o código pode **fingir o vermelho**. Um estudo publicado em agosto
de 2026 mediu que, quando se pede a um agente o ciclo de teste primeiro, às vezes ele pula o
vermelho, relata-o sem tê-lo rodado, ou implementa antes do teste para que passe de primeira
(está na Parte F do documento principal, a dos trabalhos relacionados). A minha resposta tem três
peças, e as três estão na escada. A primeira, aqui: o vermelho não é um relato, é um **recibo**: o
comando exato, o identificador da versão contra a qual rodou, a quantidade de testes que falham e
o código de saída, tudo colado tal como saiu, de maneira que você possa voltar a rodá-lo com um
único comando sem entender o que ele faz. A segunda, no degrau 13: a auditoria por outra sessão
volta a rodar uma amostra desses recibos. A terceira, no degrau 9: os testes de mutação, que
plantam erros de propósito e contam quantos os testes capturam; é a única medida que, nesse mesmo
estudo, distinguiu os testes que vigiam dos que decoram.

E a segunda metade: os testes de ponta a ponta. Um teste que verifica desde a tela (clica,
digita, lê) e comprova o efeito no backend (a linha ficou, o estado mudou) é o que substitui a
sua leitura do código. Os critérios de aceitação da pendência ("dado, quando, então") são o seu
roteiro. E rodam três vezes em três escalas: o fluxo tocado com cada pendência, todos os fluxos
no fechamento de cada bloco, e todos os fluxos com a versão exata antes da produção.

## 1. Contexto necessário

O que segue é a lista genérica. Os arquivos concretos que você tem que ter prontos antes de cada
prompt, com seu conteúdo e seu estado mínimo, estão na seção 2, no bloco "Antes de enviar o
prompt" que precede cada um.

- A mudança já implementada (por padrão os testes vêm depois de implementar; "primeiro o teste"
  fica como opção para escopos pequenos e bem definidos).
- A pendência que origina a mudança, com seus critérios de aceitação e seu "como se verifica".
- A bateria existente e o comando para rodá-la (degrau 4).

## 2. Prompts

**Rotina (vai no contrato de convivência; aplica-se em cada mudança):**

**Antes de enviar o prompt**, isto tem que existir, e quem faz é você (ou o negócio com você), não
o agente:

- A pendência que está sendo fechada, com a sua especificação completa em `docs/PENDING.md`; em
  particular, seus critérios de aceitação na forma "dado, quando, então" e o seu "como se
  verifica", que são o roteiro do teste. Se a pendência não os tem, volte ao degrau 5 antes de
  pedir o teste.
- A mudança já implementada pelo agente (o método testa depois de implementar, salvo que você
  escolha "primeiro o teste" para um escopo pequeno e bem definido).
- A bateria existente e o comando para rodá-la, anotados em `docs/STATUS.md` (degrau 4).
- O ambiente de teste rodando e acessível para o agente, com dados de teste suficientes para o
  fluxo que se toca. Se o fluxo precisa de dados que não existem (um paciente, uma consulta de
  ontem), carregue-os você ou peça que ele os crie como parte do teste; o que ele não pode fazer é
  simulá-los.
- `docs/WORKING_AGREEMENT.md`, onde vai a rotina na primeira vez.
- Estado mínimo aceitável: a especificação tem critérios de aceitação, e a bateria roda com um
  comando conhecido.

> To close this pending item I need evidence, not your word. (1) Write the test that proves what the
> item asks for, following its acceptance criteria. (2) Demonstrate that this test fails against the
> previous code: you may temporarily revert the change, or run the test against the old version, but
> show me the red output as a receipt, not a summary: the exact command, the identifier of the
> version it ran against, the count of failing tests and the exit code, pasted as they came out, so
> that I can rerun it myself with one command. (3) Show me the green output with the change. (4) Run
> the regression suite for the neighbouring items and show me it is still green. (5) Run the
> end-to-end test of the flow this item touches, from the screen to the backend, and show me the
> backend effect. (6) Do not replace with mocks the very part you are trying to test. If testing end
> to end requires something you lack (data, access, an environment), ask me for it; do not simulate
> what you do not have. If the previous version does not have the module at all (the first block of
> a new project), a failure to load is not a red: prove the red by planting one deliberate defect in
> the function you just wrote (an inverted condition, a deleted line), show me the test failing
> against that defect as the same kind of receipt, with the diff of the defect, and then revert it.
> Finally, the commit message says "proved red against [what]" and the test counts.
>
> The same pending item also carries the Annex H test. Write it, and see it
> fail first: for every declared profile, what that profile can reach is
> exactly its row in `docs/PROFILE_MATRIX.md`, neither less nor more, and
> every route checks the permission on the server, because hiding the entry
> point protects nothing (Annex H, UX-11, UX-12, UX-15). A matrix that
> nothing exercises is a document nobody reads. And write in that same row
> which test covers the functionality, with the exact name it shows when the
> tests run: that cell is born empty at step 5 and is filled here, a pending
> item does not close with that cell empty (Annex H, UX-16), and with the cell
> filled how many functionalities are covered is derived from the matrix
> instead of being counted by hand.
>
> And for every port you doubled for testing in this item, show me one run that crosses it to the
> real other side -- the browser, the operating system, the database, the network -- and record it
> in `docs/PRODUCER_CONSUMER_MAP.md` under `crossing_run`. A test that instantiates the real adapter
> against a fake environment crossed the real code and still never saw the event, so it does not
> count: no quantity of faithful doubles replaces the other side (Annex H, CQ-21.1). If you cannot
> run it, tell me which port is left with no crossing run and write `none` there, which is a
> declared hole and not a green.
>
> And in the row of every affirmation this item covers, beside the test, write
> the red you just saw: the receipt of that test failing. A green nobody saw in
> red is not coverage, and that holds for the rows that are not functionalities
> too -- the volumetry, the pretended response time (Annex H, CQ-28.3).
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
> Para fechar esta pendência preciso de evidência, não da sua palavra. (1) Escreva o teste que
> prova o que a pendência pede, seguindo seus critérios de aceitação. (2) Demonstre que esse
> teste falha contra o código anterior: você pode reverter temporariamente a mudança, ou rodar o
> teste contra a versão antiga, mas mostre-me a saída em vermelho como um recibo, não como um
> resumo: o comando exato, o identificador da versão contra a qual rodou, a quantidade de testes
> que falham e o código de saída, colados tal como saíram, para que eu possa voltar a rodá-lo com
> um único comando. (3) Mostre-me a saída em verde com a mudança. (4) Rode a regressão das
> pendências vizinhas e mostre-me que continua em verde. (5) Rode o teste de ponta a ponta do
> fluxo que esta pendência toca, desde a tela até o backend, e mostre-me o efeito no backend. (6)
> Não substitua por simulações justamente a parte que está testando. Se testar de ponta a ponta
> exige algo que você não tem (dados, acesso, um ambiente), peça-me; não simule o que não tem. Se a
> versão anterior não tem o módulo (o primeiro bloco de um projeto novo), um arquivo que não
> carrega não é um vermelho: prove o vermelho plantando um defeito de propósito na função que
> acabou de escrever (uma condição invertida, uma linha apagada), mostre-me o teste falhando contra
> esse defeito como o mesmo tipo de recibo, com o diff do defeito, e depois reverta-o. Por último, a
> mensagem do commit diz "provado em vermelho contra [o quê]" e os números dos testes.
>
> A mesma pendência também carrega o teste do Anexo H. Escreva-o e veja-o
> falhar primeiro: para cada perfil declarado, o que esse perfil pode
> alcançar é exatamente a sua linha em `docs/PROFILE_MATRIX.md`, nem menos
> nem mais, e cada rota verifica a permissão no servidor, porque esconder o
> ponto de entrada não protege nada (Anexo H, UX-11, UX-12, UX-15). Uma
> matriz que nada exercita é um documento que ninguém lê. E anote nessa mesma
> linha qual teste cobre a funcionalidade, com o nome exato com que aparece ao
> correr os testes: essa célula nasce vazia no passo 5 e se enche aqui, um
> pendente não fecha com essa célula vazia (Anexo H, UX-16), e com a célula
> cheia a conta de funcionalidades cobertas se deriva da matriz em vez de se
> contar à mão.
>
> E por cada porta que você duplicou para provar neste pendente, mostre-me uma corrida que a
> atravesse até o outro lado de verdade —o navegador, o sistema operativo, a base, a rede— e
> anote-a em `docs/PRODUCER_CONSUMER_MAP.md` sob `crossing_run`. Uma prova que instancia o
> adaptador real contra um ambiente de mentira atravessou o código real e seguiu sem ver o evento,
> assim que não conta: nenhuma quantidade de duplos fiéis substitui o outro lado (Anexo H,
> CQ-21.1). Se não a pode correr, diga-me que porta fica sem corrida que a atravesse e escreva
> `none`, que é um buraco declarado e não um verde.
>
> E na linha de cada afirmação que este pendente cobre, ao lado da prova, anota o vermelho que
> acabas de ver: o recibo dessa prova a falhar. Um verde que ninguém viu em vermelho não é
> cobertura, e isso vale também para as linhas que não são funcionalidades — a volumetria, o tempo
> de resposta pretendido — (Anexo H, CQ-28.3).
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

**O vermelho do primeiro bloco.** No primeiro bloco de um projeto novo não há código anterior: o teste novo falha porque o módulo não existe, e essa falha não prova que o teste distingue comportamento. Por isso, quando a versão anterior não tem o módulo, o vermelho se prova **por mutação**: o agente planta um defeito de propósito na função que acabou de escrever, mostra o teste em vermelho contra esse defeito (o recibo leva o diff do defeito, para você ver que não foi trivial), reverte-o e mostra o verde. É um só mutante por pendente, executado e registrado como qualquer outro recibo; os testes de mutação sobre toda a base continuam sendo o reforço opcional do degrau 9. (Decisão D-037, a partir da prática Turnera: seis recibos de vermelho que só diziam "o arquivo não carrega".)

O que estou pedindo, cláusula por cláusula: (1) o teste, guiado pelos critérios de aceitação da
pendência; (2) **o vermelho demonstrado como recibo** (comando, versão, números, código de
saída), que é a cláusula que distingue este método de "escreva testes" e a que impede que o
vermelho seja um relato; (3) o verde; (4) a regressão das vizinhas na mesma sessão, porque uma
mudança quebra coisas ao lado; (5) o teste de ponta a ponta do fluxo tocado, com o efeito no
backend à vista; (6) não simular justamente o que se testa; e a cláusula de completude adaptada a
este degrau: se falta algo para testar de ponta a ponta, **pedir, não simular**. A mensagem de
commit com os números deixa a evidência onde vive o código.

**Cada recibo se endereça pelo objeto do qual é um fato, e os três não se endereçam
igual.** O vermelho e o verde são fatos **sobre a pendência**: esse teste falhou e depois passou. A
regressão não: é um fato **sobre um estado da árvore**, e o mesmo estado é o mesmo fato para todas
as pendências que fecham nele. Se você lhe der o endereço da pendência, um lote que fecha três
deixa dois caminhos e os dois são ruins: rodar três vezes a mesma bateria sobre a mesma árvore,
caro e sem informação nova, ou deixar duas pendências sem recibo de regressão, que é o pior porque
**não avisa** —a pendência fecha, o resumo não mostra regressão e nada diz «falta»: diz nada—.
Então a regressão se entrega **endereçada pelo estado da árvore** —o commit, ou o que identifique
esse estado— e **declarando quais pendências respalda**, porque um conjunto que não se declara se
lê como «cobre tudo». E o estado do recibo tem que ser **o que se entrega**: uma regressão de
ontem sobre uma árvore de hoje não é uma regressão, é uma foto. (Decisão D-113.)

**No fechamento de cada bloco e antes de cada implantação em produção:**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- Todas as pendências do bloco fechadas com a rotina (vermelho, verde, regressão, ponta a ponta do
  fluxo).
- A versão exata que vai ser promovida, identificada (número de versão ou commit) e implantada no
  ambiente de teste; diga-a no chat se não está em `docs/STATUS.md`.
- A lista de fluxos que existem até agora, escrita por você a partir dos casos de uso da árvore
  semântica, para contrastá-la com o que o agente disser que cobriu. Sem a sua lista, "todos os
  fluxos" é o que o agente lembrar.
- Estado mínimo aceitável: você sabe quantos fluxos a bateria tem que percorrer antes de perguntar
  a ele quantos percorreu.

> Run the complete end-to-end suite of every flow that exists so far, in the test environment,
> with the exact version that will be promoted. Show me the counts, and for each flow the
> backend check that proves it. If any flow has no end-to-end test, say so and open a pending
> item for it; do not pass it as covered.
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
> Rode a bateria completa de ponta a ponta de todos os fluxos que existem até agora, no
> ambiente de teste, com a versão exata que vai ser promovida. Mostre-me os números e, para cada
> fluxo, a verificação no backend que o prova. Se algum fluxo não tem teste de ponta a ponta,
> diga e abra uma pendência; não o dê por coberto.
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

O que estou pedindo: a segunda e a terceira escala dos testes de ponta a ponta, com a versão
exata (não "a última"), com o efeito no backend por fluxo, e com a cláusula de completude: o que
não está coberto se declara e vira pendência, não se dá por coberto.

**Quando o agente diz que não dá para testar:**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- A mensagem do agente dizendo que não dá para testar, lida com atenção: não dá, ou falta algo a
  ele? Se o que falta é um insumo que você tem (dados, um acesso, um ambiente), dê-o e não mande
  este prompt. Este prompt é para quando de verdade falta algo no sistema (identificadores nos
  elementos da tela, um modo de teste do fornecedor externo).
- Estado mínimo aceitável: você distinguiu entre "falta-me um insumo" (você o dá) e "o sistema não
  é testável aqui" (este prompt).

> Explain why it cannot be tested, what would have to be added so that it can, and open a
> pending item for that. The change is not closed until it can be tested.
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
> Explique por que não dá para testar, o que haveria que acrescentar para que dê, e abra uma
> pendência para isso. A mudança não está fechada até que possa ser testada.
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

O que estou pedindo: que "não dá para testar" não seja o fim da conversa mas o começo de uma
pendência. A não-testabilidade é dívida, e a dívida se registra.

## 3. Resultado esperado

- O teste novo no repositório, nomeado com a pendência que fecha.
- No relatório do agente e na mensagem do commit: a saída em vermelho como recibo (o comando, a
  versão contra a qual rodou, quantos falham, o código de saída), a saída em verde, e a regressão
  em verde com seus números, o estado da árvore sobre o qual rodou e as pendências que
  respalda, enumeradas.
- O teste de ponta a ponta do fluxo tocado, com a evidência de que o backend mudou (a linha, o
  registro, o estado).
- No fechamento de cada bloco e antes da produção: a bateria completa de ponta a ponta em verde,
  por fluxo, com a versão exata.

## 4. Verificação de completude

- O relatório mostra o vermelho? Com números: "4 de 8 falham contra o critério antigo". Se só
  mostra verde, o degrau não foi subido.
- O vermelho é um recibo ou um relato? Tem que ter o comando exato, a versão contra a qual rodou,
  os números e o código de saída. Uma vez por bloco, escolha uma pendência ao acaso e rode você
  mesmo esse comando: o vermelho tem que voltar a aparecer.
- A regressão diz sobre qual estado da árvore rodou e quais pendências respalda? Se o lote
  fecha três, a regressão é **uma** e tem que nomear as três; se nomeia só uma, as outras duas
  ficaram sem recibo e isso não se vê. E esse estado tem que ser o que se entrega: se não é o
  que se promove, é uma foto de outra árvore.
- Há alguma parte "simulada" (mock) justo onde está a mudança? Pergunte ao agente o que simulou
  e por quê.
- O commit cita a pendência e diz "provado em vermelho"?
- O teste de tela verifica também o efeito no backend?
- No fechamento do bloco: estão todos os fluxos na bateria de ponta a ponta, ou há algum que "se
  cobre com os unitários"?
- Cada porta que este pendente duplicou tem a sua corrida que a atravessa, e o outro lado é o de
  verdade? Uma prova que instancia o adaptador real contra um ambiente de mentira atravessou o
  código real e não viu o evento.
## 5. Sinais de alerta

- Todos os testes novos da semana passaram em verde de primeira, e nunca se mostrou um vermelho.
  Ou o agente está omitindo o passo ou os testes não provam nada.
- A bateria demora cada vez mais e ninguém sabe por quê. Costuma ser que os testes de ponta a
  ponta foram sendo substituídos por simulações "para rodar rápido".
- O agente relata "os testes passam" sem dizer quantos. Sempre com números.
- O vermelho vem contado em prosa ("o teste falhou como se esperava") sem comando, sem versão e
  sem números. Um vermelho sem recibo vale o mesmo que nenhum.
- Você chega à saída para produção e a bateria completa de ponta a ponta roda pela primeira vez.
  Faltaram os fechamentos de bloco.
- O pendente tocou uma vista com uma porta duplicada e a bateria não tem uma só corrida que aperte
  um controle de verdade. Oitenta e um arquivos em verde podem tapar quatro controles mortos.
