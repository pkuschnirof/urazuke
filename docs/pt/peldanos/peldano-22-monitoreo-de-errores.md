# Passo 22 — Monitoramento de erros e relatório cíclico: nenhum erro sem pendência (contrato do degrau)

**Fase:** operação.
**Quando:** monta-se na fase de operação, com a primeira implantação, junto com o 21, sobre os
registros do 16; a partir daí roda sozinho, com alertas na hora e um relatório cíclico que se lê
com o dono. Cada erro novo entra no ciclo como pendência corretiva e se fecha
com o teste que o reproduz em vermelho. Num legado, a primeira leitura é a linha base: os erros
que já existiam no primeiro dia viram pendências com a sua marca de velocidade, e nenhum fica
como "conhecido" sem uma pendência que diga por que se tolera e até quando.
**Forma:** um único disparo para montar; depois, rotina cíclica.
**Tamanho:** obrigatório em todo projeto com usuários: a captura centralizada e o relatório não
se negociam; os alertas na hora, proporcionais.

## Para que serve

Um sistema em produção produz erros que nenhum usuário reporta: o que viu a tela em branco e
tentou de novo, o da tarefa noturna que falhou e ninguém olha, o da chamada externa que devolveu
um erro e o código engoliu. Se não os capturo, não existem até que existam demais. Este degrau é
a contraparte do 21: aquele vigia o desempenho, este vigia os erros, e os dois terminam no mesmo
lugar, o ciclo, como pendências corretivas. As regras de fundo são duas. **Nenhum erro sem
pendência**: um erro novo abre uma, e se fecha com o teste que o reproduz em vermelho, como pede
o modo corretivo do caminho evolutivo. E **não existe o "erro conhecido"** sem uma pendência que
diga por que se tolera e até quando; "esse erro sempre esteve aí" é a frase com que um sistema
apodrece. O erro de autenticação reportado como sucesso [Ref. 43](../REFERENCIAS.md#ref-43) e as
quatro rodadas até a causa raiz [Ref. 22](../REFERENCIAS.md#ref-22) são os dois antecedentes: o
primeiro, de que os erros se escondem se não forem capturados por máquina; o segundo, de que um
erro sem reprodução se corrige várias vezes.

**Se você está começando.** Um *erro* é qualquer coisa que o sistema tentou fazer e não
conseguiu: uma tela que não carregou, uma tarefa noturna que se interrompeu, uma chamada a outro
serviço que falhou. Uma *exceção não tratada* é um erro que o código não previu e que corta o que
estava fazendo. *Capturar* um erro é guardá-lo com todos os seus dados (quando, em que versão,
com que identificador, a *pilha*, que é a lista de passos do programa até a falha) num único
lugar central, em vez de deixá-lo se perder na tela de um usuário. *Agrupar* é juntar as mil
vezes que aconteceu o mesmo erro numa só entrada com um contador. E a *taxa de erro por fluxo* é,
de cada cem vezes que alguém cadastrou um turno, quantas falharam.

## 1. Contexto necessário

O que segue é a lista genérica. Os arquivos concretos que você tem que ter prontos antes de cada
prompt, com seu conteúdo e seu estado mínimo, estão na seção 2, no bloco "Antes de enviar o
prompt" que precede cada um.

- A observabilidade (16): os erros chegam com identificador de correlação, versão e ator.
- A tabela de cadeados (14): os erros em ações com consequência são alerta imediato.
- Produção implantada (15), com o navegador do usuário incluído na captura.
- O canal de alertas e o ciclo do relatório, compartilhados com o 21.

## 2. Prompts

**Inicial (montar e demonstrar):**

**Antes de enviar o prompt**, isto tem que existir, e quem faz é você (ou o negócio com você), não
o agente:

- `docs/OBSERVABILITY.md` (16) fechado: os erros têm que sair com identificador, versão, ambiente
  e ator.
- `docs/LOCKS.md` (14): a lista de ações com consequência, cujos erros são alerta na hora.
- O canal e o ciclo do relatório, os mesmos do degrau 21, decididos com o dono; e o número de
  ocorrências por hora de um erro conhecido a partir do qual você quer alerta, para o vazio do
  prompt.
- Onde se guardam os erros e por quanto tempo (o mesmo lugar que os registros, ou um serviço de
  captura de erros), decidido por você, com a regra de que não contêm dados pessoais.
- Estado mínimo aceitável: os erros já saem com identificador (16) e há um canal com uma pessoa
  que o lê.

> We are going to make sure that no error in production goes unseen. Using the records of step 16,
> set up: (1) centralized capture of every error and unhandled exception in the backend, in the jobs
> and in the user's browser, with the correlation id, the version, the environment, the actor (never
> personal data) and the stack; (2) grouping of errors by cause, so that one defect is one entry,
> with its count, first and last occurrence, versions affected and the flows it touches; (3) alerts
> to [channel] for every new error type, for a known error that crosses [N] occurrences per hour,
> and for any error inside a consequential action of `docs/LOCKS.md`; (4) a cyclic report, [weekly],
> generated automatically, with: new errors, recurring errors and their trend, the errors fixed in
> the period with their pending item, the error rate per flow against the previous period, and what
> you propose for each open one; (5) the rule that every new error type opens a corrective pending
> item, closed with the test that reproduces it in red, and that there is no "known error" without a
> pending item that says why it is tolerated and until when. Show me one error provoked on purpose
> in the test environment, in the browser, followed by its id to the backend record, the alert and
> the report. Tag every captured error with its source, and keep the errors of the tools that watch
> the system (the panel, the resident agent, the monitoring itself) apart from the errors of the
> system: the report lists them in a separate section, and only the system's errors open pending
> items. Document it in `docs/MONITORING.md`.
>
> And prove `error_reconstructed` in that same document: take ONE real error, follow it from
> where it was thrown to its line in the register, and show me the same trace on both sides.
> Counting errors is not seeing them: a counter of 5xx counts while the collector discards the
> line for not having the expected shape, and then the figure is a count over something nobody
> could look at.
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
> Vamos nos assegurar de que nenhum erro em produção passe sem ser visto. Com os registros do
> degrau 16, monte: (1) a captura centralizada de cada erro e exceção não tratada no backend, nas
> tarefas e no navegador do usuário, com o identificador de correlação, a versão, o ambiente, o
> ator (nunca dados pessoais) e a pilha; (2) o agrupamento de erros por causa, de modo que um
> defeito seja uma entrada, com a sua quantidade, primeira e última ocorrência, versões afetadas
> e os fluxos que toca; (3) alertas para [canal] para cada tipo de erro novo, para um erro
> conhecido que ultrapasse [N] ocorrências por hora, e para qualquer erro dentro de uma ação com
> consequência de `docs/LOCKS.md`; (4) um relatório cíclico, [semanal], gerado automaticamente,
> com: erros novos, erros recorrentes e a sua tendência, os erros corrigidos no período com a sua
> pendência, a taxa de erro por fluxo em relação ao período anterior, e o que você propõe para
> cada um que esteja aberto; (5) a regra de que cada tipo de erro novo abre uma pendência
> corretiva, fechada com o teste que o reproduz em vermelho, e de que não existe o "erro
> conhecido" sem uma pendência que diga por que se tolera e até quando. Mostre-me um erro
> provocado de propósito no ambiente de teste, no navegador, seguido pelo seu identificador até o
> registro do backend, o alerta e o relatório. Marque cada erro capturado com a sua fonte, e
> mantenha separados os erros das ferramentas que observam o sistema (o painel, o agente residente,
> o próprio monitoramento) dos erros do sistema: o relatório os lista numa seção à parte, e só os
> erros do sistema abrem pendentes. Documente-o em `docs/MONITORING.md`.
>
> E prove o `error_reconstructed` nesse mesmo documento: tome UM erro real, siga-o desde onde foi
> lançado até a sua linha no registro, e mostre-me o mesmo rastro nos dois lados. Contar erros não é
> vê-los: um contador de 5xx conta enquanto o coletor descarta a linha por não ter a forma esperada,
> e então a cifra é uma conta sobre algo que ninguém pôde olhar.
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

**Os erros da ferramenta não são erros do sistema.** A captura centralizada separa por fonte: os erros do sistema e os das ferramentas que o observam (o painel, o agente residente, o próprio monitoramento) são guardados com fonte distinta, o relatório os lista em seções separadas, e só os do sistema abrem pendentes. Na prática Turnera, o primeiro relatório cíclico abriu seis "bugs" que eram o painel do Forge falando com um servidor desligado. (Decisão D-038.)

O que estou pedindo: a captura nos três lugares onde os erros se escondem (backend, tarefas,
navegador), com o identificador do 16 para poder segui-los; o agrupamento, sem o qual o relatório
é uma lista de dez mil linhas; os três alertas que importam (novo, recorrente que cresce, com
consequência); o relatório com a taxa por fluxo, que é o número que o dono entende; as duas
regras; e a demonstração de ponta a ponta, do navegador ao relatório.

**Rotina de cada ciclo (vai no contrato de convivência):**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- O relatório cíclico de erros recém-gerado, lido por você.
- `docs/PENDING.md` à mão, para verificar que os recorrentes têm pendência.
- Estado mínimo aceitável: você leu o relatório antes de colar o prompt.

> With every cyclic error report: go through it with me; open the corrective pending items for
> the new errors, each with the way to reproduce it; confirm that every recurring error has a
> pending item or a written reason with a date; and tell me which errors disappeared and why,
> with the commit that fixed each one. An error that disappeared without a fix is not solved: it
> is hiding, and it stays in the report until its cause is known.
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
> Com cada relatório cíclico de erros: percorra-o comigo; abra as pendências corretivas dos erros
> novos, cada uma com a forma de reproduzi-lo; confirme que cada erro recorrente tem uma
> pendência ou uma razão escrita com data; e diga-me que erros desapareceram e por quê, com o
> commit que corrigiu cada um. Um erro que desapareceu sem correção não está resolvido: está
> escondido, e fica no relatório até que a sua causa seja conhecida.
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

O que estou pedindo: a disciplina do ciclo, e a regra do erro que desaparece, que é a mais
contraintuitiva e a que mais vale: um erro que foi embora sozinho volta sozinho.

## 3. Resultado esperado

- Captura centralizada de erros no backend, nas tarefas e no navegador, agrupados por causa, sem
  dados pessoais.
- Alertas por erro novo, recorrente que cresce, e com consequência.
- O relatório cíclico com a taxa de erro por fluxo.
- `docs/MONITORING.md` completo (com o 21); a rotina no contrato.
- Uma pendência para cada erro aberto; nenhum "conhecido" sem pendência.
- Em `docs/MONITORING.md`: o `error_reconstructed`, ou seja, um erro real seguido desde onde foi
  lançado até a sua linha no registro, com o mesmo rastro nos dois lados. Contar erros não é vê-los
  (CQ-19.2).

## 4. Verificação de completude

- Provoque você um erro no navegador em teste (uma ação que você sabe que falha): apareceu na
  captura com o seu identificador, e o alerta chegou até você?
- Leia o último relatório: há algum erro recorrente sem pendência nem razão?
- Pegue um erro "corrigido" do relatório: a pendência tem o teste que o reproduziu em vermelho?
- A taxa de erro por fluxo está lá, e baixou ou subiu em relação ao período anterior?
- Procure um dado pessoal na captura de erros: não pode estar.

## 5. Sinais de alerta

- Zero erros em produção durante um mês com usuários reais. Não existe sistema assim; a captura
  não está vendo o navegador ou as tarefas.
- Um erro com mil ocorrências e um comentário "conhecido, não afeta". Sem pendência, sem data.
- Os erros se "corrigem" reiniciando o serviço. Desaparecem e voltam.
- O relatório de erros e o de recursos são lidos por gente diferente e ninguém os cruza: a
  consulta lenta do 21 é a causa do tempo de espera esgotado do 22.
