# Passo 6 — As decisões se escrevem junto ao código (contrato do degrau)

**Fase:** ciclo.
**Quando:** em cada sessão do ciclo, cada vez que o agente topa com uma regra de negócio não
escrita ou com uma bifurcação que muda o que o usuário vê. Costumam ser duas ou três por bloco.
Também no arranque (degraus 0 e 3) e na saída para produção (14 e 15).
**Forma:** conversa curta: o agente detecta que há uma decisão, pergunta, e a deixa escrita.
**Tamanho:** obrigatório em todo projeto. Num pequeno o registro pode ser uma tabela de dez
linhas; o que importa é que as regras de negócio tenham dono.

## Para que serve

Faça com que cada regra de negócio e cada decisão estrutural tenha dono, data e lugar. Se não,
em seis semanas ninguém sabe se "aprovada mais saldo volta para a fila" foi uma decisão do
cliente ou uma ocorrência do agente. E evite o pior: o agente inventando regras de domínio porque
lhe pareceram razoáveis.

Isso tem uma consequência que quero dizer em voz alta: o modelo, quando encontra um buraco nas
regras, **o preenche**. Não para; completa com o que lhe parece mais provável, e faz isso com a
mesma naturalidade com que escreve o resto. Por isso a rotina deste degrau não é "escreva as
decisões" mas "pare e pergunte quando faltar uma". A segunda é a difícil, e é o que há que exigir
no contrato. A prática de deixar a regra escrita no commit, com as minhas palavras e a data, eu a
impus no Plano de Saúde [Ref. 29](../REFERENCIAS.md#ref-29), e a de congelar as decisões antes de
construir vem da minha ferramenta [Ref. 5](../REFERENCIAS.md#ref-5).

## 1. Contexto necessário

O que segue é a lista genérica. Os arquivos concretos que você tem que ter prontos antes de cada
prompt, com seu conteúdo e seu estado mínimo, estão na seção 2, no bloco "Antes de enviar o
prompt" que precede cada um.

- A conversa com o dono: é o único contexto. O agente não pode decidir regras de negócio.
- Um lugar acordado onde se escrevem as decisões: a mensagem do commit, a especificação da
  pendência, e um registro `docs/DECISIONS.md`.
- E um segundo registro, `docs/ACCEPTED_RISKS.md`, para a classe de decisão que aceita um risco:
  o que se aceita, as suas palavras, e com o que vamos ficar sabendo no dia em que ocorra.

## 2. Prompts

**Rotina (vai no contrato de convivência):**

**Antes de enviar o prompt**, isto tem que existir, e quem faz é você (ou o negócio com você), não
o agente:

- `docs/WORKING_AGREEMENT.md` (degrau 1), onde vai a rotina.
- `docs/DECISIONS.md`, criado mesmo que esteja vazio, com o formato no cabeçalho: data, quem
  decidiu, as palavras textuais, a pendência que a necessitava. Você o cria ou o pede ao agente na
  mesma sessão; o que importa é que o lugar acordado exista antes da primeira decisão.
- Você, disponível. Esta rotina só funciona se, quando o agente para e pergunta, alguém responde
  em horas e não em semanas. Se o dono do domínio é outra pessoa, combine com ele o canal e o
  tempo de resposta antes de colar o prompt.
- Estado mínimo aceitável: o registro existe e há alguém que decide.

> Whenever implementing something requires a business rule that is not written down, or you
> must choose between two approaches that change what the user sees, stop and ask me, in prose,
> with your recommendation and the alternative. Do not implement the one you prefer. When I
> decide, write the decision with my name and the date in the commit message, in the pending
> item's specification and in `docs/DECISIONS.md`, with the exact words I used. If I do not
> answer and you must move on, implement the most reversible option and mark it "decision by
> omission, pending confirmation", so that I can review it.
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
> Cada vez que implementar algo exigir uma regra de negócio que não está escrita, ou você tiver
> que escolher entre duas abordagens que mudam o que o usuário vê, pare e pergunte-me, em prosa,
> com a sua recomendação e a alternativa. Não implemente a que você prefere. Quando eu decidir,
> escreva a decisão com o meu nome e a data na mensagem do commit, na especificação da pendência
> e em `docs/DECISIONS.md`, com as palavras exatas que usei. Se eu não responder e você tiver que
> seguir, implemente a opção mais reversível e marque-a como "decisão por omissão, pendente de
> confirmação", para que eu a revise.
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

O que estou pedindo: que **pare** diante de uma regra não escrita ou de uma bifurcação visível;
que pergunte com recomendação e alternativa (para que você decida em dez segundos, não em dez
minutos); que registre a decisão com as suas palavras textuais nos três lugares (o commit, a
pendência, o registro), não com uma paráfrase "melhorada"; e, para quando você não responde, a
opção mais reversível marcada como "por omissão", que é o que permite seguir sem que a decisão
desapareça.

**De fechamento (cada decisão):**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- A pergunta do agente, lida, com a sua recomendação e a sua alternativa.
- A sua decisão, consultada com o dono do domínio se não for você, redigida numa frase com as suas
  palavras exatas, as que você quer que fiquem para sempre (vão estar no commit, na pendência e no
  registro), e a data.
- Estado mínimo aceitável: a frase está escrita antes de colar o prompt, não se improvisa no chat.
  Uma regra parafraseada depois é uma regra diferente.

> Rule: [exact wording]. Decided by me, [date]. Write it down and continue. If what I am
> accepting is a risk -- that something can go wrong and we are going to live with it -- write it
> in `docs/ACCEPTED_RISKS.md` with my exact words and, beside it, what is going to tell somebody
> the day the case happens and where that is looked at. A line in a log somebody reads is enough;
> "we will see it" is not. If the project has accepted no risk yet, say so in that file instead of
> leaving it absent.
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
> Regra: [texto exato]. Decidida por mim, [data]. Anote e continue. Se o que estou aceitando é um
> risco —que algo pode dar errado e vamos conviver com isso—, escreva-o em
> `docs/ACCEPTED_RISKS.md` com as minhas palavras exatas e, ao lado, com o que alguém vai ficar
> sabendo no dia em que o caso ocorra e onde isso se olha. Uma linha num registro que alguém lê
> basta; «a gente vai ver» não. Se o projeto ainda não aceitou nenhum risco, diga-o nesse arquivo
> em vez de deixá-lo ausente.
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

O que estou pedindo: o formato mínimo de uma decisão: a regra textual, quem, quando. Três coisas;
sem qualquer uma das três não é uma decisão registrada.

## 3. Resultado esperado

- `docs/ACCEPTED_RISKS.md`: uma linha por risco aceito, com o que se aceita, as suas palavras,
  quem e quando, e —esta é a parte nova— o mecanismo que avisa no dia em que o caso ocorre e o
  lugar onde esse mecanismo se olha. Se ainda não aceitou nenhum, o arquivo di-lo: um registro
  vazio e um registro que ninguém escreveu leem-se igual e são coisas opostas.
- `docs/DECISIONS.md`: uma linha ou um parágrafo por decisão, com data, quem decidiu, a frase
  textual, a pendência ou commit onde se aplicou, e se foi "por omissão".
- Na especificação de cada pendência afetada: a regra com sua decisão e data.
- Em cada commit que implementa uma regra de negócio: a frase de origem.

## 4. Verificação de completude

- Abra três commits que toquem regras de negócio: cada um cita quem decidiu e quando?
- Há decisões "por omissão" sem confirmar? Confirme-as ou reverta-as; não as deixe.
- Há alguma regra no sistema que você não reconhece como sua? Se há, o agente a inventou: é uma
  falha do degrau, escreve-se como pendência e se revisa.
- As frases estão textuais ou "melhoradas" pelo agente? Têm que ser as suas.

## 5. Sinais de alerta

- Passou uma semana de trabalho e o registro de decisões não cresceu. Ou o trabalho foi
  puramente mecânico (raro) ou o agente decidiu sozinho.
- As decisões registradas estão todas redigidas com o mesmo estilo polido. São paráfrases do
  agente, não as suas palavras.
- Um usuário do sistema pergunta "por que ele faz isto?" e ninguém encontra a decisão.
