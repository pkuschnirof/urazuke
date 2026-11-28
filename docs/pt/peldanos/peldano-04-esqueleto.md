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
- `PROJECT.md` (degrau 2) e `docs/SIZING.md` (degrau 3), fechados: o esqueleto se constrói sobre a
  opção escolhida ali, e o agente tem que lê-los.
- Estado mínimo aceitável: você consegue entrar no serviço onde se vai implantar, e o levantamento
  diz qual é o ambiente de teste. Sem isso, o esqueleto fica na sua máquina e o degrau não se
  sobe.

> We are going to build the skeleton of the system, with no functionality at all. Read
> `PROJECT.md`, `docs/SIZING.md` and the environments survey. Evaluate whether you have what is
> needed for the skeleton to run in the test environment (access, URL, deployment method); if
> anything is missing, ask me before starting. Then build: the folder structure; the server and
> the UI starting up; the test structure with one smoke test that passes; continuous
> integration running that test suite on every push; and the deployment to the test
> environment. Declare the gates of the workflow (what must be green to move from one stage to
> the next) in `docs/GATES.md`. When done, take a screenshot of the empty UI running in the
> test environment and show it to me. Do not add any functionality "while you are at it".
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
> Reply in my language.

> [pt]
> Vamos construir o esqueleto do sistema, sem nenhuma funcionalidade. Leia `PROJECT.md`,
> `docs/SIZING.md` e o levantamento de ambientes. Avalie se você tem o necessário para que o
> esqueleto rode no ambiente de teste (acesso, URL, forma de implantar); se faltar algo, peça-me
> antes de começar. Depois construa: a estrutura de pastas; o servidor e a interface arrancando;
> a estrutura de testes com um teste de fumaça que passa; a integração contínua rodando essa
> bateria em cada push; e a implantação no ambiente de teste. Declare as comportas do fluxo (o
> que tem que estar em verde para passar de uma etapa à seguinte) em `docs/GATES.md`. Quando
> terminar, tire uma captura da interface vazia rodando no ambiente de teste e mostre-a para
> mim. Não acrescente nenhuma funcionalidade "já que está aí".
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
> Responda no meu idioma.

O que estou pedindo: que verifique que tem os acessos antes de começar (sem isso o esqueleto fica
na máquina do agente); a lista exata do que é um esqueleto (estrutura, arranque, um teste,
integração contínua, implantação em teste); as comportas escritas; uma captura real do ambiente
de teste, que é a única evidência válida de que foi implantado; e a proibição explícita de
acrescentar funcionalidade, porque o modelo tende ao "já que estou aqui" e isso rompe o escopo
exato.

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

O que estou pedindo: deixar os três comandos onde a próxima sessão os encontre, e provar que a
implantação é repetível (rodá-la duas vezes sem quebrar nada). Essa segunda execução é a prova de
que o procedimento é um procedimento e não uma sorte.

## 3. Resultado esperado

- O repositório com a estrutura, o servidor e a tela arrancando.
- Um teste de fumaça em verde e a bateria rodando em integração contínua (com o link para a
  execução em verde).
- A implantação no ambiente de teste funcionando, com a URL, e rodada duas vezes.
- `docs/GATES.md`: a lista de comportas, cada uma com a condição para passar.
- Uma captura de tela do sistema vazio rodando no ambiente de teste.
- `docs/STATUS.md` atualizado com os três comandos (rodar, testar, implantar).

## 4. Verificação de completude

- Você consegue abrir a URL do ambiente de teste e ver a tela vazia? (Você faz isso, não o
  agente.)
- Há um link para uma execução de integração contínua em verde?
- A implantação foi rodada duas vezes e a segunda não quebrou nada?
- As comportas estão escritas com uma condição verificável cada uma?
- Há alguma funcionalidade que você não pediu? Se há, o agente violou o escopo exato.

## 5. Sinais de alerta

- O esqueleto "funciona em local" mas a implantação "a gente vê depois". Não: a implantação é o
  esqueleto.
- A captura de tela é da máquina do agente, não do ambiente de teste. Peça a URL.
- As comportas dizem coisas como "o código tem boa qualidade". Uma comporta é uma condição
  verificável: "a bateria está em verde", "a implantação em teste funcionou".
