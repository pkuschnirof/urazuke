# Passo 4 — O esqueleto com suas comportas (contrato do degrau)

**Fase:** arranque.
**Quando:** uma vez, no fechamento do arranque, depois do dimensionamento e antes de
qualquer funcionalidade. É aqui que se faz toda a infraestrutura inicial e a cadeia de integração
e implantação.
**Forma:** um disparo longo, com aprovação visual sua no final.
**Tamanho:** obrigatório em todo projeto que vá ter usuários. Num protótipo descartável pode-se
pular; mas se o protótipo sobrevive (sempre sobrevivem), este degrau é a primeira coisa que há
que pagar.

## Para que serve

Faça o sistema arrancar, ser testado e ser implantado VAZIO antes de ter funcionalidade.
Descobrir a implantação no final é caríssimo: num dos meus sistemas ela chegou um mês depois do
arranque e custou cinco pendências seguidas [Ref. 32](../REFERENCIAS.md#ref-32). Se o esqueleto
é implantado no arranque, esses tropeços acontecem com zero funcionalidade em jogo.

A ideia geral por trás: **o caminho para a produção é parte do produto**, não um trâmite do
final. Um sistema que funciona na máquina do programador e não pode ser implantado não é um
sistema; é uma demo. E a única forma de saber que o caminho funciona é percorrê-lo quando ainda
não há nada a perder. Por isso neste degrau se monta tudo o que depois o ciclo vai usar: o
repositório com sua estrutura, o ambiente de teste, a integração contínua que roda a bateria em
cada push, e a implantação automática no ambiente de teste.

## 1. Contexto necessário

O que segue é a lista genérica. Os arquivos concretos que você tem que ter prontos antes de cada
prompt, com seu conteúdo e seu estado mínimo, estão na seção 2, no bloco "Antes de enviar o
prompt" que precede cada um.

- `docs/SIZING.md` (degrau 3): a opção escolhida define o esqueleto.
- `docs/ARCHITECTURE.md` (degrau 3): a forma do sistema escolhida ali —quantos programas, em que
  camadas, a persistência partida ou não, com amortecedor ou sem ele— é a que o esqueleto tem
  que respeitar, eixo por eixo.
- Levantamento de ambientes: onde vai rodar (nuvem, servidor próprio), se há um ambiente de teste
  e um de produção, quem tem acesso, como se implanta hoje se já há algo.
- As credenciais do lugar onde vai ser implantado, mesmo que seja um serviço gratuito.
- O tipo de projeto: novo, correção ou evolução de algo existente.

## 2. Prompts

**Inicial:**

**Antes de enviar o prompt**, isto tem que existir, e quem faz é você (ou o negócio com você), não
o agente:

- `docs/ENVIRONMENTS_SURVEY.md`: o levantamento de ambientes, escrito por você. Onde o sistema vai
  rodar (um servidor que você já tem, um serviço na nuvem, qual); se vai haver um ambiente de
  teste e um de produção, e se já existem; quem tem acesso a quê; como se implanta hoje, se há
  algo (à mão, um script, nada); o tipo de projeto (novo, correção ou evolução de algo existente);
  e a URL ou o domínio que o ambiente de teste vai ter, se já se sabe. O prompt o nomeia como "the
  environments survey", sem caminho: guarde-o com este nome, ou diga no chat como se chama.
- As credenciais do lugar onde se vai implantar, mesmo que seja um serviço gratuito: criadas,
  testadas por você uma vez (entrar no painel), e guardadas fora do repositório (num arquivo de
  ambiente da sua máquina ou no gestor de segredos da sua ferramenta). Ao agente se diz onde
  estão; não se colam no chat.
- `PROJECT.md` (degrau 2), `docs/SIZING.md` e `docs/ARCHITECTURE.md` (degrau 3), fechados: o
  esqueleto se constrói sobre a opção e a forma escolhidas ali, o agente tem que lê-las, e se ao
  construir vir que alguma não se sustenta, tem que pedir a você antes de se desviar.
- Estado mínimo aceitável: você consegue entrar no serviço onde se vai implantar, e o levantamento
  diz qual é o ambiente de teste. Sem isso, o esqueleto fica na sua máquina e o degrau não se
  sobe.

> We are going to build the skeleton of the system, with no functionality at all. Read
> `PROJECT.md`, `docs/SIZING.md`, `docs/ARCHITECTURE.md` and the environments survey. Evaluate
> whether you have what is needed for the skeleton to run in the test environment (access, URL,
> deployment method); if anything is missing, ask me before starting. Then build: the folder
> structure; the server and the UI starting up; the test structure with one smoke test that
> passes; continuous integration running that test suite on every push; and the deployment to the
> test environment. Declare the gates of the workflow (what must be green to move from one stage
> to the next) in `docs/GATES.md`. When done, take a screenshot of the empty UI running in the
> test environment and show it to me. Do not add any functionality "while you are at it".
>
> The skeleton and the continuous integration chain have to correspond to the shape
> `docs/ARCHITECTURE.md` declared, axis by axis: one program or several that talk to each other,
> one persistence or several, the layers it is split into and whether each one is deployed on its
> own, and with or without the buffer that absorbs the peaks. You are the one who builds the
> skeleton and the one who builds the chain, so holding to what was decided is the expectation and
> not a favour. If while building you find a better shape, or a prerequisite that record takes for
> granted turns out to be impossible, do not deviate on your own and do not deviate in silence:
> write the deviation in `docs/ARCHITECTURE.md` -- what the record says, what you would build
> instead, why, and whether it is an improvement you found or a prerequisite that cannot be met --
> and ask me to approve it before you build it. A deviation nobody wrote leaves a record that has
> stopped being true, and that record is what the steps after this one read.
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
> Vamos construir o esqueleto do sistema, sem nenhuma funcionalidade. Leia `PROJECT.md`,
> `docs/SIZING.md`, `docs/ARCHITECTURE.md` e o levantamento de ambientes. Avalie se você tem o
> necessário para que o
> esqueleto rode no ambiente de teste (acesso, URL, forma de implantar); se faltar algo, peça-me
> antes de começar. Depois construa: a estrutura de pastas; o servidor e a interface arrancando;
> a estrutura de testes com um teste de fumaça que passa; a integração contínua rodando essa
> bateria em cada push; e a implantação no ambiente de teste. Declare as comportas do fluxo (o
> que tem que estar em verde para passar de uma etapa à seguinte) em `docs/GATES.md`. Quando
> terminar, tire uma captura da interface vazia rodando no ambiente de teste e mostre-a para
> mim. Não acrescente nenhuma funcionalidade "já que está aí".
>
> O esqueleto e a cadeia de integração contínua têm que se corresponder com a forma que
> `docs/ARCHITECTURE.md` declarou, eixo por eixo: um programa ou vários que se falam, uma
> persistência ou várias, em que camadas se divide e se cada uma se implanta sozinha, e com ou
> sem o amortecedor que absorve os picos. O esqueleto é você que monta, e a cadeia também, então
> aderir ao que foi decidido é o esperável e não um favor. Se enquanto constrói encontrar uma
> forma melhor, ou um pré-requisito que esse registro dá por certo e se revela impossível, não se
> desvie por conta própria nem em silêncio: escreva o desvio em `docs/ARCHITECTURE.md` —o que o
> registro diz, o que você construiria no lugar, por quê, e se é uma melhoria que encontrou ou um
> pré-requisito que não se pode cumprir— e peça-me que o aprove antes de construí-lo. Um desvio
> que ninguém escreveu deixa um registro que deixou de ser verdadeiro, e esse registro é o que
> leem os degraus que vêm depois.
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

O que estou pedindo: que verifique que tem os acessos antes de começar (sem isso o esqueleto fica
na máquina do agente); a lista exata do que é um esqueleto (estrutura, arranque, um teste,
integração contínua, implantação em teste); as comportas escritas; uma captura real do ambiente
de teste, que é a única evidência válida de que foi implantado; e a proibição explícita de
acrescentar funcionalidade, porque o modelo tende ao "já que estou aqui" e isso rompe o escopo
exato. E a correspondência com a forma que o degrau 3 escolheu: o esqueleto é o agente que monta,
e a cadeia também, então aderir ao que foi decidido é o esperável e não um favor; um desvio —uma
melhoria que ele viu de passagem, ou um pré-requisito que acabou sendo impossível— se escreve
onde vive a forma e se pede aprovado antes de construí-lo, porque uma aprovação depois do fato
não é uma aprovação: é um aviso.

**De fechamento:**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- A captura do ambiente de teste que o agente lhe mostrou, e a sua própria visita a essa URL desde
  o seu navegador: tem que se ver o mesmo. É a primeira vista humana do sistema, e é um marco.
- Um link para uma rodada de integração contínua em verde, pedido ao agente e aberto por você.
- `docs/GATES.md`, lido: cada comporta tem uma condição verificável.
- Estado mínimo aceitável: você viu a tela vazia na URL real, com os seus olhos. Se só viu a
  captura, não aprove.

> Skeleton approved. Record in `docs/STATUS.md` the test environment URL, the command to run
> the tests and the command to deploy, and mark this step as done. Then run the deployment a
> second time and show me that the second run changed nothing.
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
> Esqueleto aprovado. Registre em `docs/STATUS.md` a URL do ambiente de teste, o comando para
> rodar os testes e o comando para implantar, e marque este passo como feito. Depois rode a
> implantação uma segunda vez e mostre-me que a segunda execução não mudou nada.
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

O que estou pedindo: deixar os três comandos onde a próxima sessão os encontre, e provar que a
implantação é repetível (rodá-la duas vezes sem quebrar nada). Essa segunda execução é a prova de
que o procedimento é um procedimento e não uma sorte.

## 3. Resultado esperado

- O repositório com a estrutura, o servidor e a tela arrancando.
- Um teste de fumaça em verde e a bateria rodando em integração contínua (com o link para a
  execução em verde).
- A implantação no ambiente de teste funcionando, com a URL, e rodada duas vezes.
- `docs/GATES.md`: a lista de comportas, cada uma com a condição para passar.
- `docs/ARCHITECTURE.md` com os desvios escritos, se houve: o que dizia, o que foi construído no
  lugar, por quê, e a sua aprovação.
- Uma captura de tela do sistema vazio rodando no ambiente de teste.
- `docs/STATUS.md` atualizado com os três comandos (rodar, testar, implantar).

## 4. Verificação de completude

- Você consegue abrir a URL do ambiente de teste e ver a tela vazia? (Você faz isso, não o
  agente.)
- Há um link para uma execução de integração contínua em verde?
- A implantação foi rodada duas vezes e a segunda não quebrou nada?
- As comportas estão escritas com uma condição verificável cada uma?
- O esqueleto se corresponde com a forma que o degrau 3 escolheu, eixo por eixo?
- Cada desvio está escrito com a sua razão, e ele o pediu aprovado antes de construí-lo e não
  depois?
- Há alguma funcionalidade que você não pediu? Se há, o agente violou o escopo exato.

## 5. Sinais de alerta

- O esqueleto "funciona em local" mas a implantação "a gente vê depois". Não: a implantação é o
  esqueleto.
- A captura de tela é da máquina do agente, não do ambiente de teste. Peça a URL.
- As comportas dizem coisas como "o código tem boa qualidade". Uma comporta é uma condição
  verificável: "a bateria está em verde", "a implantação em teste funcionou".
- O esqueleto tem uma forma que a arquitetura não diz, e ninguém a nomeou. Um desvio que não foi
  escrito deixa um registro que deixou de ser verdadeiro, e esse registro é o que leem os
  degraus que vêm depois.
- O desvio apareceu no relatório do final, já construído. A aprovação vem antes: depois não é
  uma aprovação, é um aviso.
