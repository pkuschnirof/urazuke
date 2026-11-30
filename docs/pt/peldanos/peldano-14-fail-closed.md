# Passo 14 — Fail-closed, cadeados e zero dano silencioso (contrato do degrau)

**Fase:** saída para produção.
**Quando:** na fase de saída para produção, ANTES de construir qualquer funcionalidade que cobre,
envie, aprove ou apague; revisa-se com cada ação nova com consequências. As automações novas
começam em modo de ensaio e se habilitam depois de olhar seu registro por uns dias.
**Forma:** conversa: o agente lista as ações com consequência, você confirma quais levam cadeado
e de que tipo.
**Tamanho:** obrigatório assim que o sistema faz algo irreversível (cobrar, enviar, apagar,
aprovar). Um sistema de somente leitura pode pulá-lo; no momento em que ganha seu primeiro botão
que age sobre o mundo, este degrau passa a ser o mais importante.

## Para que serve

Faça com que o sistema, diante de uma dúvida ou de uma falha, NÃO aja, e que o diga. Soa óbvio e
é o contrário do que o software faz por padrão, que diante da dúvida segue em frente. Evita a
dupla cobrança, a aprovação automática sem passar por um humano, o `git add -A` que sobe uma
credencial, e o apagamento de dados do cliente. Os cadeados que coloquei no Plano de Saúde são o
modelo: o botão de pânico com dupla trava, o aprovador automático em modo de ensaio, o vigia com
guardas [Ref. 28](../REFERENCIAS.md#ref-28); e o reflexo de que uma falha deixe uma linha sem seu
botão em vez de quebrar a listagem inteira [Ref. 25](../REFERENCIAS.md#ref-25).

O princípio tem nome, "fail-closed", e vem da segurança física: uma porta de segurança que fica
fechada quando a luz acaba. O contrário, "fail-open", é a porta que se abre. Em software a
maioria das coisas é fail-open por padrão: se a validação falha, o código segue; se o serviço não
responde, assume-se que está tudo bem. O método inverte o padrão: **na dúvida, não**. E se aplica
tanto ao sistema quanto ao agente que o opera.

## 1. Contexto necessário

O que segue é a lista genérica. Os arquivos concretos que você tem que ter prontos antes de cada
prompt, com seu conteúdo e seu estado mínimo, estão na seção 2, no bloco "Antes de enviar o
prompt" que precede cada um.

- **Levantamento de ações com consequência**, nomeado assim de forma genérica: o que o sistema
  faz que cobra, envia, aprova, apaga, ou avisa alguém de fora; o que acontece se for feito duas
  vezes; o que acontece se for feito errado; como se desfaz. O negócio sabe; o agente avalia se a
  lista está completa e pergunta. A árvore semântica ajuda: cada processo com consequência está
  ali.
- Que ações o próprio agente pode fazer sobre o sistema (se está embarcado).

## 2. Prompts

**Inicial:**

**Antes de enviar o prompt**, isto tem que existir, e quem faz é você (ou o negócio com você), não
o agente:

- `docs/CONSEQUENTIAL_ACTIONS_SURVEY.md`: o levantamento de ações com consequência, escrito com o
  dono do domínio. O que o sistema faz ou vai fazer que cobra, envia, aprova, apaga, ou avisa
  alguém de fora; e para cada ação: o que acontece se for feita duas vezes, o que acontece se for
  feita mal, como se desfaz, e quem deveria poder fazê-la. Os processos da árvore semântica lhe
  dão a lista de partida: percorra-os um por um. O prompt o nomeia "the survey of consequential
  actions", sem caminho: guarde-o com este nome ou diga no chat onde está.
- Se o agente vai estar embutido ou residente: que ações ele mesmo pode fazer sobre o sistema,
  numa seção à parte do mesmo levantamento.
- `docs/SEMANTIC_TREE.md`, em dia.
- Estado mínimo aceitável: cada processo da árvore que atua sobre o mundo está na lista com o seu
  "o que acontece se for feito duas vezes".

> We are going to decide which actions of the system need a lock. Read the survey of
> consequential actions, and go through the code looking for everything that charges, sends,
> approves, deletes or notifies outwards. Compare the two lists: if the code has actions the
> survey does not mention, or the other way round, ask me before going on. For every action
> propose: whether it is reversible, which lock it gets (explicit confirmation, double safety,
> dry-run mode, daily limit, a human in the loop), and what the way back is if it goes wrong.
> General rule: on any doubt or failure along the way, the action is NOT executed and the reason
> is logged. Present me the table; I confirm lock by lock.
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
> Vamos decidir que ações do sistema precisam de cadeado. Leia o levantamento de ações com
> consequência, e percorra o código procurando tudo o que cobra, envia, aprova, apaga ou avisa
> para fora. Compare as duas listas: se o código tem ações que o levantamento não menciona, ou
> ao contrário, pergunte-me antes de seguir. Para cada ação proponha: se é reversível, que
> cadeado leva (confirmação explícita, dupla trava, modo de ensaio, limite diário, um humano no
> circuito), e qual é o caminho de volta se der errado. Regra geral: diante de qualquer dúvida ou
> falha no caminho, a ação NÃO se executa e o motivo se registra. Apresente-me a tabela; eu
> confirmo cadeado por cadeado.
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

O que estou pedindo: o cruzamento entre o que o negócio disse e o que o código faz (aí aparecem
as ações de que ninguém se lembrava); a cláusula de completude na sua forma para este degrau: as
diferenças entre as duas listas se perguntam, não se resolvem; para cada ação, reversibilidade,
cadeado e caminho de volta; e a regra geral do fail-closed escrita no prompt, para que fique na
tabela e no código.

**De fechamento:**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- A tabela que o agente apresentou, lida cadeado por cadeado com o dono; para cada linha, a sua
  confirmação ou a sua mudança, escritas para os buracos [list], [X] e [Y] do prompt.
- Estado mínimo aceitável: não há linha sem veredicto. Um cadeado não confirmado é um cadeado que
  não vai ser implementado.

> I confirm locks [list]; change [X] to [Y]. Implement them with one test per lock that proves
> that, under the doubt condition, the action does NOT happen (proved red against the version
> without the lock). Record the final table in `docs/LOCKS.md`. And for any new automation:
> dry-run mode first, logging what it would have done, until I enable it.
>
> Then write `docs/THIRD_PARTY_EXECUTION.md`: the inventory of the third-party code this
> system EXECUTES -- not the code it imports: install scripts that run when a dependency is
> installed, binaries put on the path, permanent background processes, and hooks that run a
> command on an event. For each entry: what it runs, when it runs, the privilege it `runs_as`,
> and MY decision -- accepted, narrowed or rejected, with who and when. Carry `entries_total`
> and `entries_with_a_decision` at the head: an inventory whose entries nobody resolved
> verifies nothing. If an entry runs with more privilege than it needs, say so and ask me.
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
> Confirmo os cadeados [lista]; mude [X] por [Y]. Implemente-os com um teste por cadeado que
> prove que, na condição de dúvida, a ação NÃO ocorre (provado em vermelho contra a versão sem o
> cadeado). Registre a tabela final em `docs/LOCKS.md`. E para toda automação nova: modo de
> ensaio primeiro, registrando o que teria feito, até que eu a habilite.
>
> Depois escreva `docs/THIRD_PARTY_EXECUTION.md`: o inventário do código de terceiros que este
> sistema EXECUTA —não o que importa: os scripts de instalação que correm ao instalar uma
> dependência, os binários que ficam no PATH, os processos de fundo permanentes e os ganchos que
> correm um comando diante de um evento—. Por cada entrada: o que corre, quando corre, com que
> privilégio (`runs_as`) e A MINHA decisão: aceita, acotada ou rejeitada, com quem e quando. Leve
> `entries_total` e `entries_with_a_decision` na cabeça: um inventário cujas entradas ninguém
> resolveu não verifica nada. Se uma entrada corre com mais privilégio do que precisa, diga-o e
> pergunte-me.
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

O que estou pedindo: o teste por cadeado **provado em vermelho** (sem o cadeado, a ação ocorria;
com o cadeado, não), que é o degrau 8 aplicado à segurança; a tabela final; e a regra do modo de
ensaio para toda automação nova, que é o que permite ver o que teria feito antes de deixá-la
fazer.

## 3. Resultado esperado

- `docs/LOCKS.md`: uma linha por ação com consequência: o que faz, se é reversível, o cadeado, o
  caminho de volta, quem o aprovou e quando.
- Um teste por cadeado, provado em vermelho, que verifica que na dúvida a ação não ocorre.
- As automações novas começando em modo de ensaio, com o registro de "teria feito".
- Se o agente está embarcado: suas permissões escritas (o que pode ler, o que pode mudar, o que
  exige aprovação).
- `docs/THIRD_PARTY_EXECUTION.md`: o inventário do código de terceiros que o sistema **executa**,
  com `entries_total`, `entries_with_a_decision`, o privilégio de cada entrada e a sua decisão por
  entrada. Que o inventário exista não basta: o que fecha o degrau é que cada entrada tenha decisão
  (CQ-22.4).
- A verificação desse inventário **contra o servido**: as páginas que o leitor recebe pedidas pela
  rede, os bytes contrastados contra os do repositório uma vez subtraídas as injeções que o
  inventário declara, e a data da última corrida. Uma comprovação que só lê o repositório não pode
  estabelecer o que o leitor executa (CQ-25).

## 4. Verificação de completude

- Cada ação que cobra, envia, aprova ou apaga está na tabela? Pense numa que não esteja e
  pergunte.
- Cada cadeado tem seu teste em vermelho? ("Sem o cadeado, a ação ocorria; com o cadeado, não.")
- Toda ação irreversível tem caminho de volta escrito? Se não tem, precisa de dupla trava.
- As automações novas começaram em modo de ensaio? Você viu o registro de "teria feito" antes de
  habilitá-las?
- O que acontece se o agente embarcado tenta algo fora de suas permissões? Peça que ele tente e
  lhe mostre a recusa no log.
- Com que privilégio correu cada verificação? O comando que se apresenta como de somente leitura,
  sem permissão de escrever; e a sonda que exerce a ação impedida, correndo onde a sua sentença não
  pode aterrissar, com o estado contado antes e depois (CQ-20).
- O que afirmas do inventário, perguntaste-o ao servidor ou ao repositório? Pede as páginas pela
  rede, subtrai-lhes as injeções que o inventário declara e exige que o que fique seja byte a byte o
  do repositório. E o contraste corre com calendário e não só com um commit? O que o lado que serve
  acrescenta ou retira muda sem um commit, portanto uma corrida ausente ou velha é vermelha
  (CQ-25).

## 5. Sinais de alerta

- Uma automação passou de "não existe" a "roda sozinha" sem um período de modo de ensaio.
- O log não tem nenhuma entrada de "ação não executada por dúvida". Ou o sistema nunca duvida
  (impossível) ou quando duvida segue em frente.
- Um cadeado pode ser pulado com um parâmetro "para testes". Esse parâmetro vai ficar ligado em
  produção.
