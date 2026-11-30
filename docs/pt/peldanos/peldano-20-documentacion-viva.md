# Passo 20 — Documentação viva e manuais que uma pessoa pode seguir sem IA (contrato do degrau)

**Fase:** saída para produção.
**Quando:** o manual de usuário cresce com cada bloco funcional, no fechamento, com as telas
novas; alimentado pelas pendências fechadas, que são a documentação do feito. Os três manuais
completos se geram na fase de saída para produção, depois do 15, e o teste com uma pessoa que não
programa se faz antes da primeira implantação. A rotina do mesmo commit rege durante toda a
operação.
**Forma:** rotina; mais um disparo longo quando se geram os manuais.
**Tamanho:** proporcional. Um sistema pequeno precisa, no mínimo, do manual de infraestrutura e
recuperação; o de usuário pode ser uma página. O que não muda: se a pessoa que o construiu
desaparece, outra tem que poder continuar.

## Para que serve

Faça com que o sistema possa ser usado, mantido e recuperado sem o agente e sem você. Se no dia
em que não há agente não se pode implantar, não está terminado. No método clássico a
documentação era cara e envelhecia; aqui regenerá-la é grátis, então a regra passa a ser "no
mesmo commit" e "reproduzível à mão". Os manuais que escrevi para o Plano de Saúde com esse
critério são o modelo [Ref. 24](../REFERENCIAS.md#ref-24); e o arquivo de projeto que virou um
histórico de milhares de linhas é o contraexemplo [Ref. 41](../REFERENCIAS.md#ref-41).

Um critério de qualidade para o manual de recuperação, que serve para julgá-lo sem ser técnico:
**tem que poder ser seguido por uma pessoa de confiança que não programe, às três da manhã, com o
sistema caído e o agente sem conexão**. Se em algum passo diz "consultar o desenvolvedor" ou
"conforme o caso", esse passo está incompleto.

E essa prova **deixa três coisas escritas**, porque se não deixa nada, a comporta se cumpre sem
medir nada — que é a forma mais barata de ter uma comporta decorativa. As três são: o **tempo
medido** de ponta a ponta (quando a pessoa começou, quando o sistema voltou a funcionar), o **ponto
exato onde travou** (o passo do manual, com as palavras dela, não com as suas), e **cada palavra que
não entendeu**. As três vão com data e com o nome de quem fez a prova. E cada palavra que não
entendeu **abre uma pendência**: ou se explica no manual, ou se troca o nome da coisa em todo o
sistema. Essa lista de palavras é, além disso, o melhor insumo do glossário do usuário do degrau 2,
e a retrospectiva do degrau 23 a usa como proposta de mudança.

Sem estes manuais, dito em uma palavra que não precisa de explicação: **o dono não é dono, é
inquilino**. Tem o sistema, paga por ele, e não pode entrar sem pedir permissão a quem o construiu.

E uma fonte que não se deve desperdiçar: as pendências fechadas. Cada uma traz sua
especificação, sua decisão, sua evidência e sua data. O manual de usuário não se escreve do zero
no final: monta-se, bloco a bloco, a partir das pendências que fecharam, e o diário de mudanças
sai diretamente delas.

## 1. Contexto necessário

O que segue é a lista genérica. Os arquivos concretos que você tem que ter prontos antes de cada
prompt, com seu conteúdo e seu estado mínimo, estão na seção 2, no bloco "Antes de enviar o
prompt" que precede cada um.

- Quem são os leitores de cada manual: o usuário final, quem mantém, quem opera a
  infraestrutura. O negócio sabe; o agente pergunta se não está claro.
- O sistema rodando no ambiente de teste, para tirar capturas reais.
- As pendências fechadas do bloco, com sua documentação de fechamento (degrau 5).
- `docs/DEPLOYMENT.md` (degrau 15) e `docs/LOCKS.md` (degrau 14), que são insumos.

## 2. Prompts

**Rotina (vai no contrato de convivência):**

**Antes de enviar o prompt**, isto tem que existir, e quem faz é você (ou o negócio com você), não
o agente:

- `docs/WORKING_AGREEMENT.md`, onde vai a rotina.
- A decisão de que manuais o sistema vai ter e para quem é cada um (o usuário final, quem mantém,
  quem opera a infraestrutura), escrita em `PROJECT.md` ou dita no chat, para que "o manual
  correspondente" faça sentido.
- Estado mínimo aceitável: há uma lista de manuais, cada um com o seu leitor.

> Every change that modifies what the user sees, what the operator does, or how the system is
> deployed, updates the corresponding manual in the same commit. At the close of every
> functional block, add to the user manual the screens and flows of the pending items closed
> in that block, with real screenshots from the test environment, and add their entries to the
> changelog. If you do not know which manual, ask.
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
> Toda mudança que modifique o que o usuário vê, o que o operador faz, ou como o sistema é
> implantado, atualiza o manual correspondente no mesmo commit. No fechamento de cada bloco
> funcional, acrescente ao manual de usuário as telas e os fluxos das pendências fechadas nesse
> bloco, com capturas reais do ambiente de teste, e acrescente suas entradas ao diário de
> mudanças. Se não souber a que manual vai, pergunte.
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

O que estou pedindo: a regra do mesmo commit, que é a única que mantém um manual em dia; o
fechamento de bloco como momento em que as pendências fechadas viram manual e diário de mudanças;
e a pergunta quando não está claro a que manual vai.

**Para gerar os manuais:**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- O sistema rodando no ambiente de teste com dados realistas, não vazio: as capturas saem dali.
- As pendências fechadas com a sua documentação de fechamento (degrau 5), que são a fonte do
  manual de usuário e do diário de mudanças.
- `docs/DEPLOYMENT.md` (degrau 15) e `docs/LOCKS.md` (degrau 14), que são o insumo do manual de
  infraestrutura e recuperação.
- O que só o negócio sabe, preparado para quando o agente perguntar: quem é responsável pelo quê,
  para que telefone se liga quando cai, quem faz a cópia de segurança, em que idioma o usuário lê.
- Estado mínimo aceitável: há dados no ambiente de teste, e você sabe para quem ligar às três da
  manhã.

> Generate three manuals from the system as it is today in the test environment: the user
> manual (screen by screen, with real screenshots, in the user's language, no jargon); the
> maintenance manual (how it is built, where everything is, how to run the test suite, how to
> add a module); and the infrastructure and recovery manual (how to deploy, how to roll back,
> how to restore a backup, what to do if it goes down; written for a person who has to do it by
> hand, without AI, at three in the morning). If for any section you need something only the
> business knows (who is responsible for what, which phone number to call), ask me; do not leave
> a gap and do not invent. Each manual carries a date and the system version.
>
> Then run a real restore drill and write it to `docs/RESTORE_DRILL.md`. First ask me the
> `acceptable_data_loss_window` -- how much data loss I accept; I decide it, you do not assume
> it -- and contrast the `backup_cadence` against it. Then, on a copy of the system and never
> on production, record `destroyed_and_restored`: DESTROY the database, restore it from the
> backup, and write the `rows_before` and `rows_after` counted per table and the `schema_after`
> migration the schema was left at. Restoring onto an empty database proves less, which is why
> the drill destroys first. A manual that names the procedure is not a restore that happened,
> and if there is no backup to restore from, tell me so as a red instead of closing the step.
>
> Reply in my language.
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
> Gere três manuais a partir do sistema tal como está hoje no ambiente de teste: o manual de
> usuário (tela por tela, com capturas reais, no idioma do usuário, sem jargão); o manual de
> manutenção (como está construído, onde está cada coisa, como rodar a bateria, como acrescentar
> um módulo); e o manual de infraestrutura e recuperação (como implantar, como voltar atrás,
> como restaurar um backup, o que fazer se cair; escrito para uma pessoa que tem que fazê-lo à
> mão, sem IA, às três da manhã). Se para alguma seção você precisar de algo que só o negócio
> sabe (quem é responsável pelo quê, para que telefone ligar), peça-me; não deixe um buraco nem
> invente. Cada manual leva data e versão do sistema.
>
> Depois corra um ensaio de restituição de verdade e escreva-o em `docs/RESTORE_DRILL.md`. Primeiro
> peça-me o `acceptable_data_loss_window`: quanta perda de dados aceito; decido-o eu, não o suponha.
> E contraste o `backup_cadence` contra isso. Depois, sobre uma cópia do sistema e nunca sobre
> produção, registre `destroyed_and_restored`: DESTRUA a base, restitua-a a partir da cópia de
> segurança e escreva os `rows_before` e os `rows_after` contados por tabela e a migração
> `schema_after` em que ficou o esquema. Restaurar sobre uma base vazia prova menos, e por isso o
> ensaio destrói primeiro. Um manual que nomeia o procedimento não é uma restituição que ocorreu, e
> se não houver cópia da qual restituir, diga-me isso como um vermelho em vez de fechar o degrau.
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

O que estou pedindo: os três manuais com seus leitores; capturas **reais** do ambiente de teste
(não desenhos nem descrições); o critério das três da manhã para o de recuperação; a cláusula de
completude na sua forma para documentar: o que só o negócio sabe se pergunta, e **não se deixa um
buraco nem se inventa**; e data e versão, para que se saiba a que sistema corresponde cada
manual.

## 3. Resultado esperado

- `docs/USER_MANUAL.md` (ou HTML), com capturas reais e incrustadas, que cresceu bloco a bloco.
- `docs/MAINTENANCE_MANUAL.md`.
- `docs/INFRASTRUCTURE_AND_RECOVERY_MANUAL.md`: passo a passo, para uma pessoa.
- `docs/CHANGELOG.md`, alimentado pelas pendências fechadas.
- Cada um com data e a versão do sistema que documenta.
- Nos commits que mudam telas, operação ou implantação: o manual atualizado.
- **O registro da prova do manual de recuperação**, com quatro coisas: a data e o nome de quem a
  fez; o tempo medido de ponta a ponta; o passo exato onde travou, com as palavras dela; e a lista
  de palavras que não entendeu. Mais uma pendência aberta por cada uma dessas palavras. Onde se
  escreve é sua escolha — no final do próprio manual de recuperação basta —; o que não é opcional é
  que exista.
- `docs/RESTORE_DRILL.md`: o recibo de um ensaio de restituição de verdade, com o
  `acceptable_data_loss_window` que você declarou, o `backup_cadence` contrastado contra ele, e uma
  corrida que **destruiu e restituiu** com os `rows_before` e `rows_after` contados e o
  `schema_after`. Que não haja cópia de segurança, escrito com honestidade, não fecha este degrau
  (CQ-22.3).

## 4. Verificação de completude

- Abra o manual de usuário numa tela ao acaso: a captura coincide com o que há hoje no ambiente
  de teste?
- O manual de recuperação, você conseguiria segui-lo, ou alguém de confiança que não programe?
  Leia a seção "caiu": diz o que fazer, em ordem, com os comandos?
- Escolha um commit recente que mudou uma tela: tocou no manual?
- O diário de mudanças tem uma entrada para cada pendência fechada do último bloco?
- Há um buraco tipo "[completar]" ou "consultar o responsável"? Aí o agente tinha que perguntar.
- Cada manual diz para que versão do sistema vale?
- A prova do manual de recuperação deixou seu registro: quanto tempo levou, onde a pessoa travou e
  que palavras não entendeu, com data e nome? E dessas palavras, cada uma abriu uma pendência? Se o
  registro diz "a prova foi feita" e nada mais, a prova não se pode repetir nem comparar: a comporta
  está cumprida no papel.

## 5. Sinais de alerta

- O manual de usuário tem capturas de uma versão que já não existe. Foi gerado uma vez e não se
  manteve: a regra do mesmo commit não está no contrato ou não está sendo aplicada.
- O manual de recuperação começa com "abra uma sessão com o agente". Se o agente é
  pré-requisito, não é um manual para uma pessoa.
- Ninguém fora do construtor leu nunca o manual de recuperação. Peça a alguém que o siga no
  ambiente de teste; o que travar é o que há que corrigir.
- A prova foi feita e não ficou registrada, ou ficou registrada como "deu bem". Então ninguém pode
  dizer quanto tempo levou nem onde esteve perto de não dar, e na próxima vez se começa de zero.
- O registro não tem nem uma palavra na lista das que não se entenderam. Acontece de vez em quando
  e é verdade; acontece sempre e significa que ninguém perguntou.
