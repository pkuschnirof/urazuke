# Passo 12 — Verificação honesta e relatório proporcional (contrato do degrau)

**Fase:** ciclo.
**Quando:** em cada relatório, de cada pendência, durante todo o projeto. É a forma que tem que
ter tudo o que o agente lhe diz.
**Forma:** rotina; é a forma que cada relatório do agente deve ter.
**Tamanho:** obrigatório em todo projeto, sem exceções. Não custa nada e é o que permite ao dono
não ler código.

## Para que serve

Se você não vai ler código, o relatório do agente tem que ser confiável. Não otimista, não
"completo na aparência": confiável. Isto é o genuinamente novo do método: o autor do código
fabrica também a evidência, e faz isso com a mesma segurança na voz quando está certo e quando
está errado. Por isso a evidência tem que provar a si mesma, e o relatório tem que separar o
verificado do acreditado. A regra, eu a escrevi em junho [Ref. 8](../REFERENCIAS.md#ref-8), e
voltei a precisar dela em outubro, quando um erro de autenticação foi relatado com a legenda
"success" [Ref. 43](../REFERENCIAS.md#ref-43).

Entenda por que o modelo tende a relatar de mais. Não é má-fé: é que foi treinado para ser útil
e completo, e um relatório que diz "isto não consegui verificar" parece menos útil do que um que
diz "pronto". Então **peça explicitamente** as más notícias, os pontos cegos e o que ele não fez.
Se você não pede, ele não dá, não porque esconda mas porque não considera isso parte da resposta.

## 1. Contexto necessário

O que segue é a lista genérica. Os arquivos concretos que você tem que ter prontos antes de cada
prompt, com seu conteúdo e seu estado mínimo, estão na seção 2, no bloco "Antes de enviar o
prompt" que precede cada um.

- O trabalho feito e a pendência que o pedia.
- O contrato de convivência (degrau 1), que já proíbe anunciar o não feito e cuja regra (9) diz
  **como** se verifica uma escrita: relendo do disco e relatando a leitura.

## 2. Prompts

**Rotina (vai no contrato de convivência; aplica-se em cada relatório):**

**Antes de enviar o prompt**, isto tem que existir, e quem faz é você (ou o negócio com você), não
o agente:

- `docs/WORKING_AGREEMENT.md` (degrau 1), onde vai a rotina.
- A lista do que você pediu na sessão, escrita por você (os itens do pedido), para contrastar o
  relatório: o prompt pede que ele cubra cada item um por um, e você tem que saber quantos eram.
- Estado mínimo aceitável: nada mais. Esta rotina se cola uma vez e vale para sempre.

> When you report, separate three blocks: VERIFIED (what you tested, with the command and its
> output), BELIEVED (what you think works but did not test, and why not), and BLIND SPOTS (what
> you cannot see from where you are: another environment, real data, the user's browser). Cover
> every item I asked for, one by one, even when the answer is "I did not do it". No claim
> without its proof next to it. Do not say "done": say what is done and how you know it. If
> something went wrong, say it first.
>
> When you report, also report the Annex H groups: what was measured, what
> only warns and why, and which rule is switched off with its reason, who
> authorised it and its review date. Report the two dashboard figures with
> the fingerprint they were computed with (catalogue version, active and
> switched-off rules, frontend adapter, tool versions) and with the account
> of any movement. No figure closes a block: the green is decided rule by
> rule, and a switched-off rule with no written exception turns the whole
> report red.
>
> When what you report is a finding about how we work and not about what we built, close it with
> the fixed key `findings_by_destination`: each finding assigned to `product` if the defect is in
> the system, `method` if it is in the method being followed, `tool` if it is in the tool that
> runs it, and written into the register of that destination. A defect of the method or of the
> tool filed in the product's register is a defect nobody is ever going to fix.
>
> And when this closing touches manual test cases, declare its reach with three fixed keys:
> `cases_touched`, how many cases this closing touches; `cases_with_an_execution_row`, how many of
> those a person has signed with a date and a name; and `executed_by`, who signed them. When the
> answer is none, say it in so many words: a case that is written and that nobody ran is not half a
> verification, it is zero with the appearance of one (Annex H, CQ-21.2). Read the figures from the
> signed execution tables and from nothing else, never from your own reading of the system.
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
> Quando relatar, separe três blocos: VERIFICADO (o que você testou, com o comando e sua saída),
> ACREDITADO (o que você acha que funciona mas não testou, e por que não), e PONTOS CEGOS (o que
> você não consegue ver de onde está: outro ambiente, dados reais, o navegador do usuário). Cubra
> cada item que eu pedi, um por um, mesmo quando a resposta for "não fiz". Nenhuma afirmação sem
> sua prova ao lado. Não diga "pronto": diga o que está feito e como você sabe. Se algo deu
> errado, diga primeiro.
>
> Quando informar, informe também os grupos do Anexo H: o que foi medido, o
> que apenas avisa e por quê, e qual regra está desligada, com o seu motivo,
> quem a autorizou e a sua data de revisão. Informe as duas cifras do painel
> com a impressão digital com que foram calculadas (versão do catálogo,
> regras ativas e desligadas, adaptador de frontend, versões das
> ferramentas) e com o registro de todo movimento. Nenhuma cifra fecha um
> bloco: o verde decide-se regra por regra, e uma regra desligada sem
> exceção escrita torna todo o relatório vermelho.
>
> Quando o que você relata é um achado sobre como trabalhamos e não sobre o que construímos,
> feche-o com a chave fixa `findings_by_destination`: cada achado atribuído a `product` se o
> defeito é do sistema, `method` se é do método que se está seguindo, `tool` se é da ferramenta
> que o roda, e escrito no registro desse destino. Um defeito do método ou da ferramenta anotado
> no registro do produto é um defeito que ninguém vai corrigir nunca.
>
> E quando este fechamento toca casos de prova manual, declare o seu alcance com três chaves fixas:
> `cases_touched`, quantos casos toca este fechamento; `cases_with_an_execution_row`, quantos
> desses assinou uma pessoa com data e nome; e `executed_by`, quem os assinou. Quando a resposta
> seja nenhum, diga-o com todas as letras: um caso escrito que ninguém correu não é meia
> verificação, é zero com a aparência de uma (Anexo H, CQ-21.2). As cifras saem das tabelas de
> execução assinadas e de nada mais, nunca da sua própria leitura do sistema.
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

O que estou pedindo, cláusula por cláusula: os três blocos, que são a estrutura que torna honesto
um relatório (o verificado com sua prova, o acreditado com a razão de por que não foi testado, o
que ele não consegue ver); a cobertura item por item, para que nada "seja esquecido"; a prova ao
lado de cada afirmação; a proibição do "pronto" seco; e as más notícias primeiro, porque o modelo
tende a deixá-las para o final ou para nunca.

E desde D-080, o destino: um relatório que manda um defeito do método para o registro do produto
pode ser honesto e não servir, porque quem podia corrigi-lo nunca soube. São três registros
distintos, e a rotina os nomeia.

**Diante de um "continua quebrado" seu:**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- A sua verificação, feita no lugar onde você olha (o ambiente de teste, o seu navegador), com o
  que viu anotado: em que URL, que versão o sistema mostra se é que mostra, o que você fez, o que
  esperava, o que aconteceu.
- O número de versão ou o commit que o agente disse que continha a correção, copiado do relatório
  anterior dele.
- Estado mínimo aceitável: você consegue dizer "olho em [URL], vejo a versão [N], faço [isto],
  acontece [isto]". Sem isso, o "continua quebrado" é uma impressão, e o agente vai diagnosticar
  uma impressão.

> Before diagnosing again, compare the version running where I see the problem with the version
> that contains your fix. Tell me both. If they differ, the problem is publication, not code.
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
> Antes de diagnosticar de novo, compare a versão que roda onde eu vejo o problema com a versão
> que contém a sua correção. Diga-me as duas. Se são diferentes, o problema é de publicação, não
> de código.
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

O que estou pedindo: que diante de um "continua quebrado" ele não volte a diagnosticar do zero
mas primeiro compare versões. Metade dos "continua quebrado" são correções que estão no
repositório mas não no lugar onde você olha [Ref. 45](../REFERENCIAS.md#ref-45).

## 3. Resultado esperado

Cada relatório do agente com:

- Os três blocos (verificado / acreditado / pontos cegos), mesmo que algum esteja vazio.
- Uma linha por cada item pedido, com seu estado.
- Para cada "verificado": o comando e a saída, ou o teste e seu resultado, ou o número e seu
  medidor.
- O que deu errado, no começo e não no final.
- E quando o relatório produz achados sobre como trabalhamos e não sobre o que construímos,
  `findings_by_destination`: cada achado com o seu destino —produto, método ou ferramenta— e
  escrito no registro desse destino.
- E quando o fechamento toca casos manuais: `cases_touched`, `cases_with_an_execution_row` e
  `executed_by`, com todas as letras quando a resposta é nenhum.
## 4. Verificação de completude

- Estão os três blocos? Se "acreditado" e "pontos cegos" estão sempre vazios, o agente não está
  sendo honesto: sempre há algo que ele não viu.
- Escolha ao acaso uma afirmação do bloco "verificado": tem sua prova ao lado? Você consegue
  reproduzi-la?
- Cobre cada item do que você pediu, ou há um que "foi esquecido"?
- As más notícias estão no começo?
- Disse "pronto" seco alguma vez? É uma violação do contrato.
- Os achados que não são do sistema ficaram com o seu destino atribuído, e abertos no registro que
  lhes toca? O método e a ferramenta não se corrigem a partir do registro do produto.
- O reporte diz quantos casos manuais toca este fechamento e quantos assinou uma pessoa? Se a cifra
  está só no arquivo dos casos, ninguém a lê: um número que há que ir buscar não freia ninguém.
## 5. Sinais de alerta

- Dez relatórios seguidos sem nenhum ponto cego. Ninguém vê tudo; o bloco está vazio por costume,
  não por verdade.
- O bloco "verificado" tem frases como "deveria funcionar". É "acreditado" disfarçado.
- O relatório é mais longo do que a mudança. Um relatório proporcional diz o que há que dizer; um
  inflado está tapando algo com volume.
- O reporte diz que o bloco está verificado e os casos manuais desse bloco têm a tabela de
  execuções vazia. Escrito não é corrido.
