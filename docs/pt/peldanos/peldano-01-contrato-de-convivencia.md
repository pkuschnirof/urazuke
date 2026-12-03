# Passo 1 — O contrato de convivência (contrato do degrau)

**Fase:** arranque.
**Quando:** uma única vez, imediatamente depois da elegibilidade; revisa-se quando um tropeço o
exige.
**Forma:** um disparo, com uma volta de ajuste sua.
**Tamanho:** obrigatório em todo projeto. É o degrau mais barato de todos e o que mais frustração
evita.

## Para que serve

Coloque por escrito, antes da primeira linha de código, como vocês vão trabalhar, você e o
agente. Parece uma formalidade e não é: é o que evita que o agente "ajude" expandindo o escopo,
deixe dívida para depois, ou relate como feito o que acredita ter feito. Na minha ferramenta
este arquivo se chama `SQ.md` (padrões de qualidade); o nome não importa, o conteúdo sim.

Pense assim: o agente é um colaborador novo que chega cada manhã sem memória de ontem. O
contrato é o que você diz a ele no primeiro dia, e o que ele vai reler todos os dias. Se você não
o escreve, vai ter que dizer a cada vez, e vai dizer diferente a cada vez. Eu o escrevi pela
primeira vez quando já levava duas semanas repetindo a mesma coisa em cada sessão
[Ref. 1](../REFERENCIAS.md#ref-1), e nada do que coloquei era novo em engenharia de sistemas; o
novo era ter que escrevê-lo para alguém sem memória.

## 1. Contexto necessário

O que segue é a lista genérica. Os arquivos concretos que você tem que ter prontos antes de cada
prompt, com seu conteúdo e seu estado mínimo, estão na seção 2, no bloco "Antes de enviar o
prompt" que precede cada um.

- Nenhum do projeto: é o primeiro arquivo.
- Seu: suas preferências de trabalho (idioma, como quer que lhe perguntem, o que considera uma
  perda do seu tempo, que nível de autonomia dá ao agente).

## 2. Prompts

**Inicial:**

**Antes de enviar o prompt**, isto tem que existir, e quem faz é você (ou o negócio com você), não
o agente:

- Nada do projeto: é o primeiro arquivo que se escreve. Se você já fez o degrau 0,
  `docs/ELIGIBILITY.md` existe e está bem que o agente o veja, mas não é necessário.
- As suas preferências de trabalho, pensadas antes de começar e anotadas numa lista curta que você
  tem à mão (num papel, ou em `docs/MY_PREFERENCES.md` se quiser que fique no repositório): em que
  idioma quer a conversa; quanto quer que ele pergunte (pouco e com recomendação, ou muito); o que
  considera uma perda do seu tempo; que nível de autonomia dá a ele (pode fazer commits sozinho?,
  pode implantar no ambiente de teste sozinho?, em produção nunca?); o que você não tolera. O
  agente vai perguntar sobre isto; a lista é para que você responda em uma linha e não improvise.
- A pasta do projeto criada e o agente aberto ali.
- Estado mínimo aceitável: você sabe responder cada uma dessas cinco perguntas. O contrato que
  sair vai ser tão bom quanto as suas respostas.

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

> [pt]
> Antes de escrever código, vamos fixar o contrato de convivência entre você e eu. Escreva
> `docs/WORKING_AGREEMENT.md` com pelo menos estas regras, cada uma com uma linha que explique o
> que evita: (1) Meu tempo é sagrado: não me pergunte o que você pode resolver sozinho, e quando
> perguntar, pergunte em prosa, com a sua recomendação. (2) Zero dívida técnica: o que quebra se
> conserta na raiz, com seu teste de regressão, na mesma sessão. (3) Escopo exato: nem mais nem
> menos do que o pedido; se vir outra coisa, anote como pendência, não faça. (4) A documentação se
> atualiza no mesmo commit que a mudança. (5) Nunca relate como feito algo que você não verificou, e
> separe o que verificou do que acredita em três gavetas e não em duas: verificado por uma
> máquina; verificado sem guarda, que é uma medição humana que qualquer um pode repetir e que
> nenhuma comporta cuida; e acreditado. O que cair na gaveta do meio nomeia a comporta que o
> deixaria verde e diz quem o mediu e quando; sem essas duas coisas é uma crença com um nome
> melhor. (6) Fale o meu idioma. (7) Todo número que você
> me entrega e do qual depende uma decisão vem com o seu recibo: o que contou, quantos esperava
> contar, de que dependeu e o que informa quando você não pôde olhar; se é lido igual quando você
> não pôde olhar, não é um número. (8) Um comando que você apresenta como de somente leitura corre
> sem permissão de escrever, e uma comprovação que exerce uma operação destrutiva corre onde a sua
> sentença não pode aterrissar: que nada mudou mede-se, não se promete. (9) Depois de escrever um
> arquivo, leia-o de volta do disco e relate o que leu e não o que escreveu: que exista, que tenha
> o tamanho que você esperava, que comece e termine onde deve, e que não tenha bytes que ninguém
> colocou. É o mecanismo da regra (5) e não uma regra ao lado: a camada que escreve não é o disco,
> e a resposta dela não é uma leitura. (10) O nome de um arquivo que o método ou uma comporta
> lhe pedem é protocolo e não se traduz: viaja no idioma que o dado declara, e o que se traduz é o
> que está dentro. Se eu lhe pedir a documentação no meu idioma, isso é sobre o conteúdo: um
> arquivo renomeado para o meu idioma deixa o degrau em vermelho com o trabalho feito e sem que
> ninguém possa ver por quê. Acrescente as regras que
> achar que este projeto precisa, marcadas como propostas, e traga cada uma com a falha medida
> que a tornou necessária: uma regra sem a sua falha não entra. Não há orçamento de regras —o
> que precisa de motivo escrito é uma regra sem nada atrás, não a nona— e o total em vigência
> quem o conta é uma comporta e nunca uma linha escrita à mão. Se precisar saber algo sobre como eu
> trabalho para escrever isto, pergunte-me.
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

O que estou pedindo: as dez regras mínimas, cada uma com a falha que evita (isso é o que as
torna regras e não conselhos); que proponha regras próprias do projeto mas as marque como
propostas, para que você as aceite ou rejeite; e que pergunte o que precisar saber sobre você.
Um contrato redigido sem uma única pergunta é suspeito: o agente não conhece a pessoa com quem
vai trabalhar.

**De fechamento:**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- O rascunho de `docs/WORKING_AGREEMENT.md` que o agente escreveu, lido inteiro por você. Para
  cada regra que ele propôs, o seu veredicto: você a aceita ou a rejeita, e se a rejeita, uma
  razão de uma linha. Isso vai nos buracos [X, Y] e [Z] do prompt, e quem os preenche é você.
- As respostas ao que ele perguntou sobre como você trabalha, já dadas no chat.
- Estado mínimo aceitável: não fica nenhuma regra proposta sem veredicto. Uma regra que você não
  aceitou nem rejeitou fica no contrato como se você a tivesse aceitado.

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

> [pt]
> Aceito as regras 1 a 10 e as suas propostas [X, Y]; rejeito [Z] porque [razão]. Cada proposta
> que fica vem com a falha medida que a tornou necessária, na sua linha: uma regra sem a sua
> falha não fica, seja qual for a conta, e o total em vigência quem o conta é uma comporta e não
> uma linha escrita à mão. Feche o contrato
> com a data de hoje e um número de versão. Depois acrescente ao arquivo de projeto a instrução
> de ler este contrato ao começar cada sessão.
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

O que estou pedindo: que feche o contrato com data e versão, e que o engate ao arquivo de projeto
para que seja lido em cada sessão. Sem esse engate o contrato existe mas não age.

## 3. Resultado esperado

Um arquivo `docs/WORKING_AGREEMENT.md` (ou `SQ.md`, ou `CONTRATO.md`) com:

- Data e versão.
- Cada regra numerada, em uma ou duas frases, com a falha que evita.
- As regras próprias do projeto, marcadas como tais.
- Uma linha ao pé que diga que o agente propõe mudanças mas não edita o contrato sozinho.

E uma linha no arquivo de projeto (`PROJECT.md` ou `CLAUDE.md`) que ordene lê-lo ao começar cada
sessão.

## 4. Verificação de completude

- Estão as dez regras mínimas, cada uma com a falha que evita? As regras (7) e (8) são a versão de
  conduta das duas regras do recibo do Anexo H (CQ-19 e CQ-20) e não uma cópia do seu enunciado: o
  anexo exige o recibo dos instrumentos do sistema, e o contrato exige-o dos números que o agente
  lhe entrega na conversa e dos quais depende uma decisão. E a (9) não é uma regra a mais: é o
  **mecanismo** da (5), porque entre «escrevi» e «está escrito» há um disco que ninguém leu. E a
  (10) é a única que não fala de conduta mas de **endereços**: o nome do arquivo é o endereço pelo
  qual outra peça o procura, então pedir a documentação no seu idioma é pedir o conteúdo e nunca o
  nome.
- A (5) tem as suas três gavetas, e o que está na do meio nomeia a comporta que o deixaria verde
  e diz quem o mediu e quando? Sem essas duas coisas, «verificado sem guarda» é uma crença com
  um nome melhor e a gaveta vira uma porta de saída. Se uma afirmação concreta está na gaveta
  certa, isso você julga: nenhuma verificação pode vê-lo.
- A conta das regras em vigência quem a diz é uma comporta, ou uma linha escrita à mão? Pergunte
  pelo contador e não pelo número: o único contrato real que o método mediu dizia uma cifra e
  tinha outra, até que uma comporta as contou.
- Há alguma regra escrita como aspiração ("tentar…", "na medida do possível…")? Se há, não serve:
  as regras se cumprem ou não.
- O arquivo de projeto ordena lê-lo em cada sessão?
- O agente lhe fez pelo menos uma pergunta sobre como você trabalha? Se redigiu tudo sem
  perguntar nada, é suspeito: ele não conhece você.

## 5. Sinais de alerta

- O contrato tem uma regra sem a falha medida que a tornou necessária. **Esse** é o sinal, e não
  a quantidade: o que torna um contrato irrespeitável não é quantas regras tem, mas ter alguma
  que ninguém consegue justificar. Uma cifra posta como teto deixaria em infração o projeto que
  aplicou o método com mais cuidado, por ter feito o que o método lhe pediu, e o caminho de um
  sistema herdado nasceria vermelho no dia um. O total quem o conta é uma comporta.
- Uma regra diz "o agente pode modificar este contrato quando considerar necessário". Não.
- Duas semanas depois, o agente faz algo que o contrato proíbe e ninguém nota. O contrato não
  está sendo lido: revise o engate no arquivo de projeto.
