# Passo 18 — Varredura e solução de vulnerabilidades, na cadeia e com calendário (contrato do degrau)

**Fase:** saída para produção.
**Quando:** na fase de saída para produção, depois do 15 (a varredura roda na integração
contínua) e antes da primeira implantação: nenhum P0 aberto se promove. Depois, em cada push, e
com um calendário próprio (semanal) ainda que não haja pushes, porque as vulnerabilidades novas
aparecem sem que você mude nada. Num legado, a primeira rodada é parte de N3 (a dimensão de
segurança da auditoria) e os achados entram no backlog com a sua marca de velocidade.
**Forma:** um único disparo para montar e rodar; depois, automático, com um relatório que você lê.
**Tamanho:** obrigatório em todo projeto que vá ter usuários: a varredura de dependências e de
segredos não se negocia; a análise estática e a linha base de configuração, proporcionais.

## Para que serve

A auditoria do degrau 13 olha o sistema com olhos frescos de vez em quando; este degrau olha uma
só coisa, a segurança, o tempo todo e por máquina. São complementares: a auditoria encontra o que
exige critério (uma porta de administrador que ninguém deveria ter
[Ref. 40](../REFERENCIAS.md#ref-40)); a varredura encontra o que exige constância (a dependência que
ontem não tinha uma vulnerabilidade conhecida e hoje tem [Ref. 41](../REFERENCIAS.md#ref-41)). A
primeira auditoria de segurança formal me convenceu de que a segurança é uma rotina periódica e
não uma lista que se marca uma vez [Ref. 23](../REFERENCIAS.md#ref-23); este degrau é essa rotina
feita máquina.

E uma regra que quero escrita: **uma atualização de dependência é uma mudança**, e entra pelo
ciclo como qualquer outra. "Subi a versão para fechar a vulnerabilidade" sem regressão nem ponta
a ponta é a forma mais comum de quebrar a produção numa sexta-feira.

**Se você está começando.** Uma *vulnerabilidade* é um defeito que alguém pode usar para entrar,
roubar dados ou fazer com que o sistema faça algo que não deveria. Há quatro tipos que este
degrau busca por máquina. Nas *dependências*: as peças de software de terceiros que o seu sistema
usa (há bases públicas que listam quais têm defeitos conhecidos, identificados com um número
CVE). No *código*: a *análise estática* lê o código sem executá-lo buscando padrões perigosos,
como uma *injeção* (que um usuário escreva num formulário algo que o banco interprete como uma
ordem). No *histórico*: um segredo (uma senha, uma chave) que alguma vez foi guardado no
repositório continua lá mesmo que depois tenha sido apagado. E na *configuração*: portas abertas
que não eram necessárias, senhas padrão, *cabeçalhos de segurança* (instruções que o servidor
manda ao navegador para protegê-lo) que faltam.

**E a licença, que não é uma vulnerabilidade e viaja na mesma passada.** Toda peça de software de
outros que o seu sistema usa vem com uma permissão que diz o que você pode fazer com ela. Algumas
são largas —use, venda, não nos reclame—; outras pedem que você diga que a usou; e a mais exigente
pede que, se você distribuir o seu programa, publique o seu código inteiro. Essa peça não vem com
uma placa vermelha: costuma estar três níveis abaixo na árvore de dependências, outra peça a trouxe,
e ninguém a escolheu. O método a **inventaria e avisa** —diz quais licenças não permissivas você tem
dentro e a que elas o obrigam no dia em que distribuir— e aceitar essa consequência ou substituir a
peça **você decide**. A lista de licenças que você aceita é você que declara, porque o que é
aceitável depende de como você entrega o produto: um sistema que roda no seu servidor e um que o
cliente instala na casa dele não têm a mesma lista.

## 1. Contexto necessário

O que segue é a lista genérica. Os arquivos concretos que você tem que ter prontos antes de cada
prompt, com seu conteúdo e seu estado mínimo, estão na seção 2, no bloco "Antes de enviar o
prompt" que precede cada um.

- A integração contínua (degrau 4 e 15), onde roda a varredura.
- O levantamento de ambientes: que servidor, que contêiner, que portas, para a linha base de
  configuração.
- A auditoria anterior (11, ou N3), para não reportar o que já é conhecido.
- O seu critério sobre o que é P0: o que permite entrar, o que expõe dados pessoais, o que
  permite cobrar ou enviar sem controle.
- A lista de licenças que você aceita, e como distribui o produto, porque o inventário de licenças
  se contrasta contra essa lista e o método não a inventa.

## 2. Prompts

**Inicial (montar, rodar, propor):**

**Antes de enviar o prompt**, isto tem que existir, e quem faz é você (ou o negócio com você), não
o agente:

- A integração contínua rodando em cada push (degrau 4 e 15), com cota suficiente: a varredura
  acrescenta minutos por rodada; descubra quantos lhe restam.
- `docs/ENVIRONMENTS_SURVEY.md` com o servidor, o contêiner se houver, as portas expostas e quem
  administra o domínio, para que o agente saiba que linha base aplicar.
- `docs/AUDIT_[data].md` (degrau 13 ou N3), para que não reporte o conhecido.
- O seu critério de P0 em duas linhas, para o vazio do prompt. Para a maioria dos sistemas: o que
  permite entrar sem credencial, o que expõe dados pessoais, o que permite cobrar, enviar ou
  apagar sem controle.
- Acesso de leitura do agente ao servidor para a linha base de configuração; se você não o der,
  essa parte fica como não varrida, e ele tem que dizê-lo.
- A lista de licenças que você aceita, escrita, mesmo que em três linhas. Se ainda não a decidiu,
  diga: o relatório vai marcá-la como não declarada, que é «ninguém olhou as licenças», e não vai
  inventá-la.
- Estado mínimo aceitável: a integração contínua roda, você sabe a cota, e escreveu o que é P0.

> We are going to scan this system for vulnerabilities and fix what matters before production.
> Set up, in continuous integration, on every push and also on a weekly schedule: (1) a scan of
> every dependency against the known vulnerability databases; (2) static analysis of the code for
> the common classes of defect (injection, insecure deserialization, path traversal, weak
> cryptography, hard-coded secrets, insecure defaults); (3) a secrets scan over the whole
> repository history; (4) a check of the server and container configuration against a baseline
> (exposed ports, default credentials, permissions, security headers, transport encryption). Run
> all of it now and write `docs/SECURITY_[date].md` with every finding: where, the risk, the
> evidence, the priority (P0 must be fixed now by my criteria: [criteria]; P1 before production;
> P2 when possible), and whether a fix exists (an upgrade, a patch, a configuration change). If a
> part cannot be scanned from where you are, say so and mark it as not scanned; do not pass it as
> clean. Then propose the fixes for every P0 and P1, one pending item each. Do not apply any
> upgrade yet: an upgrade is a change and goes through the full routine.
>
> And in the same pass, inventory the LICENCE of everything this project drags in: every
> dependency, the transitive ones included, with its name, its version and its licence,
> contrasted against the list of licences I accept: [accepted licences]. For every licence
> outside that list, say what it obliges the day I distribute the product -- what would have to
> be published, what would have to be credited, what could not be done -- and not its name
> alone; a licence you could not determine is reported as undetermined and never as permissive.
> If I have not declared the list, report it as not declared instead of assuming one. The
> licences do not block: you inventory and warn, I accept the consequence or replace the piece,
> and whichever I choose gets written down beside its entry with the date.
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
> Vamos varrer este sistema em busca de vulnerabilidades e corrigir o que importa antes da
> produção. Monte, na integração contínua, em cada push e também com um calendário semanal: (1)
> uma varredura de cada dependência contra as bases de vulnerabilidades conhecidas; (2) análise
> estática do código para as classes comuns de defeito (injeção, desserialização insegura,
> percurso de caminhos, criptografia fraca, segredos escritos no código, valores padrão
> inseguros); (3) uma varredura de segredos sobre todo o histórico do repositório; (4) uma
> verificação da configuração do servidor e do contêiner contra uma linha base (portas expostas,
> credenciais padrão, permissões, cabeçalhos de segurança, cifragem do transporte). Rode tudo
> agora e escreva `docs/SECURITY_[data].md` com cada achado: onde, o risco, a evidência, a
> prioridade (P0 tem que ser corrigido já segundo o meu critério: [critério]; P1 antes da
> produção; P2 quando der), e se existe uma correção (uma atualização, um patch, uma mudança de
> configuração). Se alguma parte não puder ser varrida de onde você está, diga-o e marque-a como
> não varrida; não a dê por limpa. Depois proponha as correções para cada P0 e P1, uma pendência
> cada uma. Não aplique nenhuma atualização ainda: uma atualização é uma mudança e passa pela
> rotina completa.
>
> E na mesma passada, inventarie a LICENÇA de tudo o que este projeto arrasta: cada dependência,
> também as que outra dependência trouxe, com o seu nome, a sua versão e a sua licença,
> contrastadas contra a lista de licenças que eu aceito: [licenças aceitas]. De cada licença que
> caia fora dessa lista, diga-me a que me obriga no dia em que distribuir o produto —o que
> haveria que publicar, o que haveria que atribuir, o que não se poderia fazer— e não só o seu
> nome; uma licença que você não tenha podido determinar informa-se como indeterminada e nunca
> como permissiva. Se eu não declarei a lista, informe-a como não declarada em vez de supor uma.
> As licenças não bloqueiam: você inventaria e avisa, eu aceito a consequência ou substituo a
> peça, e o que eu escolher fica escrito ao lado da sua entrada com a data.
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

O que estou pedindo: as camadas da varredura (dependências, código, segredos no histórico,
configuração, e a licença de cada dependência), na cadeia **e com calendário**, porque as vulnerabilidades novas não esperam o seu
próximo push; o relatório com a forma do degrau 13, com a cláusula de "não varrido" em vez de
"limpo"; o critério de P0 dado por mim; e a proibição de atualizar sem passar pelo ciclo, que é a
que evita a sexta-feira quebrada.

**De fechamento (corrigir e transformar em comporta):**

**Antes de enviar o prompt**, você tem que ter isto à mão:

- `docs/SECURITY_[data].md` lido por você, com dois achados verificados (peça-lhe a evidência).
- A lista de correções aprovadas para o vazio do prompt; para cada atualização de dependência, a
  consciência de que é uma mudança e vai rodar a regressão e a ponta a ponta.
- Estado mínimo aceitável: nenhum P0 sem veredicto.

> Fix [list], each as its own pending item, with its test proved red where a test applies (an
> injection that no longer passes, a header that is now present, a secret that is now refused),
> and with the regression suite and the end-to-end suite green after every upgrade. Run the scan
> again and show me it is clean of P0 and P1. Make the scan a gate in `docs/GATES.md`: nothing is
> promoted to production with an open P0, and a new P1 opens a pending item automatically. Record
> the policy, the schedule and what is not covered in `docs/SECURITY.md`.
>
> And write the licence inventory in that same `docs/SECURITY.md`, with my decision beside every
> entry outside my list -- accepted with its consequence, or to be replaced -- with who decided
> and when, and with the schedule on which it is refreshed, because the licence of a dependency
> can change between two versions and an upgrade brings the new one in without anybody looking.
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
> Corrija [lista], cada um como pendência própria, com o seu teste provado em vermelho onde um
> teste se aplique (uma injeção que já não passa, um cabeçalho que agora está presente, um
> segredo que agora é recusado), e com a regressão e a bateria de ponta a ponta em verde depois
> de cada atualização. Volte a rodar a varredura e mostre-me que está limpa de P0 e P1. Faça da
> varredura uma comporta em `docs/GATES.md`: nada se promove para produção com um P0 aberto, e um
> P1 novo abre uma pendência automaticamente. Registre a política, o calendário e o que não está
> coberto em `docs/SECURITY.md`.
>
> E escreva o inventário de licenças nesse mesmo `docs/SECURITY.md`, com a minha decisão ao lado
> de cada entrada que cai fora da minha lista —aceita com a sua consequência, ou a substituir—,
> com quem decidiu e quando, e com o calendário com que se repassa, porque a licença de uma
> dependência pode mudar entre duas versões e uma atualização traz a nova sem que ninguém a
> olhe.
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

O que estou pedindo: uma pendência por correção, com o vermelho do degrau 8 onde é possível (uma
vulnerabilidade corrigida sem teste volta com a próxima refatoração); a varredura repetida como
evidência; e a conversão em comporta, que é o que faz este degrau continuar vivo quando ninguém
olha.

## 3. Resultado esperado

- A varredura rodando em cada push e semanalmente, com todas as suas camadas.
- O inventário de licenças, com a obrigação de cada uma que cai fora da sua lista e a sua decisão
  escrita ao lado.
- `docs/SECURITY_[data].md` com os achados e o não varrido; `docs/SECURITY.md` com a política, o
  calendário, a comporta e a cobertura.
- Os P0 e P1 corrigidos, cada um com a sua pendência e o seu teste onde se aplica.
- A comporta em `docs/GATES.md`.

## 4. Verificação de completude

- Peça-lhe o link da última rodada da varredura: está em verde, e de que data é?
- O relatório diz o que NÃO varreu?
- Cada P0 tem a sua pendência fechada com evidência, ou aberta com data?
- Peça-lhe que introduza de propósito uma dependência com vulnerabilidade conhecida num ramo: a
  cadeia fica em vermelho?
- Você sabe quando roda a próxima varredura programada?
- O inventário traz a licença de cada dependência, também as que outra dependência trouxe? E uma
  que não se pôde determinar aparece como indeterminada, em vez de como permissiva?
- Cada licença que cai fora da sua lista aparece com o que o obriga no dia em que distribuir, e
  com a sua decisão ao lado —aceita com a sua consequência, ou a substituir—, com quem e quando?

## 5. Sinais de alerta

- A varredura passou limpa de primeira num sistema com mais de um mês. Quase nunca é verdade:
  falta uma camada, ou varreu-se só o ramo e não o histórico.
- Atualizaram-se dez dependências num commit "para fechar os achados". Esse commit não tem antes
  nem depois; é a sexta-feira quebrada esperando.
- A varredura está lá mas não é comporta: produz relatórios que ninguém lê.
- Há um P0 "aceito" sem pendência, sem data e sem assinatura.
- O relatório diz que todas as licenças são permissivas e não nomeia nenhuma. Quase nunca é
  verdade numa árvore real: ou não se percorreram as transitivas, ou as indeterminadas foram
  contadas como limpas.
- Há uma licença fora da sua lista marcada como «aceita» e você não a aceitou por escrito.
