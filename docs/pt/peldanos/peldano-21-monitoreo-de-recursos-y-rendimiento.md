# Passo 21 — Monitoramento de recursos, funções e consultas fora de faixa, com relatório cíclico (contrato do degrau)

**Fase:** operação.
**Quando:** monta-se na fase de operação, com a primeira implantação em produção, com os
limiares do 19 e as métricas do 16; a partir daí, roda sozinho, e o relatório cíclico se lê com o
dono em cada ciclo (semanal num sistema com consequências, mensal num pequeno). Cada
evento fora de faixa entra no ciclo como pendência corretiva. Num legado, igual, com uma
diferença: a primeira leitura do relatório é a linha base, e o que já estava fora de faixa no
primeiro dia se converte em pendências com a sua marca de velocidade.
**Forma:** um único disparo para montar; depois, rotina cíclica.
**Tamanho:** mínimo num projeto pequeno (um relatório mensal, um alerta de disco e um de erros de
banco); completo num com consequências (limiares por função e por consulta, alertas, relatório
semanal).

## Para que serve

Os testes do degrau 19 dizem como se comporta o sistema um dia, com uma carga que eu escolhi. A
produção é todos os dias, com a carga que os usuários escolhem, com os dados crescendo, e com
mudanças que entram toda semana. O que estava em faixa em outubro sai de faixa em março sem que
ninguém mude nada, só porque a tabela cresceu. Este degrau existe para que isso se veja **antes
que o usuário o veja**: o uso de recursos contra a capacidade, o tempo de resposta de cada
função, cada ponto de entrada, cada tarefa e cada consulta, comparado com os limiares do 19 e com
a sua própria história; um alerta quando algo sai de faixa; e um relatório cíclico que eu leio
com o dono, onde cada desvio tem uma causa ou uma pendência. O teto apertado ao medido
[Ref. 37](../REFERENCIAS.md#ref-37) é a ideia de fundo: a faixa não é uma opinião, é o número medido
mais uma margem; e a cota de integração contínua que se esgotou sem que ninguém olhasse
[Ref. 39](../REFERENCIAS.md#ref-39) é a falha que ele evita: um recurso que se consome sem
monitoramento se descobre quando acaba.

Duas regras que não negocio. Um alerta que dispara e ninguém lê é um defeito do alerta, não de
quem não o leu: ajusta-se ou elimina-se. E um limiar não se sobe para calar um alerta sem uma
razão medida escrita.

**Se você está começando.** *Monitorar* é olhar o sistema o tempo todo por máquina e avisar
quando algo sai do normal. Os *recursos* são o que o sistema consome: processador, memória,
disco, conexões ao banco, e também cotas de serviços externos (quantas mensagens por mês o
provedor deixa você mandar). "*Fora de faixa*" quer dizer acima de um *limiar* (um limite fixo,
que saiu dos testes do degrau 19) ou muito diferente da *linha base* (o que esse mesmo número
vinha dando nos últimos dias). Um *alerta* é o aviso na hora; o *relatório cíclico* é o resumo
que se lê a cada semana ou a cada mês com calma.

## 1. Contexto necessário

O que segue é a lista genérica. Os arquivos concretos que você tem que ter prontos antes de cada
prompt, com seu conteúdo e seu estado mínimo, estão na seção 2, no bloco "Antes de enviar o
prompt" que precede cada um.

- A observabilidade (16): as métricas e os registros dos quais ele se alimenta.
- Os limiares do 19 e os orçamentos do 17.
- Produção implantada (15), com acesso de somente leitura para o monitoramento.
- O canal de alertas e o ciclo do relatório: você os decide com o dono.

## 2. Prompts

**Inicial (montar e demonstrar):**

**Antes de enviar o prompt**, isto tem que existir, e quem faz é você (ou o negócio com você), não
o agente:

- `docs/OBSERVABILITY.md` (16) e `docs/PERFORMANCE.md` (19) fechados: as métricas e os limiares.
- `docs/PERSISTENCE.md` (17) com os orçamentos por caminho.
- O canal de alertas, decidido com o dono: a quem chega, por onde (e-mail, mensageria), e quem o
  lê a que hora. Um alerta que chega a uma caixa que ninguém abre é decoração.
- O ciclo do relatório: semanal ou mensal, e quem o lê com você.
- Acesso de somente leitura do monitoramento à produção (o servidor, o banco, os registros), com
  a credencial fora do chat.
- A porcentagem de desvio sobre a linha base que você considera alarme (por exemplo, 30 % a mais
  que a média dos últimos catorze dias), para o vazio do prompt.
- Estado mínimo aceitável: há limiares escritos, um canal com uma pessoa que o lê, e um ciclo.

> We are going to keep this system watched in production. Using the metrics and logs of step 16, the
> budgets of `docs/PERSISTENCE.md` and the thresholds of `docs/PERFORMANCE.md`, set up: (1)
> collection of resource usage (CPU, memory, disk, database connections, queue sizes, external
> quotas) and of the response time of every function, endpoint, job and query, with the correlation
> id, kept with a history; (2) alerts when any of them is out of range: above the thresholds, or
> more than [X] percent over the baseline of the last [N] days, sent to [channel], with the rule
> that an alert that fires without a human reading it is a defect of the alert and gets fixed or
> removed; (3) a cyclic report, [weekly], generated automatically, with: resource usage against
> capacity and its trend, the slowest functions and queries and how they moved against the previous
> period, every out-of-range event with its cause if known, and what you propose for each; (4) the
> rule that every out-of-range event becomes a corrective pending item with the measured number as
> its acceptance criterion, closed with the full routine. Nothing here may read or store personal
> data. Show me the first report generated on real data from the test environment, and one alert
> fired on purpose by exceeding a threshold. The row counts that revalidate the sizing carry their
> own verifiable window: the first and the last timestamp read from the database or the log, never a
> number typed by hand; a window typed by hand is marked as such in the report and only warns, it
> never opens a pending item on its own. Document the thresholds, the channel, the cycle and how to
> silence an alert with a written reason in `docs/MONITORING.md`.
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
> Vamos manter este sistema vigiado em produção. Com as métricas e os registros do degrau 16, os
> orçamentos de `docs/PERSISTENCE.md` e os limiares de `docs/PERFORMANCE.md`, monte: (1) a coleta
> do uso de recursos (CPU, memória, disco, conexões ao banco, tamanho das filas, cotas externas)
> e do tempo de resposta de cada função, ponto de entrada, tarefa e consulta, com o identificador
> de correlação, guardado com história; (2) alertas quando qualquer um deles sair de faixa: acima
> dos limiares, ou mais de [X] por cento sobre a linha base dos últimos [N] dias, enviados para
> [canal], com a regra de que um alerta que dispara sem que um humano o leia é um defeito do
> alerta e se corrige ou se elimina; (3) um relatório cíclico, [semanal], gerado automaticamente,
> com: uso de recursos contra capacidade e a sua tendência, as funções e consultas mais lentas e
> como se moveram em relação ao período anterior, cada evento fora de faixa com a sua causa se
> for conhecida, e o que você propõe para cada um; (4) a regra de que cada evento fora de faixa
> se converte numa pendência corretiva com o número medido como critério de aceitação, fechada
> com a rotina completa. Nada disto pode ler nem guardar dados pessoais. Mostre-me o primeiro
> relatório gerado com dados reais do ambiente de teste, e um alerta disparado de propósito
> ultrapassando um limiar. As contagens de linhas que revalidam o dimensionamento carregam a sua
> própria janela verificável: a primeira e a última data lidas da base ou do registro, nunca um
> número digitado à mão; uma janela digitada à mão é marcada como tal no relatório e só avisa,
> nunca abre um pendente por si só. Documente os limiares, o canal, o ciclo e como silenciar um
> alerta com uma razão escrita em `docs/MONITORING.md`.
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

**A janela da medição.** O relatório cíclico compara as linhas observadas por ano contra o declarado no degrau 3. Um número correto com uma janela errada abre um pendente falso: na prática Turnera herdada, 30.000 linhas de três anos foram passadas como se fossem de um. Por isso a medição leva a sua janela **verificável**: o primeiro e o último registro lidos da base ou do registro, não um número digitado à mão. Se a ferramenta não consegue ler a base, declara isso como ponto cego; uma janela digitada à mão é marcada como tal no relatório e só avisa, nunca abre um pendente por si só. (Decisão D-039.)

O que estou pedindo: coleta com história (sem história não há linha base, e sem linha base não há
"fora de faixa"); alertas contra duas referências, o limiar absoluto do 19 e o desvio relativo
sobre a própria história; o relatório cíclico com a forma de um relatório do degrau 12 (cada
desvio com causa ou com proposta, nada de "tudo normal"); a conversão de cada desvio em pendência
com número; e as duas demonstrações: o primeiro relatório e um alerta provocado.

**Rotina de cada ciclo (vai no contrato de convivência):**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- O relatório cíclico recém-gerado, e um tempo seu com o dono para lê-lo.
- `docs/MONITORING.md` à mão, para comparar os limiares.
- Estado mínimo aceitável: você leu o relatório antes de colar o prompt; o agente não o lê por
  você.

> With every cyclic report of resources and performance: go through it with me, event by event;
> tell me which out-of-range events become pending items now and which can wait, with your
> reason; write the decision with the date in the report itself; and tell me whether any threshold
> must change and why, with the measurement that justifies it. Never raise a threshold to silence
> an alert without a measured reason written down.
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
> Com cada relatório cíclico de recursos e desempenho: percorra-o comigo, evento por evento;
> diga-me que eventos fora de faixa se convertem em pendências agora e quais podem esperar, com a
> sua razão; escreva a decisão com a data no próprio relatório; e diga-me se algum limiar tem que
> mudar e por quê, com a medição que o justifica. Nunca suba um limiar para calar um alerta sem
> uma razão medida escrita.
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

O que estou pedindo: que o relatório se leia e se decida, com rastro; e a regra do limiar, que é
a que evita que o monitoramento vá ficando silencioso aos poucos.

## 3. Resultado esperado

- Coleta de recursos e tempos de resposta com história, sem dados pessoais.
- Alertas por limiar e por desvio, para um canal que uma pessoa lê.
- O relatório cíclico, gerado sozinho, com cada desvio causado ou proposto.
- `docs/MONITORING.md` com limiares, canal, ciclo e como silenciar com razão.
- A rotina no contrato; os desvios como pendências corretivas.

## 4. Verificação de completude

- Peça que se ultrapasse um limiar de propósito em teste: o alerta chegou até você, pelo canal
  combinado, com o identificador?
- Leia o último relatório: cada evento fora de faixa tem causa ou proposta? Algum ficou sem nada?
- Há uma pendência para cada desvio que você decidiu atender, com o número como critério?
- Algum limiar subiu desde o 19? Com que razão escrita?
- O relatório menciona a cota dos serviços externos (mensageria, integração contínua)?

## 5. Sinais de alerta

- Os alertas disparam todos os dias e ninguém os lê. É preciso baixar a sua quantidade até que
  cada um signifique alguma coisa, não se acostumar.
- O relatório diz "tudo normal" três ciclos seguidos. Ou o sistema não tem usuários, ou o
  relatório não olha o que importa.
- Um limiar subiu "para que pare de avisar". É o degrau 21 morrendo em silêncio.
- O monitoramento guarda dados pessoais "para poder diagnosticar". É um vazamento com horário.
