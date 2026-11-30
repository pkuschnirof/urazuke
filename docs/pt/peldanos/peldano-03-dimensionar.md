# Passo 3 — Dimensionar antes de desenhar a arquitetura (contrato do degrau)

**Fase:** arranque.
**Quando:** uma vez, depois da definição e antes de montar o esqueleto;
refaz-se se o negócio muda de escala.
**Forma:** conversa: o agente calcula e apresenta opções; você escolhe.
**Tamanho:** obrigatório sempre, mas proporcional: num projeto pequeno o dimensionamento pode ser
meia página e uma única decisão ("cabe em SQLite durante anos"). O que não pode é não ser feito,
porque a pergunta "quanto vai crescer?" custa cinco minutos e a resposta errada custa semanas.

## Para que serve

Tome as decisões estruturais — que motor de banco de dados, se a interface é síncrona ou
assíncrona, quanta concorrência — com números e não com gosto. É o degrau que mais caro custa
pular, e digo com conhecimento de causa: num dos meus sistemas comecei com arquivos JSON e quando
medi resultou que ia gerar 3,4 milhões de linhas por ano; mudar a interface depois custou uma
etapa inteira de reengenharia [Ref. 15](../REFERENCIAS.md#ref-15).

Há um ponto-chave que vale a pena ter presente: **há dados que só o negócio tem** (quantas
entidades, quantos eventos por entidade, quantos operadores no pico, quanto tempo há que
conservar) e o modelo não pode inferi-los. O que ele pode inferir é o derivado. Por isso o prompt
exige que ele avalie se os dados primários estão completos e peça os que faltam, em vez de
estimá-los com cara de quem tem certeza. Quem sabe o que lhe falta para calcular é o modelo, não
um formulário.

E uma segunda ideia que quero que você leve: as **decisões assimétricas**. Há decisões que custam
muito pouco se você as toma e resultam desnecessárias, e muitíssimo se não as toma e resultam
necessárias. A interface de persistência assíncrona desde a linha um é o exemplo canônico: se o
motor acaba sendo síncrono, sobrou um `await`; se acaba sendo assíncrono e você não previu, há
que reescrever tudo. Essas decisões, tome-as sempre que forem baratas, mesmo que hoje não sejam
necessárias.

E há uma segunda metade que o nome do degrau anuncia desde o primeiro dia: **o desenho**.
Dimensionar não é um fim; é o que deixa você escolher a forma grossa do sistema —um programa ou
vários que conversam, uma base ou várias, com ou sem um amortecedor entre as partes— com os números
à vista. Por isso o degrau tem um terceiro prompt, acorrentado ao registro que o segundo acabou de
escrever: os mesmos números, usados para a decisão mais cara de mudar depois.

## 1. Contexto necessário

O que segue é a lista genérica. Os arquivos concretos que você tem que ter prontos antes de cada
prompt, com seu conteúdo e seu estado mínimo, estão na seção 2, no bloco "Antes de enviar o
prompt" que precede cada um.

- **Levantamento de dados de volumetria** do negócio, nomeado assim de forma genérica: entidades
  principais e seu crescimento, eventos por entidade, operadores simultâneos e horário do pico,
  tempo de conservação dos dados, cargas excepcionais (campanhas, fechamentos), crescimento
  esperado. O levantamento é por natureza incompleto; o agente avalia e pede.
- Se há um sistema anterior: acesso de leitura ao seu banco para tirar números reais em vez de
  estimados.
- `PROJECT.md` e a árvore semântica (degrau 2): as entidades da árvore são as que há que
  dimensionar.

- **As magnitudes que forçam a forma do sistema**, nomeadas de forma genérica: usuários, dados
  relevantes, clientes e dados armazenados, transações por dia por cliente e por usuário, interfaces
  com outros sistemas e trocas por interface, funcionalidades que usam inteligência artificial e
  chamadas por dia, e tudo o que é próprio e particular do sistema que nenhuma dessas linhas nomeie.
  São dados do negócio: o agente os pede, não os estima.

## 2. Prompts

**Inicial:**

**Antes de enviar o prompt**, isto tem que existir, e quem faz é você (ou o negócio com você), não
o agente:

- `docs/VOLUME_SURVEY.md`: o levantamento de volumetria, escrito com o dono do domínio (ou com
  você mesmo, se o projeto é seu). Para cada entidade principal da árvore semântica: quantas há
  hoje, quantas se acrescentam por mês, quantos eventos cada uma gera (uma consulta gera três
  mensagens; uma autorização gera tantas consultas ao banco); quantas pessoas operam no pico e a
  que hora é o pico; quanto tempo os dados são conservados; que cargas excepcionais há (campanhas,
  fechamentos de mês, a segunda-feira depois de um feriado); que crescimento esperam e se o
  sistema poderia ser vendido a outros. E o mais importante: para cada número, de onde sai ("disse
  a encarregada", "contado no caderno de setembro", "suposto"). Os supostos se marcam como
  supostos; não se disfarçam de dado.
- `PROJECT.md` e `docs/SEMANTIC_TREE.md` (degrau 2), fechados: as entidades que há que dimensionar
  são as da árvore.
- Se há um sistema anterior com banco de dados: um acesso de somente leitura para que o agente
  tire números reais em vez de estimados, com a string de conexão guardada fora do repositório e o
  nome da variável anotado no levantamento.
- Estado mínimo aceitável: toda entidade da árvore tem pelo menos um número com sua fonte, mesmo
  que vários digam "suposto". O agente vai lhe pedir os supostos; esse pedido é o degrau
  funcionando.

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

> [pt]
> Antes de propor qualquer arquitetura vamos dimensionar o sistema. Leia `PROJECT.md` e o
> levantamento de volumetria em `docs/VOLUME_SURVEY.md`. Distinga os dados primários (fatos que
> só o negócio sabe) dos derivados (o que se pode calcular a partir dos primários). Avalie se os
> dados primários estão completos o bastante para calcular o que segue; se falta algum dado
> primário, ou está marcado como suposição, peça-me todos os que faltam antes de seguir. Nunca
> estime um dado primário. Se for possível consultar um sistema anterior, use seus números reais
> e diga de onde sai cada um. Com os primários completos, calcule, mostrando a conta: linhas por
> ano das três maiores tabelas, concorrência no pico, tamanho dos dados em cinco anos, e o que
> quebra primeiro se tudo for multiplicado por dez. Depois apresente três opções de persistência
> e concorrência, cada uma com o custo de migrar para as outras mais adiante. Não escolha: eu
> escolho. Não escreva código.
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

O que estou pedindo, cláusula por cláusula: distinguir primários de derivados (é a distinção que
evita o invento); **pedir os primários que faltam e nunca estimá-los**; usar números reais do
sistema anterior quando existir, com sua fonte; calcular o derivado com a conta à vista, para que
você possa refazê-la; o cenário "por dez", que é o que revela o que quebra primeiro; três opções
com o custo de migrar entre elas, porque a decisão não é só "qual" mas "quanto custa errar"; e
que não escolha nem escreva código, porque este degrau é de decisão, não de construção.

**De fechamento:**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- As três opções que o agente apresentou, lidas, e pelo menos uma conta refeita à mão por você
  (linhas por ano da tabela maior, por exemplo): tem que dar o mesmo.
- Os dados primários que ele pediu, conseguidos de verdade (no caderno, perguntando ao dono) e
  dados no chat; nenhum estimado por você para sair do passo.
- A sua escolha, com a letra da opção e uma razão de uma linha, decidida por você e, se há dono,
  com ele.
- Estado mínimo aceitável: a conta refeita coincide, os supostos viraram dados com fonte, e a
  opção está escolhida. Se a conta não coincide, não feche: pergunte.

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

> [pt]
> Escolho a opção [B]. Registre em `docs/SIZING.md`: os dados primários com sua fonte, os
> derivados com sua conta, as três opções, a escolhida e por quê, e as decisões que tomamos "por
> precaução" mesmo que hoje não sejam necessárias (por exemplo: a interface de persistência é
> assíncrona desde a linha um, mesmo que o primeiro motor seja síncrono). Inclua as perguntas que
> você fez e as minhas respostas.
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

O que estou pedindo: o registro completo, com fontes e contas; a escolhida e a razão; e as
decisões assimétricas escritas, porque se ficam implícitas não se respeitam.

**De arquitetura:**

**Antes de enviar o prompt**, você tem que ter isto, e as magnitudes quem escreve é você, não o
agente:

- `docs/SIZING.md` fechado pelo prompt anterior: os dados primários com a sua fonte, os derivados
  com a sua conta, a opção escolhida e as decisões assimétricas. A forma do sistema se escolhe
  contra esses números; se não estão lá, não há contra o que escolhê-la.
- As magnitudes do sistema, acrescentadas ao relevamento (`docs/VOLUME_SURVEY.md`) com a fonte de
  cada uma: quantos usuários; quantos dados relevantes; quantos clientes e quantos dados
  armazenados; quantas transações por dia, por cliente e por usuário; quantas interfaces com outros
  sistemas e quantas trocas por interface e por dia; quantas funcionalidades vão usar inteligência
  artificial e quantas chamadas por dia; e tudo o que é próprio e particular do seu sistema que
  nenhuma dessas linhas nomeie. Essa última linha não é enchimento: é o que evita que a forma do
  sistema seja escolhida contra uma lista alheia.
- A magnitude que você não souber, escreva "não sei" e não com um número. O agente vai pedi-la, e
  esse pedido é o degrau funcionando: um número inventado aqui se paga na forma do sistema, que é a
  decisão mais cara de mudar depois.
- Estado mínimo aceitável: o dimensionamento fechado, cada magnitude com um valor e a sua fonte ou
  com um "não sei" escrito, e você com tempo para escolher, porque esta escolha não se delega.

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

> [pt]
> Agora vamos escolher a forma do sistema, contra os números que acabamos de medir e não por
> gosto. Leia `docs/SIZING.md`, `PROJECT.md` e o relevamento de volumetria em
> `docs/VOLUME_SURVEY.md`. As magnitudes que forçam a forma são estas, e são fatos do meu
> negócio, nunca para você estimar: quantos usuários; quantos dados relevantes; quantos clientes
> e quantos dados armazenados; quantas transações por dia, por cliente e por usuário; quantas
> interfaces com outros sistemas e quantas trocas por interface e por dia; quantas
> funcionalidades vão usar inteligência artificial e quantas chamadas por dia; e tudo o que é
> próprio e particular deste sistema que nenhuma dessas linhas nomeie. Avalie se essas
> magnitudes estão completas; se faltar alguma, ou estiver escrita como algo que eu não sei,
> peça-me todas as que faltam antes de seguir, e não estime nenhuma. Com elas completas,
> apresente a forma do sistema nestes eixos, e em cada eixo me dê a opção que você recomenda, a
> magnitude que a força e o que custaria migrar para as outras opções mais adiante: um programa
> ou vários que conversam; uma persistência ou uma partida; em que camadas o sistema se divide e
> se cada uma pode ser implantada sozinha; com ou sem um amortecedor entre as partes que absorva
> os picos; e, quando as magnitudes disserem que a demanda é alta, o que o sistema faz para não
> saturar a sua própria pilha —se não faz nada, diga isso com essas palavras em vez de deixar de
> fora—. Depois, fora desses eixos, escreva o que é próprio e particular deste sistema que
> nenhum eixo cobre: esse espaço é parte da resposta e não um acréscimo. Não escolha: eu
> escolho. Quando eu tiver escolhido, registre em `docs/ARCHITECTURE.md`: as magnitudes com a
> sua fonte, a forma escolhida eixo por eixo com a magnitude que a força e o custo de migrar, o
> que é próprio deste sistema, o que ele faz com demanda alta, e as perguntas que você me fez
> com as minhas respostas. Não escreva código.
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

O que estou pedindo, cláusula por cláusula: que a forma do sistema seja escolhida **contra os
números** e não contra um costume; que as magnitudes sejam minhas e que ele as peça em vez de
estimá-las, que é a mesma exigência do primeiro prompt aplicada à decisão mais cara de reverter;
eixos fixos, porque há coisas que se decidem em todo sistema e conviria decidi-las à vista e não por
omissão; que cada eixo nomeie **a magnitude que o força**, que é a única coisa que distingue uma
arquitetura escolhida de uma herdada do costume do modelo; o custo de migrar, porque a pergunta não
é só "qual" mas "quanto custa errar"; o espaço aberto fora dos eixos, porque nenhuma lista de eixos
cobre o que é próprio de um sistema e a UX-29 pede esse espaço também no desenho; o que ele faz com
demanda alta **declarado mesmo quando não faz nada**, porque "não faz nada" é uma resposta e o
silêncio não; e que ele não escolha nem escreva código, porque este degrau continua sendo de decisão
e não de construção.

## 3. Resultado esperado

Um arquivo `docs/SIZING.md` com:

- Data e quem decidiu.
- Tabela de dados primários: valor, fonte (informado pelo negócio / medido no sistema anterior),
  data. Nenhum com fonte "suposição".
- Tabela de dados derivados: valor, de que primários sai, a conta.
- O cenário "por dez": o que quebra primeiro.
- As três opções numeradas, com o custo de migrar entre elas.
- A escolhida e a razão, em uma ou duas frases.
- As decisões assimétricas, listadas.
- As perguntas que o agente fez e as respostas.

E um arquivo `docs/ARCHITECTURE.md` com:

- Data e quem escolheu.
- As magnitudes, com o seu valor e a sua fonte. Nenhuma com fonte "suposto".
- A forma escolhida, eixo por eixo: a opção, a magnitude que a força e o custo de migrar para as
  outras.
- O que é próprio e particular deste sistema, fora dos eixos.
- O que o sistema faz com demanda alta para não saturar a sua própria pilha, ou a frase que diz que
  não faz nada.
- As perguntas que o agente fez e as respostas.

## 4. Verificação de completude

- Há algum dado primário com fonte "suposição" ou sem fonte? Se há, o degrau não foi subido: o
  agente tinha que pedi-lo.
- Cada dado derivado mostra de que primários sai e com que conta? Você consegue refazer uma conta
  à mão e dá o mesmo?
- Há três opções e uma escolhida com razão escrita?
- Diz o que acontece se a volumetria se multiplica por dez?
- As decisões assimétricas estão escritas, ou ficaram implícitas?
- O agente perguntou? Se apresentou números sem ter feito uma única pergunta, desconfie.

- Existe `docs/ARCHITECTURE.md`, datado e dizendo quem escolheu?
- Cada eixo nomeia a magnitude que o força? Um eixo escolhido sem número ao lado é gosto escrito com
  formato.
- Está o custo de migrar para as outras opções, eixo por eixo?
- Há algo escrito fora dos eixos? Se não há nada próprio, a forma foi escolhida contra uma lista
  alheia e não contra o seu sistema.
- Diz o que faz com demanda alta? "Não faz nada" conta; não dizer nada, não.

## 5. Sinais de alerta

- Os três cenários de opções levam à mesma conclusão. O agente já tinha escolhido e montou as
  outras duas para cumprir.
- Um número derivado tem mais precisão do que os primários de que sai ("1.234.567 linhas" a
  partir de "umas 5.000 famílias"). A precisão é falsa.
- O cenário "por dez" diz "não acontece nada". Sempre acontece algo; se ele não encontrou, não
  procurou.
- A forma escolhida é a que o agente propõe sempre, e os números não aparecem em nenhuma linha.
  Escolheu antes de medir e depois procurou com que justificar.
- As magnitudes da arquitetura saíram completas e redondas sem que o agente perguntasse nada. Ou as
  estimou, ou as copiou do relevamento sem olhar se estavam lá.
