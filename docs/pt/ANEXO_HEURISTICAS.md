# Anexo H - Heurísticas de qualidade de código e de usabilidade

**Estado: APROVADO E EM PRODUÇÃO.** Não fica nenhuma decisão aberta: a forma (D-043 e D-044), os interruptores (D-045 e D-046), o painel (D-047) e as severidades iniciais com o peso da acessibilidade (D-048, seção 10) estão decididas. O documento está publicado nos oito idiomas do método e os seus dois prompts fazem parte da API de prompts: a partir dali, `build/prompts.mjs` exige o texto ingles idêntico byte a byte nos oito ou a construção falha. Data: 2026-10-22.

Registro das decisões deste anexo: `docs/DECISIONES.md`, D-043 a D-048. O painel de cumprimento (seção 12) foi decidido com duas cifras em D-047. O trabalho de implementação vive em PND-002; a tradução e a indexação, em PND-003.

## 1. O que falta hoje, e por que

O passo 9 já mede o código, e o faz com uma comporta que não deixa passar nada: um único formatador, limites de tamanho (trezentas linhas por arquivo, quarenta por função), complexidade por função, código duplicado, código morto, dependências declaradas e usadas, cobertura com catraca e testes de mutação onde há usuários reais. O número fica escrito em `docs/CODE_QUALITY.md`. Isso está resolvido.

O que não está resolvido é a outra metade do produto. Revisei o corpus dos passos: não há uma única menção a usabilidade, a perfis/pessoas nem a agrupamento funcional. A interface se sustenta hoje em duas coisas: a captura que o dono olha por dez segundos e os casos de teste manuais. As duas são boas e as duas são humanas, caras e esquecidas. Um sistema pode passar na comporta de qualidade com honras e ser inutilizável: tudo verde, e a pessoa não acha onde cobrar.

E há um problema de segunda camada que é técnico mas aparece na interface: quando o mesmo produto é usado por vários perfis (administração, operação, consulta, cliente), as funcionalidades são habilitadas em três lugares diferentes - o banco, o menu e o guarda de rota - que se escrevem em momentos diferentes e se desincronizam sozinhos. O sintoma é sempre o mesmo: alguém vê um botão que não é seu, ou pior, alguém que sim tem a permissão não acha a tela.

As duas heurísticas que seguem atacam essas duas coisas com a mesma forma: um catálogo curto de afirmações verificáveis, alguns instrumentos que as medem sozinhos, e um caminho de exceção declarada para quando o projeto precisa sair da linha.

## 2. O modelo: três capas, uma única forma de regra

A tentação é fazer uma lista de regras e amarrá-la a stack do primeiro projeto. Isso envelhece mal: a regra de React não aplica em Angular, a de Angular não aplica em servidor com templates, e em dois anos metade da lista está morta. A proposta separa três capas.

**Capa 1 - Núcleo agnóstico (não negociável).** Afirmações sobre resultados, não sobre ferramentas. "Há um único formatador e ninguém discute com ele" aplica igual em TypeScript, em PHP ou em Go. O núcleo se enumera com identificadores estáveis e não muda de projeto em projeto.

**Capa 2 - Adaptador por stack (configurável).** Para cada regra do núcleo, cada família de frontend declara *com o que* se mede e *com qual limiar*. Um projeto React com Vite, um Next, um Angular, um servidor com templates, um mobile e um de linha de comando são seis adaptadores diferentes do mesmo núcleo. Tudo o que o usuário pediu como "configurável por frontend" vive aqui.

**Capa 3 - Decisões do projeto (declaradas).** Os limiares concretos e as exceções. Não se inventam: se perguntam ao dono e ficam escritos, igual ao dimensionamento do passo de arquitetura. Se um limiar não está declarado, aplica o do adaptador e fica registrado como tal.

Toda regra se escreve sempre com a mesma ficha de seis campos:

| Campo | O que contém |
|---|---|
| `id` | Identificador estável (`CQ-07`, `UX-12`). Nunca se reutiliza. |
| Enunciado | Uma só frase, no imperativo, sobre um resultado observável. |
| Por que | O dano concreto que evita. Se não há dano, a regra é sobrante. |
| Como se verifica | O instrumento: comporta automática, consulta a matriz, teste ponta a ponta ou caso manual. |
| Severidade | `BLOQUEIA` (a comporta vai a vermelho e o bloco não fecha), `AVISA` (abre um pendente), `REGISTRA` (só fica no documento). |
| Aplica a | Perfis onde manda. Fora deles não corre, e isso não é exceção: é escopo. |

**A exceção se declara, nunca se omite.** Uma regra se apaga com ficha de quatro campos: identificador, motivo em uma linha, quem a autoriza (o dono, não o agente) e data de revisão. Uma regra apagada sem ficha é um fracasso da comporta, não uma decisão. É o mesmo critério que o método já usa para recusar um limite subido "para passar".

**Uma regra pode ter faces, e apaga-se uma só (D-078).** Uma face é um corte do mesmo enunciado com identificador próprio —`CQ-19.1`, `CQ-19.2`—, append-only como o das regras e nunca reciclado. Existem por uma razão mecânica e não de redação: sem identificador não se pode apagar uma só, e uma regra que só se pode apagar inteira empurra a apagar demais. A ficha de apagado é a mesma de cima, com o identificador de uma face no lugar do de uma regra, e uma ficha cujo identificador não resolve nem para uma regra nem para uma face é um apagado pendurado, que é vermelho. Três coisas disto não se negociam. Uma regra com qualquer face apagada **não se informa como cumprida**: o reporte diz "CQ-19: três de quatro faces, uma apagada com o seu motivo" e nunca uma porcentagem sozinha, que é o critério do apagado observável aplicado dentro de uma regra. A conta de faces **deriva-se** do dado e não se escreve, como qualquer cifra que vive ao lado do nome de uma coleção. E o painel da seção 12 conta faces e não regras para uma regra que as tem, ou a porcentagem mente. E `CQ-18`, que era a única regra com faces não endereçáveis —cinco comprovações numa só frase, nenhuma com identificador próprio—, recebeu as suas em 2026-11-30: entraram como entradas novas com a sua `since_version`, sem editar o enunciado da regra e sem mover a sua severidade, que é a forma que D-089 fixou para uma face que chega depois da publicação.

## 3. Os quatro instrumentos

Nenhuma heurística vale nada se a sua verificação é uma opinião. São quatro, e cada regra declara a qual pertence.

1. **Comporta automática.** Corre em cada push e no fechamento do bloco. Devolve verde ou vermelho. É barata, é repetível e não discute. Mede tudo o que pode ser contado.
2. **Consulta a matriz.** A matriz funcionalidade-por-perfil (ver B2) é um artefato declarativo; o menu, o roteamento e as permissões se derivam dela. Verificar a matriz e verificar a interface. É a peça que converte parte da usabilidade em algo que uma máquina pode verificar.
3. **Teste ponta a ponta por perfil.** Para cada perfil declarado, um script que entra como esse perfil e compara o conjunto de funcionalidades alcançáveis contra a linha da matriz: *nem menos nem mais*. É o teste que pega as duas desincronizações típicas (o botão que sobra e a tela que falta).
4. **Caso manual.** O que nenhuma máquina julga: se o agrupamento se entende, se a tarefa se completa sem ajuda, se o texto está no idioma do usuário. Se corre com pessoas e se registra, como o passo 10 já manda.

## 4. Parte A - Qualidade de código

O núcleo estende o passo 9: não o substitui e não o contradiz, da nome, severidade e adaptador a cada coisa que já se mede, e agrega o que hoje falta, que é a interface vista como código.

| id | Família | Enunciado | Verifica | Severidade |
|---|---|---|---|---|
| CQ-01 | Forma | Há um único formatador, corre sem intervenção e não admite discussão. | Comporta | BLOQUEIA |
| CQ-02 | Forma | Há um único linter por repositório e suas regras são as mesmas para todos; uma regra se apaga com motivo escrito, nunca em um arquivo solto. | Comporta | BLOQUEIA |
| CQ-03 | Tamanho | Nenhum arquivo supera o limite declarado (arranca em 300 linhas) e nenhuma função supera o seu (arranca em 40). | Comporta | BLOQUEIA |
| CQ-04 | Complexidade | Nenhuma função supera o limite declarado de caminhos. | Comporta | BLOQUEIA |
| CQ-05 | Duplicação | Não entra duplicação nova: o bloco copiado se extrai ou se justifica. | Comporta | BLOQUEIA |
| CQ-06 | Coisas mortas | Não há código morto: funções, variáveis, importações, ramos e dependências sem uso. | Comporta | BLOQUEIA |
| CQ-07 | Tipos | Se a linguagem permite tipos, o projeto os usa a sério; o tipo "any" é exceção declarada, não habito. | Comporta | AVISA |
| CQ-08 | Testes | A cobertura não baixa: o número de hoje é o piso de amanhã. | Comporta | BLOQUEIA |
| CQ-09 | Testes | Com usuários reais, o escore de mutação se mede por bloco e todo mutante que sobrevive em código novo abre um pendente. | Comporta + registro | BLOQUEIA |
| CQ-10 | Dependências | Toda dependência está declarada, se usa e não traz uma árvore de terceiros desproporcionada ao que aporta. | Comporta | AVISA |
| CQ-11 | Segredos | Não há credenciais, chaves nem cadeias de conexão no repositório, nem no histórico novo. | Comporta | BLOQUEIA |
| CQ-12 | Interface | A interface não decide: nenhuma tela nem componente contém regras de negocio (o que se permite, quanto custa, que estado segue). Vive no domínio e a vista consulta. | Revisão no fechamento + caso manual | BLOQUEIA |
| CQ-13 | Interface | Toda chamada ao servidor passa por um único cliente tipado; nenhuma tela monta a sua requisição a mão. | Comporta (busca) | BLOQUEIA |
| CQ-14 | Interface | Há um único lugar onde vive o estado compartido; duplicar estado entre telas é um fracasso, não um atalho. | Revisão no fechamento | BLOQUEIA |
| CQ-15 | Interface | Todo texto visível sai de um catálogo de traduções; nenhuma cadeia de usuário fica escrita dentro do componente. | Comporta (busca) | BLOQUEIA |
| CQ-16 | Interface | Todo elemento interativo leva identificador estável e papel, para que o teste automático o encontre pelo nome e não pela posição. | Comporta (busca) | BLOQUEIA |
| CQ-17 | Interface | Todas as cores, espaçamentos e tipografias saem de tokens; nenhum valor solto na folha de estilos. | Comporta (busca) | BLOQUEIA |
| CQ-18 | Interface | A acessibilidade básica se verifica sozinha: contraste, rótulos nos campos, foco visível, navegação por teclado nos fluxos principais, imagens com texto alternativo. | Comporta | AVISA |
| CQ-19 | Recibo | Todo instrumento com o qual o projeto decide declara as condições em que o seu número vale: que conjunto esperava percorrer e quanto percorreu, de que depende, e o que informa quando não pôde olhar. Um instrumento cujo silêncio se lê igual à saúde não mede: tranquiliza. | Comporta + caso manual | BLOQUEIA |
| CQ-20 | Privilégio | Uma verificação corre com o privilégio mínimo para verificar e com nenhum mais, e que não pôde fazer dano mede-se, não se promete. | Comporta + caso manual | BLOQUEIA |
| CQ-21 | Alcance | Toda verificação declara até onde chegou a sua corrida, e o que ficou além desse ponto conta-se como não verificado e nunca como são: um duplo que nenhuma corrida atravessa, um artefato que ninguém correu e um passo que nenhuma execução alcançou não dizem que o que está adiante funciona, dizem que ninguém olhou. | Comporta + caso manual | BLOQUEIA |
| CQ-22 | Contraste | Um número que o projeto mede contra um requisito que o projeto declarou contrasta-se, e o resultado do contraste é o veredito: uma medição que existe e que ninguém comparou com o seu limiar não verificou nada. Que a medição exista é o princípio da verificação e não o seu fim. | Comporta + caso manual | BLOQUEIA |
| CQ-23 | Procedência | Um veredito vale por onde correu, quando correu e onde ficou escrito: sobre a árvore que fica, depois da última mudança que afeta o que mede, sobre artefatos deste trabalho, e com a sua saída num lugar que sobrevive à corrida. Um verde que não pode dizer essas quatro coisas não é um verde velho: é o verde de outra coisa. | Comporta + caso manual | BLOQUEIA |
| CQ-24 | Registro | Um registro responde à pergunta para a qual existe, sobre todo o seu percurso: os campos com que se responde a essa pergunta escreve-os o caminho que produz o fato, e o trecho que ficou fora do seu alcance informa-se como fora de alcance e nunca como zero. | Comporta + caso manual | BLOQUEIA |
| CQ-25 | O servido | Toda afirmação sobre o que um sistema publica verifica-se contra O QUE É SERVIDO, pela rede, e não contra o repositório. Uma comprovação que só lê a árvore não a pode estabelecer em nenhuma das duas direções: algo commitado pode nunca chegar ao leitor, e algo que ninguém commitou pode chegar-lhe. | Comporta + caso manual | BLOQUEIA |
| CQ-26 | Geometria | O que foi desenhado verifica-se pela sua geometria resolvida — onde ficou cada caixa e quanto mede — e não pela árvore de elementos: nenhum elemento interativo cortado, nenhum sobreposto a outro, e nenhum texto nem área de toque abaixo do mínimo que o projeto declarou, em cada uma das medidas de tela que declarou. Uma tela com todos os seus elementos presentes e bem etiquetados pode ser inusável por onde terminou cada caixa. | Comporta + caso manual | BLOQUEIA |
| CQ-27 | Licenciamento | A licença de tudo o que o projeto arrasta inventaria-se —cada dependência, também as que outra dependência trouxe, com o seu nome, a sua versão e a sua licença— e o que cai fora da lista que o projeto declarou informa-se com a obrigação que impõe no dia em que o produto se distribuir, e não só com o seu nome. O método inventaria e avisa: aceitar essa consequência, ou substituir a peça, decide-o o dono e fica escrito. | Comporta + caso manual | AVISA |
| CQ-28 | Especificação | Toda afirmação sobre o que o sistema tem de cumprir é uma linha da tabela da especificação, e não só as funcionalidades: a volumetria que suporta, o tempo de resposta pretendido, as condições de desenho gerais, as dos casos particulares, as dos casos de borda e as peças que há que construir. Cada linha declara a sua categoria, a prova que a cobre, como se a viu falhar e que passo completa cada célula; e o documento da especificação escreve-se a partir dessa tabela e não ao lado dela. Uma afirmação que vive na prosa não se pode contar nem contrastar. | Consulta a matriz + comporta | BLOQUEIA |
| CQ-29 | Especificação | Que a tabela tenha TODA afirmação de cumprimento do sistema é julgado por uma pessoa, e o agente deixa-lhe o trabalho feito: antes de o bloco fechar percorre o que o projeto declarou e diz, afirmação por afirmação, qual chegou à tabela e qual ficou na prosa. Uma afirmação que ficou na prosa informa-se como afirmação sem linha, e nunca como afirmação que não existe. | Caso manual | AVISA |
| CQ-30 | Correspondência | O que o agente constrói corresponde ao que declarou o documento que o contratou, e o desvio governa-se em vez de proibir-se: cada afastamento escreve-se onde vive esse documento — o que declarava, o que se construiu no seu lugar, por que, e de que classe é: melhoria encontrada construindo, ou pré-requisito que não se pode cumprir — e a aprovação do dono vai antes de o construir. Um desvio que ninguém escreveu deixa o documento a declarar algo que já não é verdade, e esse documento é o que leem os degraus que vêm depois. | Caso manual | AVISA |
| CQ-31 | Risco aceito | Por cada risco que o dono aceita, o projeto declara o mecanismo que avisa no dia em que o caso ocorre, e uma aceitação sem esse mecanismo não fecha a decisão: o dono escolheu pagar um preço, não escolheu ser o último a saber. O registro de riscos aceitos é um dado —cada risco com o seu mecanismo e com onde se olha—, e não um parágrafo no registro de decisões; e o aviso pode ser tão barato como uma linha num registro que alguém lê. Não pede mitigar o risco: pede instrumentá-lo. | Comporta + caso manual | BLOQUEIA |
| CQ-32 | Cifra medida | Toda cifra que depende do estado do repositório escreve-se com duas coisas ao lado: o comando que a reproduz e **o commit em que foi medida**. A data diz quando foi medida e não sobre que árvore, e a árvore é a única coisa que torna reproduzível a cifra: sem o commit, «não reproduz» significa ao mesmo tempo um erro de medição e a passagem do tempo, que são justamente as duas coisas que há que distinguir para saber se há algo a arranjar. Não substitui a cifra derivada: onde o dado declara a coleção, a conta deriva-se e não se escreve. | Caso manual | BLOQUEIA |

As regras CQ-12 a CQ-18 são as que fazem com que "qualidade de código" signifique algo no front. Sem elas, o projeto pode ter noventa por cento de mutação e uma tela que calcula o total com a sua própria aritmética dentro de um componente: o pior dos dois mundos, porque o cálculo duplicado passa todos os testes de backend.

**As cinco faces de CQ-18, e por que chegaram um mês depois (D-078, registro `PND-082`).** O mecanismo das faces inventou-o D-078 em 2026-11-01, e nesse dia deu-o a `CQ-19` e a `CQ-20`, que nasciam com ele. `CQ-18` ficou de fora de propósito, e a própria decisão deixou-o escrito aqui e no dado: cinco comprovações numa só frase, nenhuma com identificador, então era a única regra com faces não endereçáveis —e dar-lhes identificador é agregar e não renomear, isto é, trabalho à parte e não uma correção—. O que esse mês deixou à vista é o custo: um projeto com uma tela herdada que não se pode percorrer com o teclado tinha de apagar `CQ-18` **inteira**, e ficava sem contraste, sem rótulos e sem texto alternativo de passagem. É exatamente a forma do defeito que o mecanismo existe para evitar —uma regra que só se pode apagar inteira empurra a apagar demais—, e tinha-a dentro justamente a regra da acessibilidade, que é a que tem mais razões legítimas para apagar uma parte e seguir cumprindo o resto. Em 2026-11-30 as cinco receberam o seu identificador, com a forma que D-089 já tinha fixado para `CQ-21.4`: **entradas novas com a sua `since_version`**, que o diferencial de um upgrade conta, e **o enunciado de `CQ-18` sem mudar uma palavra**. A severidade também não se moveu: segue avisando, e segue escalando a bloqueia onde o limiar dos usuários finais de fora da organização esteja declarado. O que mudou é o que se pode apagar com o seu motivo, que agora é uma comprovação e não a acessibilidade.

#### As cinco faces de CQ-18

| id | Face | Enunciado |
|---|---|---|
| CQ-18.1 | O contraste | O contraste entre um texto e o seu fundo mede-se e reporta-se medido, tela por tela, e não se dá por bom a olho. É a comprovação que uma máquina faz melhor do que uma pessoa —uma cor que ao autor parece legível deixa fora quem não vê como ele— e é a que um projeto com uma paleta herdada precisa de poder apagar sozinha, porque uma paleta troca-se num lote próprio e não apagando a acessibilidade inteira. |
| CQ-18.2 | Os rótulos dos campos | Cada campo diz o que se escreve nele com um rótulo que um leitor de tela possa anunciar, e não com um texto de exemplo dentro do campo que desaparece ao escrever. Um campo sem rótulo é um campo que, para quem não vê a tela, não tem nome; e é a face que se repara de um campo por vez, sem tocar o desenho, de modo que apagá-la quase nunca se justifica. |
| CQ-18.3 | O foco visível | Onde está o foco vê-se sempre, em cada elemento que o pode receber, e não se apaga para que o desenho fique mais limpo. Quem se move com o teclado precisa de ver onde está: um foco invisível deixa a pessoa a adivinhar em que elemento vai cair o próximo que escreva, e é o defeito que um desenho caprichado introduz de propósito. |
| CQ-18.4 | A navegação por teclado nos fluxos principais | Os fluxos principais percorrem-se inteiros sem mouse e o foco não fica preso. É a face que mais vezes vai precisar de ser apagada com o seu motivo —uma tela herdada que ainda ninguém pode refazer— e por isso é a que mais justifica o mecanismo: apagá-la não apaga o contraste, nem os rótulos, nem o texto alternativo. É a comprovação em que se engancha UX-25 da Parte B. |
| CQ-18.5 | O texto alternativo das imagens | Toda imagem que informa algo leva o seu texto alternativo, que é o único que recebe quem não vê a imagem. É a comprovação em que se engancha UX-26 da Parte B, e aqui tem identificador próprio pela razão de sempre: um projeto que arrasta imagens velhas sem texto não pode tapá-las apagando a regra inteira, que apaga também as quatro comprovações que cumpre. |

**As duas regras do recibo, e de onde saíram (D-078).** CQ-19 e CQ-20 entraram em 2026-11-01 e não saíram de uma ideia: saíram de onze falhas medidas num experimento que estava medindo outra coisa. Todas tinham a mesma forma —um instrumento que não pôde olhar e informou isso igual à saúde, ou que olhou menos do que acreditava ter olhado— e apareceram por onze caminhos distintos, o que torna muito improvável que seja o defeito de um programa. O que as torna duas regras e não onze é que se lhes pode fazer a mesma pergunta: *qual é o denominador deste número, e o que informa este instrumento quando não pôde olhar?* CQ-19 é sobre o que um instrumento **informa**; CQ-20 é sobre o **privilégio** com o qual corre, que é parte da verificação e não um detalhe de operação. Cada uma entra com as suas faces, que é a forma que a seção 2 descreve.

#### As quatro faces de CQ-19

| id | Face | Enunciado |
|---|---|---|
| CQ-19.1 | O denominador | Toda medição que percorre um conjunto declara quantos elementos esperava percorrer ao lado de quantos percorreu, e falha fechado quando percorreu menos. Não basta distinguir o zero que é "não há" do zero que é "não pude olhar": há que distinguir o "menos porque não olhei tudo", que é o que se lê igual à saúde. |
| CQ-19.2 | A independência | Nenhum instrumento depende do recurso que mede. Quando não se pode evitar, o seu reporte declara de que depende, e a queda dessa dependência informa-se como "não pude olhar" e nunca como saúde. |
| CQ-19.3 | O universo, nas duas direções | Todo filtro, busca ou seleção declara o universo sobre o qual correu: "não encontrei nada" e "não corri" são dois resultados distintos e não se escrevem igual, e um filtro que devolveu demais também não se aplicou. Uma cifra que decide mede-se duas vezes, de duas formas distintas, antes de ser usada. |
| CQ-19.4 | O irmão frouxo | Quando um controle tem contraparte na cadeia, ou são o mesmo instrumento com a mesma configuração, ou a diferença está declarada: o que mede cada um, qual manda, e o que pode passar um e falhar o outro. Um controle local mais permissivo do que o que decide é um verde que mente. |

**Em que difere do recibo do passo 8.** São o mesmo conceito sobre objetos distintos, e por isso levam o mesmo nome: o recibo do passo 8 é um artefato que um plano produz —o vermelho com o seu comando exato, a sua versão, os seus números e o seu código de saída, colado tal como saiu—, e o recibo do instrumento é a condição que um número traz ao lado para poder ser lido. Um exige-se uma vez por candado; o outro, cada vez que uma cifra decide algo. Dito ao contrário, que é como se checa sem pensar: se o que você tem na frente é um teste, peça o recibo do passo 8; se é um número, peça o de CQ-19.

#### As duas faces de CQ-20

| id | Face | Enunciado |
|---|---|---|
| CQ-20.1 | O efeito não declarado | Um comando que se apresenta como de somente leitura corre sem permissão de escrever, e o privilégio com o qual correu declara-se ao lado do seu resultado. Um instrumento que escreve enquanto diz que não deixa o dono decidindo sobre um estado que o próprio instrumento mudou. |
| CQ-20.2 | A sonda que só é inofensiva quando falha | Uma sonda que exerce uma operação destrutiva para comprovar que está impedida corre onde a sua sentença não pode aterrissar, e o seu reporte prova que o estado ficou idêntico contando-o antes e depois. Uma sonda cujo dano depende de que o impedimento funcione não verifica o impedimento: aposta nele. |

O par de CQ-20 com a rotina do vermelho do passo 8 lê-se sozinho: o vermelho primeiro exige que um teste **possa** detectar; CQ-20 exige que ao detectar **não rompa**.

**A regra do alcance, e por que é uma e não três (D-087).** CQ-21 entrou em 2026-11-03 e também não saiu de uma ideia: saiu de três defeitos medidos no mesmo experimento, no segundo lote, e os três tinham uma forma que se diz numa linha —**um artefato correto que não chega ao único lugar onde produz efeito**—. O caso de prova escrito que ninguém executou. O caso corrigido que ninguém voltou a correr. E a porta duplicada que nenhuma prova atravessou, que é a que vale metade do preço: um braço do experimento construiu a sua vista sobre uma porta com o seu duplo, que é o que o método empurra a fazer para que a vista seja verificável, e essa porta escutava um só tipo de evento enquanto quatro dos cinco controles emitiam outro. **Quatro controles mortos num navegador, com oitenta e um arquivos de prova em verde por cima**, e entre eles um que afirmava exatamente o que estava roto, verde porque percorria os ouvintes do nó falso e os chamava à mão. Nos oitenta e um arquivos não havia um só aperto de botão. O que os torna uma regra e não três é que se lhes pode fazer a mesma pergunta: *até onde chegou esta corrida, e que parte do artefato ficou sem atravessar?*

E há que dizer de onde vem a redação, porque não é minha. A minha pedia *"ao menos uma prova que o atravesse de verdade, contra a implementação real"*, e o braço aceitou-a e mostrou com o seu próprio código que **não alcança**: uma das suas provas já corria a implementação real, contra um documento de mentira que invocava o ouvinte sem olhar o evento. Atravessava o adaptador de verdade e seguia sem ver o defeito. A que ficou é a dele, e é a de `CQ-21.1`: o outro lado tem de ser **o outro lado de verdade**. O seu custo também o mediu ele, que é a objeção que esta face vai receber: **uma corrida, quinze segundos e seis décimos, zero pacotes novos**.

#### As quatro faces de CQ-21

| id | Face | Enunciado |
|---|---|---|
| CQ-21.1 | O outro lado de verdade | Toda porta com duplo de prova tem ao menos uma corrida que a atravessa até o outro lado de verdade, e o outro lado é aquilo que a porta está duplicando: se ali há um navegador, um sistema operativo, uma base ou a rede, não há forma de cumpri-la sem isso, e nenhuma quantidade de duplos fiéis a substitui. |
| CQ-21.2 | Escrito não é corrido | Um artefato de verificação que ninguém correu conta zero e não meia verificação, e a sua cifra viaja ao reporte onde se decide e não só ao arquivo onde o artefato vive: um número que há que ir buscar não freia ninguém. |
| CQ-21.3 | O caso volta inteiro | Uma execução informa até que passo chegou, e os passos que não alcançou não passaram nem falharam: quando se arruma o que falhou, o caso volta a correr inteiro e deixa uma fila de execução nova posterior ao arranjo, e uma correção não se fecha com a verificação do passo que falhou. |
| CQ-21.4 | O vermelho chegou à afirmação | Um vermelho prova o que diz provar só se a corrida chegou até a afirmação: um vermelho que é uma exceção —o código mutado não compila, o arquivo não se parseia, o ambiente não arrancou— não falseou nada, porque a afirmação nem passou nem falhou, e declarar caçada uma mutação por esse vermelho é dar veredito sobre um passo que a corrida nunca alcançou. |

**Em que se diferencia de `CQ-19.1`, que é a pergunta que vai fazer o primeiro leitor.** São dois eixos e não o mesmo dito duas vezes. `CQ-19.1` olha a **largura**: dos elementos que um instrumento esperava percorrer, quantos percorreu. `CQ-21` olha o **fundo**: até que camada, ou até que passo, chegou **uma** corrida. E distinguem-se porque o caso da porta os separa sozinho: os oitenta e um arquivos correram os oitenta e um, de modo que o denominador estava perfeito e o fundo era zero. Um número pode ter o seu denominador completo e nunca ter tocado a camada onde o defeito vive. Dito ao contrário, que é como se checa sem pensar: se a dúvida é *quantos de quantos*, é `CQ-19.1`; se a dúvida é *até onde*, é `CQ-21`.

**E o que esta regra não promete, dito aqui e não quando falhar.** Nenhuma comporta pode verificar que a corrida que um projeto declara atravessa a porta **de verdade**: o que uma máquina olha é a declaração —que a porta esteja no inventário do passo 11, com o seu adaptador, o seu duplo e a corrida que a atravessa nomeando o que há do outro lado— e o que decide se isso é certo é uma pessoa lendo o comando. Essa é toda a comporta que há, e é mais do que havia: até 2026-11-03 um projeto com uma porta duplicada e nenhuma corrida que a atravessasse saía **exatamente igual** a um que a tinha, e medi-o com o avaliador real sobre duas árvores que só diferiam nisso. O mesmo vale para `CQ-21.3`: que a fila nova cubra *todos* os passos di-lo quem executou, não um programa. A cifra é mecânica; a verdade da cifra é do dono.

**E a quarta face chegou depois, em 2026-11-07, com D-089.** `CQ-21.4` não estava no dia em que a regra entrou e trouxe-a um defeito que encontrou uma comporta e não uma pessoa: o verificador de âncoras de mutação de um braço do experimento achou uma mutação **declarada caçada porque o teste ficara vermelho**, e o teste ficara vermelho por um erro de tipo e não por uma afirmação falhada —o código mutado explodia antes de chegar à afirmação—. O vermelho era real e não provava o que dizia provar. No mesmo dia, em outro sistema, uma guarda plantava um mutante com os finais de linha do outro sistema operacional, o corredor não parseava o arquivo, e o recibo **culpava o mutante**. Entra como face desta regra e não como regra própria porque a pergunta que a detecta é a de `CQ-21` palavra por palavra: a corrida não chegou até a afirmação, então a afirmação é um passo que a corrida não alcançou, e o enunciado da regra já diz que um passo que nenhuma execução alcançou não passou nem falhou. A pergunta mecânica, que se faz sem ferramentas: **o vermelho é uma afirmação falhada, ou é uma exceção?** É, além disso, o par exato da rotina do vermelho do degrau 8: o vermelho primeiro exige que um teste **possa** detectar, `CQ-20` que ao detectar **não quebre**, e `CQ-21.4` que o vermelho que se exibe como prova **tenha chegado até onde prova algo**.

**As três regras do terceiro lote, e por que são três e não dez (D-089).** CQ-22, CQ-23 e CQ-24 entraram em 2026-11-07 e vêm de dez achados: nove que o braço C1 do experimento A/B deixou ao fechar os vinte e quatro degraus —vinte e dois de vinte e quatro sem override, que é a cifra correta— e um que não saiu do braço mas de uma análise de plataformas de ferramentas. O proprietário trouxe-os com uma linha que é a que torna quase todos uma só família: **não aceites «a medição existe» como critério**. E a família parte-se em três ao perguntar a cada achado o que é que ninguém olha. *Contra o que se contrasta este número, e quem decidiu?* é `CQ-22`. *Este veredito é deste trabalho, e continua a existir?* é `CQ-23`. *Este registro pode responder à pergunta para a qual existe, sobre todo o seu percurso?* é `CQ-24`. As três perguntas podem fazer-se à mão e as três têm resposta falseável; por isso são regras e não advertências.

**CQ-22, o contraste, e o caso que a mediu.** O degrau 19 do braço —provas de desempenho em volume e ponto de ruptura— **fechou em verde com o seu requisito não funcional incumprido**: p95 de 557 a 911 milissegundos contra um teto declarado de 300, a duzentos simultâneos, com o poço de conexões de um módulo saturado desde vinte pessoas. E a comporta que o deixou passar **tem razão no que mede**: verifica que o recibo exista, que cubra os quatro fluxos e que traga os seus limiares ou a impossibilidade escrita. Palavras do braço, que é quem o encontrou: *"nenhuma comporta da escada pergunta se o número passa"*. É isso que esta regra fecha, e a consequência há que dizê-la inteira porque é grande: até 2026-11-07 uma escada de vinte e quatro degraus podia fechar-se **completa**, com todos os seus requisitos não funcionais incumpridos, e cada comporta tendo razão uma por uma.

A regra entra com **quatro faces e não com uma**, e cada uma vem de uma metade distinta do mesmo buraco. `CQ-22.2` é a metade estrutural e é a que o proprietário pediu explícita: o requisito do caso dizia *"p95 < 300 ms"* e **não dizia a que concorrência**, então o mesmo sistema passa a vinte pessoas e falha a duzentas, e um limiar sem a sua condição não se pode contrastar contra nada. `CQ-22.3` é a do pior caso, um degrau mais acima: o manual de infraestrutura e recuperação do braço, quatrocentas e nove linhas escritas *"para as três da manhã"*, declara na sua seção 6, textual, **«Não há cópias de segurança. Nenhuma. De nada.»**, com o comando de verificação transcrito —e o degrau 20 fechou em verde, porque a comporta verifica que o manual exista e declare o que não sabe, não que a cópia exista—. Essa diferença é a que esta face marca e não se negocia: para o p95 a impossibilidade escrita é uma saída legítima, porque há sistemas onde a carga não se pode medir; *"não há cópias de segurança"*, escrito com toda a honestidade do mundo, **não pode fechar um degrau**. Um p95 que não passa é um sistema lento e descobre-se com usuários irritados; uma cópia que não existe é um sistema de onde não se pode voltar, e descobre-se no dia em que faz falta, que é o pior momento. E `CQ-22.4` é a face que o décimo achado pediu com o seu próprio cuidado escrito: se a exigência acabar por ser *"que exista um inventário"*, nasce com o defeito que todo este lote vem consertar.

**CQ-23, a procedência, e a medição que a ordena.** Três dos dez achados são o mesmo veredito olhado de três lados. O primeiro: uma comporta que **não é cega e que não corre**. Um commit entrou com uma regra em vermelho porque a cadeia se havia corrido **antes** de escrever o documento que a quebrava, e a árvore estava vinte e sete commits adiantada, então o gancho que olha a árvore que de verdade fica não correu nenhuma das duas vezes. O verde era **certo e era velho**. O segundo: duas corridas da mesma cadeia no mesmo projeto com resultados opostos, e a diferença era uma só coisa —uma ficou num registro em disco, cento e dez linhas com trinta e sete comportas e quatro em vermelho, e a outra viajava dentro da resposta e perdeu-se inteira—. O terceiro: um degrau **em verde e sem fazer**, cujos dois chequeos resolviam os mesmos dois arquivos do degrau anterior, com a pendência do degrau em zero entradas de trabalho; nenhuma comporta o detectou e parou-o o braço, negando-se a aceitar o seu próprio verde.

Dos três, a redação de `CQ-23.3` é do braço e há que creditá-lo: *"a pergunta que o detecta é uma só e pode fazer-se à mão: que arquivo desta lista não existia antes de começar? Se a resposta é nenhum, o verde é de outro."* A minha teria falado de «artefatos próprios do degrau» e não teria dado ao leitor uma pergunta que pode fazer sem ferramentas. É a segunda vez que acontece —`CQ-21.1` também é sua— e convém que fique escrito.

**CQ-24, o registro, e os dois defeitos independentes que o tornaram família.** O título do experimento era *"vinte e quatro degraus fechados, zero fechos forçados"*, informado três vezes no mesmo dia e escrito em três documentos. O braço foi verificá-lo antes de copiá-lo, e sobre os cento e noventa e cinco elementos do seu registro mediu isto: **zero** com o campo de forçado escrito, **vinte e oito** que nomeiam a palavra na sua prosa, **dez** fechos que a prosa declara forçados pelo proprietário sob nove autorizações, e desses **dois** que são tarefas da escada —os dois com o motivo de fecho em «entregue» e nenhum campo de forçado—. O campo existe para um momento exato, o degrau 23, e o seu próprio esquema diz que é obrigatório *"para que a retrospectiva possa contar os fechos forçados por motivo"*; no único projeto que chegou até lá **nunca se escreveu**, e a conta houve que fazê-la lendo prosa, que é justamente o que o mecanismo vinha evitar. Há um corolário que vale só: a lista de nove autorizações da retrospectiva **omitia uma**, porque se armou com uma busca da palavra «override» e a prosa desse elemento não a usa —um recontagem por palavra sobre prosa livre é um instrumento que não pode garantir a sua própria população, que é `CQ-19.3`—.

O que o converteu em regra e não num arranjo foi a **segunda ocorrência, independente**, medida no mesmo dia do lote e em outro sistema escrito por outro autor: o programa de arranque de um painel escrevia no seu registro, que é de só adicionar, um campo de motivo **constante** —*"arranque da série 2: o painel velho tinha 1.23.5 em memória"*—, certo do primeiro arranque e falso dos três seguintes, que ficaram arquivados para sempre com um motivo que não era o seu. O campo existia, enchia-se em cada linha, e mentia. Duas ocorrências independentes do mesmo padrão são uma família e não um descuido, então `CQ-24.1` está redigida para a família —*um campo obrigatório cujo valor não se deriva do fato que diz registrar*— e não para o campo que a trouxe.

`CQ-24.2` é o outro achado e é mais barato de consertar do que parece. Mediu-o o braço ao escrever a sua retrospectiva: os **doze** primeiros anti-padrões do seu registro entraram **num só commit no degrau 11** e descrevem os degraus 00 a 11, dos quais os degraus 00 a 04 informam **zero incidentes**. As suas palavras: *"a tua pergunta —em que passo cai cada incidente— não se pode responder bem para o primeiro quinto do percurso, que é onde se tomam as decisões mais caras de desfazer."* O proprietário ofereceu duas saídas —que os registros nasçam no degrau 01, ou que as linhas retroativas se marquem como tais— e a face toma **as duas numa**, nessa ordem, porque a primeira evita o problema na raiz e a segunda é a que se pode cumprir num legado onde o registro já nasceu tarde. E fica dito que a primeira sozinha não basta: um registro que existe desde o degrau 01 e que ninguém escreve informa zero igual.

**E o que estas três regras não prometem, dito aqui e não quando falharem.** Nenhuma comporta pode verificar que o número que um projeto declara seja o que mediu, nem que a condição que um limiar declara seja a que governa o requisito, nem que uma linha retroativa esteja marcada com honestidade. O que uma máquina olha é a **declaração** —o veredito ao lado da cifra, a condição ao lado do limiar, o denominador de um inventário e a decisão de cada entrada, a data de um veredito contra a do último câmbio, o degrau em que um registro nasceu— e a verdade da declaração decide-a uma pessoa lendo. É a mesma fronteira que `CQ-21` escreveu na sua seção e vale repeti-la: a cifra é mecânica, a verdade da cifra é do proprietário. O que muda a respeito de não ter a regra é que antes o silêncio e a saúde escreviam-se igual.

**CQ-25, o servido, e as duas roturas do site do próprio método (D-095).** CQ-25 entrou em 2026-11-08 e é a primeira regra que não sai do sistema de um cliente nem de um braço do experimento: sai de duas roturas medidas no site onde este método se publica, uma por cada direção do contraste, e a frase que as junta é do dono: **servido não é publicado**. A primeira [Ref. 47](REFERENCIAS.md#ref-47) é algo **commitado que não chega**: o ficheiro de configuração que torna legível a interface de dados do portal estava commitado e desdobrado em verde em 2026-10-24, o transporte da publicação excluía-o, e nunca chegou ao servidor; encontrou-o uma pessoa a perguntar-se por que é que o publicado não se lia. A segunda [Ref. 48](REFERENCIAS.md#ref-48) é a contrária, e é a que nenhuma guarda do método podia ver: em 2026-11-08 mediu-se que o alojamento **injeta** um script alheio nas oitenta e quatro páginas publicadas, quatrocentos e cinquenta e quatro bytes acrescentados depois do fecho do corpo, que nenhum commit escreveu. A guarda que o método já tinha para o código de terceiros disse «0 achados» nessa mesma manhã, e **era verdade**: lê a árvore. O que as torna uma regra e não dois arranjos é que se lhes faz a mesma pergunta, e faz-se à mão: *isto que estou a afirmar do publicado, perguntei-o ao repositório ou ao servidor?* E convém dizer o resultado da semana inteira, porque não é o de um pendente: o método publicou a exigência do inventário do código de terceiros numa segunda-feira e o seu próprio site incumpriu-a **duas vezes** antes de sexta — uma por um terceiro que escolhemos e outra por um que não escolhemos —, e as duas encontrou-as o método a aplicar-se a si mesmo. Uma norma que não se rompe sozinha na primeira semana é uma norma que ninguém testou.

A regra entra com **quatro faces**, porque cada uma se apaga sozinha, e duas delas levam uma exigência que a primeira redação não tinha e que o dono acrescentou com o seu motivo escrito. A `CQ-25.1` faltava-lhe **a quem e de onde** se perguntou: «o servido» não é uma coisa só, porque um servidor pode responder diferente por cliente, por região e por momento, portanto uma sonda que pergunta de um só lugar com um só cliente verifica **uma resposta** e não «o servido»; sem essa declaração, a regra nasceria com o defeito que `CQ-22.2` descreve — um valor sem a sua condição — na mesma semana em que `CQ-22.2` se publicou. E a `CQ-25.2` faltava-lhe **que o calendário tenha corrido**: um calendário que falha em silêncio deixa a regra sem efeito e ninguém se dá conta, porque o painel continua verde em razão de não ter corrido nada — um veredicto que não prova que algo tenha corrido —, portanto a última corrida leva a sua data e uma corrida ausente ou velha é **vermelha** e não silenciosa.

E `CQ-25.4` fica **marcada como aplicação e não como invenção**: «não ter podido olhar é vermelho e nunca verde» é a família do zero e já está no catálogo, em `CQ-19.1`. Deixa-se escrita aqui porque o modo de falha é concreto e a tentação é real — «o endereço não respondeu» lê-se como «não se acrescentou nada» —, mas com a referência cruzada à vista: sem ela o catálogo teria duas regras a dizer a mesma coisa, e no dia em que uma se editasse divergiriam, que é a família que D-044, D-077 e D-090 perseguem, esta vez dentro do catálogo. Pela mesma razão **não há uma face do universo**: que se verifiquem todas as páginas publicadas e não uma é `CQ-19.3` — o universo nas duas direções — e ancora-se por referência em vez de se repetir. E desde CQ-28 essa mesma tabela leva, além das funcionalidades, as demais afirmações de cumprimento do sistema, cada uma com a sua categoria: as cinco colunas de cima são as de uma linha funcional, e as células novas — a categoria, o vermelho com que se viu falhar a prova e que passo completa cada uma — estão na Parte A, com a sua regra. O ficheiro é o mesmo e conserva o nome com que nasceu, porque uma rota declarada é protocolo e renomeá-la romperia todo o que já a lê: o que cresceu é a tabela, não o seu endereço. E o menu continua a derivar-se das suas linhas funcionais.

E o que esta regra **não** promete, dito aqui e não quando falhar: nenhuma comporta pode verificar que a sonda tenha perguntado de onde diz ter perguntado, nem que o calendário que um projeto declara seja o que de verdade corre. O que uma máquina olha é a **declaração** — a que endereço se perguntou, com que cliente, a data da última corrida, e o contraste dos bytes contra a árvore — e a verdade da declaração decide-a uma pessoa a ler. É a mesma fronteira que `CQ-21` e o terceiro lote escreveram nas suas secções, e vale repeti-la uma vez mais: a cifra é mecânica, a verdade da cifra é do dono.

**CQ-26, a geometria, e o buraco que o método tinha escrito desde o princípio (D-097).** CQ-26 entrou em 2026-11-28 e sai de contrastar o método contra um conjunto de regras de fora que o dono trouxe, igual a UX-29; uma dessas regras exige que em cada estado a tela se capture e se **olhe**. O método já exigia a captura — `UX-27`, e o dono olha-a antes de fechar — e **não exigia nada sobre o que a captura mostra**. Medido no mesmo dia sobre o corpus publicado: dos onze termos da geometria procurados neste anexo — cortado, sobreposto, transborda, área de toque, tamanho mínimo, medida de tela e os demais — **zero aparições de cada um**, e dos seus oito equivalentes no nível de dados, zero também. `CQ-18` cobre a acessibilidade básica e o contraste de cor, e fá-lo **sobre a árvore de elementos**: há um botão, tem etiqueta, alcança-se com o teclado. Onde caiu cada caixa e quanto mede ninguém olhava, de modo que um botão cortado pela borda, um modal que tapa o campo que há que encher, dois elementos que se pisam e um texto de quatro pixels passavam a escada **completa** em verde.

**Por que é comporta e não juízo, que é o que a torna possível.** O dessa lista que **não precisa de opinião** sai todo da geometria já resolvida — o corte contra a borda, a sobreposição entre elementos, o tamanho abaixo de um mínimo declarado — e é determinista: mede-se, não se discute. A parte que sim é juízo — se a distribuição acompanha, se a hierarquia deixa ver o que importa — é `UX-30`, e vai à parte justamente para que esta possa **bloquear**. O limiar do tamanho mínimo e a lista de medidas de tela **declara-os o dono do projeto e o método não os inventa**: têm os seus três identificadores de limiar — `minimum_text_size`, `minimum_tap_target` e `screen_sizes` — pela razão que D-076 já registou, que uma regra que diz «declara-se como qualquer limiar» e não tem id de limiar deixa a ausência de uma chave a significar duas coisas ao mesmo tempo; e sem declarar informam-se como limiar não declarado, que não é o mesmo que cumprido.

**E não nomeia nenhuma ferramenta, o que aqui custava mais do que noutras regras.** O conjunto de fora propõe, por nome próprio, um navegador de testes que olha as telas com visão, e teria sido a primeira regra do método a nomear um produto (D-055). O enunciado diz **o quê** se verifica — a geometria resolvida, onde ficou cada caixa e quanto mede — e não com quê; com que se mede é do adaptador e é ilustrativo, igual às nove chaves de `measured_by`.

**E o que esta regra não promete, dito aqui e não quando falhar.** Que a tela seja boa. Mede que nada esteja cortado, que nada se pise e que nada fique abaixo do mínimo declarado, nas medidas declaradas; uma tela pode cumprir as suas quatro faces e ser confusa, feia ou inútil. Isso é `UX-30`, que avisa em vez de bloquear, e a diferença entre as duas é a fronteira que este anexo escreve em todas as suas secções: a cifra é mecânica, e o que a cifra não alcança julga-o o dono.

**CQ-27, a licença do que o projeto arrasta, e a distância que o método tinha consigo mesmo (D-101).** CQ-27 entrou em 2026-11-29 e sai do mesmo contraste que UX-29, CQ-26 e UX-30: o conjunto de regras de fora que o dono trouxe em 2026-11-28 pedia numa linha que só se use software de licença permissiva. Medido nesse dia sobre os contratos castelhanos: a raiz «licenc», **zero aparições em todos eles**. O passo 18 varre a cadeia de suprimentos e percorre as dependências, o código, os segredos do histórico e a configuração; a licença do que o projeto arrasta não é nenhuma dessas. Um projeto pode subir a escada inteira em verde e levar dentro uma dependência cuja licença o obriga a publicar o seu código completo no dia em que distribuir o produto, e descobri-lo quando o produto já está vendido —porque um cliente corporativo pediu o inventário, ou uma auditoria de compra— deixa duas saídas e as duas são caras. E a distância que tornava isto indefensável é contra o próprio método: este repositório reparte as suas duas licenças por escrito, cada recurso publicado declara a sua, e um teste vigia-o em cada corrida. Praticávamo-lo sobre nós e não o pedíamos ao leitor, que é a forma de D-063 e D-064 lida ao contrário.

**CQ-28 e CQ-29, a tabela da especificação e o que uma pessoa tem de julgar sobre ela (D-102).** As duas entraram em 2026-11-29 e o dono pediu-as com uma frase que vale copiar: cada afirmação relativa ao cumprimento do sistema É UMA definição da especificação. A matriz da família B2 amarrava funcionalidades a provas, e isso deixava fora tudo o mais que um sistema tem de cumprir: a volumetria, o tempo de resposta pretendido, as condições de desenho do caso geral, as dos casos particulares, as dos casos de borda e as peças que há que construir. Medido nesse dia sobre o corpus castelhano: o tempo de resposta aparece nos passos 19 e 21, que o **medem** e o **monitorizam**, e em nenhum lugar que o declare de antemão como obrigação contrastável; e a palavra casuística, **zero aparições** em todo o corpus. São duas regras e não uma pelo mesmo argumento de D-097: a forma da linha — que tenha a sua categoria, a sua prova, o seu vermelho e o seu passo por célula — é olhada por uma máquina e por isso bloqueia; que a enumeração de afirmações esteja **completa** não o pode olhar nenhuma comprovação, portanto avisa, julga-a o dono e fica fora da percentagem. Com uma só regra, ou bloqueava o que ninguém pode verificar, ou avisava sobre o que sim se pode medir. E há uma consequência que o dono nomeou antes de mim: as células **não as enche um só passo** — a afirmação e a sua categoria ao planificar, o vermelho no 8, o mutante no 9, o número medido no 19 —, portanto a tabela tem de poder estar incompleta sem estar errada, e por isso cada célula declara de quem é.

**CQ-30, o desvio que se escreve onde vive o documento e se aprova antes de existir (D-105).** CQ-30 entrou em 2026-11-30 e não saiu de um conjunto de regras de fora: saiu de uma resposta do dono em 2026-11-29, quando lhe perguntei por que o esqueleto tem de corresponder-se com a arquitetura. Respondeu algo maior do que a pergunta: «porque o esqueleto monta-o o modelo, a cadeia de CI/CD monta-a o modelo, então é esperável que adira às definições e que qualquer melhoria vista ao voo ou incumprimento de um pré-requisito impossível o justifique e peça aprovação». Isso não fala de um degrau: fala de **quem constrói**, e o agente constrói em quase todos. D-100 baixou a obrigação a um — o 4, contra a forma que o 3 declara — e medido nesse mesmo dia sobre o Anexo H dos oito idiomas, buscando as palavras desta obrigação como exigência sobre o que o agente constrói: **nenhuma regra a enunciava**. O mais próximo era a inferência declarada de `UX-29.4`, que obriga a dizer o que se está a inferir quando o desenho não o diz e não cobre o caso em que o documento sim o diz e o agente constrói outra coisa; e `CQ-11`, a simetria produtor-consumidor, olha duas peças de código entre si e não uma peça contra o documento que a contratou. Entretanto o método tem pelo menos seis degraus onde o agente constrói sobre um documento que outro declarou — o 4 sobre a arquitetura, o 8 e o 9 sobre a matriz, o 15 sobre o esqueleto e as suas comportas, o 17 e o 19 sobre o dimensionamento — e em todos esses um desvio silencioso não incumpria nada.

**CQ-32, a cifra que nasce envelhecida (D-110).** CQ-32 entrou em 2026-11-30 e saiu do experimento de medição do método, com evidência dos dois lados na mesma hora. O condutor pediu ao braço autônomo para reproduzir duas das vinte cifras escritas à mão no seu documento de prognóstico: as **72 linhas de produto** reproduziram exato, e os **36 commits não, eram 37**. O motivo que trouxe é melhor que o erro: *«o 36 era certo quando foi medido e envelheceu ao ser commitado: o commit que trouxe o documento é o 37»*. Do outro lado, uma hora antes, o condutor estava construindo a comporta que verifica que nenhuma cifra do seu paper contradiga o seu arquivo, e pô-la a contar ao vivo as linhas do braço: **teria dado vermelho no commit seguinte**, porque o braço escreve documentos todos os turnos. Arranjou-o guardando a cifra com o commit em que foi medida e fazendo com que a comporta **avise** em vez de ficar vermelha quando a árvore já passou dessa foto. Os dois chegaram ao mesmo problema por caminhos opostos: um reproduzindo uma cifra, o outro construindo um controle. E a terceira evidência é a melhor: o prompt que trouxe este lote dizia *«catorze achados»* e ao recontá-los com um programa resultaram **quinze**. Uma regra cuja ausência se cobra no documento que a vem propor não precisa de mais justificação. Medido sobre as trinta e seis fontes do corpus: *«com o comando que a produz»* aparece quatro vezes —o degrau 7, as duas lições do manual e o caminho herdado— e *«o commit em que foi medida»*, **zero**. O degrau 7 pede o comando e a **data**; a data diz quando e não sobre que árvore. E o que o torna mais chamativo é que o método já tinha a ideia noutro degrau: o 20 exige que a documentação se regenere *«no mesmo commit»* que a mudança, porque antes envelhecia. A mesma lógica nunca chegara às cifras.

**Por que o mínimo e nada mais, que é a decisão do dono.** A entrada propunha dois níveis: o par comando + commit como obrigatório, e —melhor— a cifra a viver num arquivo aparte que um verificador pudesse contrastar. Entrou **só o primeiro**, e a razão escreveu-a a própria entrada: o segundo precisa de um verificador que não existe, e uma comporta que nasce vermelha desliga-se sozinha. Por isso a quarta face diz o que diz: um controle sobre uma cifra medida **avisa** e não fica vermelho por envelhecer. E por isso esta regra **não** substitui a cifra derivada: onde o dado declara a coleção, a conta deriva-se e não se escreve (D-077, D-090); este par é para o que ninguém pode derivar. As duas são a mesma família —duas cópias de um facto, uma que se atualiza sozinha e outra que não— e o leitor tem que poder saber qual lhe toca.

**CQ-31, o risco que se aceita com o aviso dentro (D-109).** CQ-31 entrou em 2026-11-30 e saiu do experimento de medição do método, não de uma ideia. Quando o condutor aceitou o preço de uma decisão de arquitetura —que se pudessem morrer vagas—, o braço autônomo derivou **três obrigações não opcionais** em vez de anotar a aceitação e seguir: que a restrição viva na base e não no serviço, que a costura de verificação reconcilie **sem ler o contador que verifica**, e que a varredura leve vigilância desde o primeiro dia. As três saem da mesma pergunta —*como ficamos sabendo no dia em que isto acontecer?*— e nenhuma estava pedida pelo método. A frase com que o braço o colocou é a que ficou na regra: *você escolheu perder uma venda, não escolheu não ficar sabendo*. Medido nesse dia sobre as trinta e seis fontes do corpus, procurando «risco aceito», «pior caso aceito» e «o preço»: **zero menções**. O método tem a aceitação do dono em vários lugares —o dimensionamento do degrau 3, o desligamento de uma regra com o seu registro de quatro campos, a exceção escrita da urgência no caminho herdado— e nos três o que pede é **o registro da decisão**, nunca o aviso de que o caso ocorreu. O registro de desligamento é o que está mais perto e convém olhá-lo, porque mostra a forma: identificador, motivo, quem autoriza e data de revisão. O que faltava é um quinto campo da mesma classe: **com o que ficamos sabendo**.

**Por que bloqueia com comporta e não com vermelho humano.** O que uma máquina olha é o **registro**: por cada risco aceito, se tem o seu mecanismo declarado e o lugar onde se olha. Isso é mecânico, e por isso bloqueia. O que não é mecânico —se esse mecanismo vai avisar alguém de verdade— é o caso manual que a acompanha, e julga-o o dono. A metade de dados é o que torna possível a outra: com os riscos aceitos em prosa, a aceitação existe e ninguém pode percorrer o que foi aceito.

**E o que esta regra não pede, dito aqui e não quando falhar.** Não pede **mitigar** o risco aceito: pede instrumentá-lo. E não pede construir um monitor: o aviso pode ser uma linha num registro que alguém lê. Essas duas coisas são exatamente o que a torna aceitável para um projeto pequeno, e sem elas a regra empurraria a não escrever o risco, que é o pior de todos os resultados possíveis.

**Por que é uma regra do anexo e não um parágrafo em cada contrato.** As duas saídas estavam escritas com o seu custo e escolheu-a o dono. Deixá-lo degrau por degrau é barato por vez e garante que dentro de dois meses haja degraus que o pedem e degraus que não, sem que ninguém possa dizer por que; uma regra enuncia-o uma só vez e o contrato que a necessita ancora-a. É D-044 aplicado a uma obrigação transversal: uma só cópia do texto, e quem a necessita nomeia-a. E **não entra em nenhum prompt**, porque o que exige é sobre o sistema: a exceção escrita de D-096 é de uma classe — as regras sobre a conversa — e não autoriza copiar nenhuma outra.

**E o que esta regra não promete, dito aqui e não quando falhe.** Que o construído se corresponda com o declarado. Nenhuma comporta pode ler uma arquitetura escrita em prosa e um repositório e dizer se são a mesma coisa — se pudesse, o desvio que importa já estaria escrito — e nenhuma pode ficar a saber de um desvio que ninguém anotou. O que uma máquina olha é a **declaração**: que o documento esteja nomeado, que cada desvio escrito traga a sua razão, a sua classe e a sua aprovação datada, e que o informe diga quantas peças se contrastaram. A verdade da correspondência decide-a uma pessoa a ler, e por isso esta regra avisa, verifica-se ao fecho do pendente e fica fora da percentagem do painel.

**Por que é uma camada do 18 e não um passo novo.** É a mesma peça de trabalho que o passo já faz —percorrer a árvore de dependências com uma ferramenta e resolver o que aparece— e o 18 já tem o que isto mais precisa, que é o **calendário**: a licença de uma dependência pode mudar entre duas versões, já aconteceu com peças grandes e conhecidas, e uma varredura de uma só vez não o vê. Um passo novo teria duplicado a comporta e o relatório para repetir um percurso que já existe.

**Por que avisa, que é a decisão do dono e não uma concessão.** As palavras são dele: a aceitação das licenças é do usuário; o método inventaria e avisa; advertindo o usuário das consequências das licenças não permissivas que arrasta, e o usuário decide aceitar ou não essas consequências. A parte mecânica é o inventário e o contraste contra a lista; a que não o é é se uma obrigação é aceitável para este produto, e isso depende de como se distribui e do que se assinou com quem, que o método não sabe. E convém dizer o que sim bloqueia, porque não é que nada o faça: uma entrada do inventário que ninguém resolveu é `CQ-22.4` —um inventário que o método exige fecha com uma decisão por entrada— e essa bloqueia. O que avisa é a licença; o que não fecha é a falta de decisão.

**E o que esta regra não promete, dito aqui e não quando falhar.** Que o projeto seja legal. Não é um parecer: nenhuma comporta pode decidir se uma obrigação de distribuição se cumpre, nem ler o contrato que o dono assinou com o seu cliente, nem saber se o que se entrega é um serviço ou um programa. O que uma máquina olha é o inventário, a lista declarada e a decisão escrita ao lado de cada achado; a verdade dessa decisão decide-a uma pessoa, e para o que passa daí há advogados. É a mesma fronteira de D-078, D-087, D-089, D-095, D-097 e D-099.

#### As quatro faces de CQ-22

| id | Face | Enunciado |
|---|---|---|
| CQ-22.1 | O número contra o seu limiar | Toda cifra que um requisito declarado governa chega com o seu limiar ao lado e com o seu veredito —passa ou não passa—, e a que não passa é vermelha e não «medida». A impossibilidade escrita continua a valer como saída; o silêncio não. |
| CQ-22.2 | O limiar com a sua condição | Um limiar declara a condição em que vale —a que volume, a que concorrência, em que ambiente, sobre que dados— e um limiar sem a sua condição reporta-se como não declarado: o mesmo sistema passa a vinte pessoas e falha a duzentas, então sem a condição não há nada contra o que contrastar. A condição é uma decisão do proprietário e não se supõe. |
| CQ-22.3 | A ausência declarada não fecha | Uma salvaguarda que o método exige e que não existe não fecha o seu degrau por estar honestamente declarada. A diferença com a impossibilidade escrita é mecânica: se o que falta é o número, a honestidade basta e a medição fica pendente; se o que falta é a salvaguarda, não falta um número —falta o caminho de volta—, e isso é um vermelho com o seu projeto prévio. |
| CQ-22.4 | Cada entrada com a sua decisão | Um inventário que o método exige fecha com uma decisão por entrada —aceita, acotada ou rejeitada, com quem e quando—, e não com a lista existindo. Um inventário completo cujas entradas ninguém resolveu é a mesma medição que ninguém contrastou, com outra forma. |

#### As três faces de CQ-23

| id | Face | Enunciado |
|---|---|---|
| CQ-23.1 | Posterior à última mudança | Um veredito é posterior à última mudança que afeta o que mede, e correu sobre a árvore que fica. Um verde certo e velho lê-se igual a um vigente; e uma comporta que olha a árvore definitiva e só corre ao publicar deixa um verde com data de vencimento que ninguém revalida. |
| CQ-23.2 | A saída sobrevive à corrida | Toda verificação que pode durar mais do que o turno que a lançou deixa o seu veredito onde o turno seguinte o lê. Uma saída que viaja dentro da resposta morre com ela, e o que se perde não é o trabalho —esse ficou— mas o veredito, que é a única coisa pela qual se correu. |
| CQ-23.3 | O artefato é deste trabalho | Dos artefatos com que um passo fecha, pelo menos um nasceu nele, e a pergunta que o detecta faz-se à mão e sem ferramentas: que arquivo desta lista não existia antes de começar? Se a resposta é «nenhum», o verde é de outro passo, e a comporta mediu bem o artefato errado. |

#### As duas faces de CQ-24

| id | Face | Enunciado |
|---|---|---|
| CQ-24.1 | O campo escreve-o o fato | Um campo obrigatório cujo valor não se deriva do fato que diz registrar pode ser certo de si mesmo e falso do fato: escreve-o o caminho que produz o fato, ou o método declara que esse campo não é o registro do fato e diz qual o é. Um campo constante, ou vazio enquanto o fato ocorre e contado na prosa do lado, deixa uma conta que há que fazer lendo, que é justamente o que o campo vinha evitar. |
| CQ-24.2 | O registro nasce antes do trabalho | Um registro que começa a meio do percurso não pode responder pelo trecho anterior, e o seu zero ali lê-se como «não aconteceu nada». Nasce antes do trabalho que registra, ou as linhas escritas para trás marcam-se como tais e o trecho sem registro informa-se como não registrado e nunca como limpo. |

#### As quatro faces de CQ-25

| id | Face | Enunciado |
|---|---|---|
| CQ-25.1 | Os bytes, e de onde se perguntou | O contraste corre pela rede contra o endereço publicado e compara BYTES, não afirmações. A sonda declara de onde e como quem perguntou, porque o que é servido pode diferir por cliente, por região e por momento. |
| CQ-25.2 | O calendário que correu | Corre com calendário e não só com um commit, porque o que o lado que serve acrescenta ou retira muda sem um commit. A última corrida leva a sua data, e uma corrida ausente ou velha é vermelha. |
| CQ-25.3 | As duas direções | O contraste corre nos dois sentidos: cai algo commitado que não chega, e cai também uma injeção declarada que deixou de estar. |
| CQ-25.4 | Não ter podido olhar | Não ter podido olhar é vermelho e nunca verde. É CQ-19.1 aplicada a este contraste, nomeada aqui porque "o endereço não respondeu" lê-se como "não se acrescentou nada". |


#### As quatro faces de CQ-26

| id | Face | Enunciado |
|---|---|---|
| CQ-26.1 | O corte | Nenhum elemento interativo, e nenhum texto que haja que ler para o usar, fica cortado pela borda da tela nem por um contentor que esconde o que sobra. O que se informa leva a medida de tela em que apareceu, porque o mesmo desenho entra numa largura e corta-se noutra. |
| CQ-26.2 | A sobreposição | Nenhum elemento interativo fica tapado por outro nem por uma camada que não se pode fechar. Duas caixas que se pisam não são um defeito estético: são uma ação que não se pode executar, e vêem-se igual a uma tela sã em qualquer verificação que leia a árvore de elementos. |
| CQ-26.3 | O mínimo declara-o o projeto | O tamanho mínimo do texto visível e o da área que há que acertar declara-os o projeto, com os nomes que o dado declara, e o método não os inventa. Sem declarar informam-se como limiar não declarado — ninguém os olhou — e nunca como cumpridos. |
| CQ-26.4 | As medidas em que correu | A verificação corre em cada uma das medidas de tela que o projeto declarou e diz quantas percorreu ao lado de quantas esperava percorrer; uma medida que não se pôde desenhar é vermelha e nunca verde. É CQ-19.1 aplicada a esta verificação, nomeada aqui porque «não pude desenhar essa tela» lê-se igual a «essa tela está bem». |

#### As cinco faces de CQ-27

| id | Face | Enunciado |
|---|---|---|
| CQ-27.1 | O inventário inteiro | Aparece cada dependência que o sistema arrasta, também as que outra dependência trouxe e ninguém escolheu, com o seu nome, a sua versão e a sua licença. Uma licença que não se pôde determinar informa-se como indeterminada e nunca como permissiva: é CQ-19.1 aplicada aqui, nomeada porque «o pacote não declara licença» lê-se igual a «não há nada que declarar». |
| CQ-27.2 | A consequência, escrita | Cada licença que cai fora da lista informa-se com o que obriga no dia em que o produto se distribuir —o que haveria que publicar, o que haveria que atribuir, o que não se poderia fazer— e não só com o seu nome. Um nome que o dono não pode ler é um aviso que não avisa ninguém. |
| CQ-27.3 | A aceitação é do dono | O método inventaria e avisa, e não bloqueia: a consequência aceita-a ou rejeita-a o dono, entrada por entrada, com quem e quando. O que não fecha o passo é a entrada que ninguém resolveu, e isso já o exige CQ-22.4: o que esta regra avisa é a licença, não a falta de decisão. |
| CQ-27.4 | A lista declara-a o projeto | Que licença é aceitável depende de como se distribui o produto —um sistema que corre no servidor do seu dono e um que se entrega para que o cliente o instale não têm a mesma lista—, então declara-a o projeto com o nome que o dado declara e o método não declara nenhuma. Sem declarar informa-se como limiar não declarado e nunca como cumprido. |
| CQ-27.5 | O calendário | Corre com o calendário do passo e não uma só vez, porque a licença de uma dependência pode mudar entre duas versões e uma atualização traz a nova sem que ninguém a olhe. A última corrida leva a sua data, e uma corrida ausente ou velha é vermelha: é CQ-25.2 aplicada a este inventário. |

#### As seis faces de CQ-28

| id | Face | Enunciado |
|---|---|---|
| CQ-28.1 | A categoria | Cada linha declara se o que afirma é funcional ou não funcional, com os dois nomes que o dado declara. A classe de uma afirmação não funcional — volumetria, tempo de resposta, condição de desenho, caso particular, caso de borda, peça a construir — escreve-a o projeto com as suas palavras e essa lista **não está fechada**: o que se verifica é que a categoria esteja, não que a classe saia de um catálogo. |
| CQ-28.2 | A prova que a cobre | Cada linha nomeia a prova mecânica que a verifica, pelo seu nome na árvore e não por uma descrição. Uma linha cuja prova não se pode encontrar obriga a adivinhar, e quantas afirmações ficaram cobertas torna-se uma conta de nomes que ninguém seguiu. |
| CQ-28.3 | Como se a viu falhar | Cada linha nomeia também o vermelho com que se viu falhar essa prova e o mutante que apanhou. Uma prova verde que ninguém viu em vermelho não se informa como cobertura: é o que o passo 8 já exige do vermelho e o 9 da mutação, escrito aqui como célula da linha para que se possa contar. |
| CQ-28.4 | Que passo completa cada célula | A linha declara, célula por célula, o passo que a enche, e assim a tabela enchem-na vários passos sem que nenhuma célula fique órfã. Uma célula vazia **no** passo que lhe toca é um achado; vazia **antes** desse passo, não o é, e confundir as duas coisas é o que transforma uma tabela honesta numa tabela que ninguém atualiza. |
| CQ-28.5 | O documento escreve-se a partir da tabela | O documento da especificação escreve-se a partir da tabela e atualiza-se no mesmo pendente que a move: a tabela produz e o documento consome, nunca ao contrário. Uma afirmação que está num e não no outro é um achado, e um documento que se adianta à tabela é uma terceira cópia da mesma verdade. |
| CQ-28.6 | A conta deriva-se | Quantas afirmações há, quantas são funcionais e quantas estão cobertas deriva-se das linhas e não se escreve em nenhuma prosa. É a política que o método já aplica a qualquer cifra colada ao nome de uma coleção, aqui onde a cifra é justamente a que o dono vai querer ler. |

#### As três faces de CQ-29

| id | Face | Enunciado |
|---|---|---|
| CQ-29.1 | O varrimento, antes de fechar | Antes de o bloco fechar, o agente percorre o que o projeto declarou — o dimensionamento, o tempo de resposta pretendido, as condições de desenho, os casos particulares, os casos de borda e as peças — e entrega a lista de quais chegaram à tabela e quais não. O dono julga sobre essa lista e não sobre a sua memória. |
| CQ-29.2 | A que ficou na prosa informa-se | Uma afirmação que ficou na prosa de um pendente, de uma decisão ou de um documento informa-se como afirmação sem linha, e nunca como afirmação que não existe: é CQ-19.1 aplicada aqui, porque não a encontrei lê-se igual a não havia nenhuma. |
| CQ-29.3 | O veredicto é do dono e fica escrito | Que a enumeração esteja completa di-lo o dono, com o seu nome e a sua data, no fecho do bloco: nenhuma comprovação pode olhar uma lista de afirmações e dizer se falta a que importa — se a pudesse olhar, a que falta já estaria escrita. Por isso esta regra avisa e fica fora da percentagem do painel. |

#### As cinco faces de CQ-30

| id | Face | Enunciado |
|---|---|---|
| CQ-30.1 | O documento que contratou a peça | Cada peça que o agente constrói nomeia o documento que a contratou e o lugar desse documento que a declara. Uma peça sem documento nomeado não se pode contrastar contra nada, e a correspondência torna-se uma opinião sobre a semelhança. |
| CQ-30.2 | O desvio escreve-se onde vive o documento | O afastamento anota-se no documento do qual se afastou, e não só no pendente, no commit ou na conversa: quem lê a arquitetura seis meses depois lê o documento e não o histórico. Um desvio anotado noutro lugar é um desvio que o degrau seguinte não vai encontrar. |
| CQ-30.3 | A razão e a classe | Cada desvio declara por que, e de que classe é: melhoria encontrada construindo, ou pré-requisito que não se pode cumprir. As duas revêem-se de modo diferente — uma contra o que melhora, a outra contra o que resultou impossível — e um desvio sem classe obriga o dono a reconstruir de que se trata antes de poder decidir. |
| CQ-30.4 | A aprovação vai antes de o construir | O dono aprova o desvio antes de que se construa, com o seu nome e a sua data. Uma aprovação posterior não é uma aprovação mas um aviso, e a decisão que informa tomou-a o agente em lugar do dono. Um desvio já construído informa-se como construído sem aprovação e nunca como aprovado: é CQ-19.1 aplicada aqui. |
| CQ-30.5 | Não ter contrastado não é correspondência | Que não haja desvios escritos não se informa como correspondência verificada: o informe diz que peças se contrastaram contra o seu documento e quantas ficaram sem contrastar. Zero desvios declarados e zero peças contrastadas leem-se igual num informe e são coisas opostas: é CQ-19.1 e CQ-19.3 aplicadas a esta verificação. |

#### As cinco faces de CQ-31

| id | Face | Enunciado |
|---|---|---|
| CQ-31.1 | O risco aceito é um dado | Cada risco que o dono aceita entra no registro com o que se aceita, as palavras textuais do dono, quem e quando, igual a qualquer decisão do degrau 6. Um risco que vive só na prosa de uma decisão não se pode percorrer: a aceitação existe e ninguém pode listar o que foi aceito. |
| CQ-31.2 | Com o que ficamos sabendo, e onde se olha | Cada risco aceito declara o mecanismo que avisa no dia em que o caso ocorre e o lugar onde esse mecanismo se olha. É o campo que faltava: o registro de desligamento de uma regra pede quatro —a regra, o motivo, quem autoriza e a data de revisão— e nenhum dos quatro responde como alguém fica sabendo. |
| CQ-31.3 | Uma aceitação sem instrumentar não fecha a decisão | A decisão do degrau 6 fica aberta até que o risco tenha o seu aviso declarado. Não se pede mitigar o risco —isso é outra regra e custa outra coisa—: pede-se que no dia em que ocorra haja alguém que fique sabendo. |
| CQ-31.4 | O aviso pode ser barato e tem que ser concreto | Uma linha num registro que alguém lê basta; «a gente vai ver» não é um aviso. Exigir um monitor onde o projeto não precisa dele empurra a não escrever o risco, e então perdem-se as duas coisas: o aviso e o registro. |
| CQ-31.5 | O registro vazio declara-se vazio, e o declarado não é o vigente | Zero riscos aceitos e um registro que ninguém escreveu leem-se igual e são coisas opostas: é CQ-19.1 e CQ-19.3 aplicadas aqui. E um aviso declarado e nunca construído informa-se como declarado e nunca como vigente: constroem-no os degraus 16, 21 e 22, e o 3 quando o risco aceito é de dimensionamento. |

#### As quatro faces de CQ-32

| id | Face | Enunciado |
|---|---|---|
| CQ-32.1 | O par comando + commit | Toda cifra que depende do estado do repositório leva ao lado o comando que a reproduz e o commit em que foi medida. Não é um descuido de quem mede: é uma propriedade —o ato de guardá-la altera-a—, portanto nasce envelhecida, e a única coisa que a salva é dizer sobre que árvore foi medida. |
| CQ-32.2 | «Não reproduz» tem que significar uma só coisa | Com o commit ao lado, quem reproduz sabe, sem perguntar a ninguém, se o número diferente é um erro de medição ou a passagem do tempo. Sem ele as duas leituras são igualmente razoáveis, e uma reprodução que não decide nada não é uma verificação. |
| CQ-32.3 | Onde se pode derivar, não se escreve | Uma cifra junto a uma coleção que o dado declara **deriva-se** e não leva este par: isso já o exige a regra da cifra derivada. Este par é para a cifra que ninguém pode derivar —uma medição de um dia, escrita à mão em prosa— e um leitor que leia as duas regras tem que poder saber qual lhe toca. |
| CQ-32.4 | Um controle que fica vermelho pela passagem do tempo desliga-se sozinho | A comprovação que vigia uma cifra medida **avisa** —diz que a árvore já passou dessa foto— e não fica vermelha por envelhecer. Uma comporta que nasce vermelha desliga-se sozinha, e então não vigia nada: é a razão da regra e não uma exceção a ela. |

**Severidades iniciais (D-048).** Desde o primeiro dia bloqueiam as regras que têm verificador e que não dependem de um limiar que valha discutir: CQ-01 a CQ-06, CQ-08, CQ-11 a CQ-17, CQ-19, CQ-20, CQ-21, CQ-22, CQ-23, CQ-24, CQ-25, CQ-26, CQ-28, CQ-31 e CQ-32. CQ-09 bloqueia onde há usuários reais, que é onde se mede. Avisam CQ-07 (tipos), CQ-10 (dependências) e CQ-18 (acessibilidade), porque são as que precisam que o projeto calibre primeiro, e avisa CQ-27 (licenciamento) por uma razão distinta: o inventário e o contraste contra a lista são mecânicos, e aceitar ou não a consequência de uma licença que cai fora é do dono. O formatador, o linter, o tamanho e a complexidade **não se afrouxam**: o passo 9 já os bloqueia hoje, e esta extensão o estende, não o substitui; a dívida herdada se resolve com exceção declarada ou com a linha de base da catraca, nunca baixando a severidade. E CQ-12, CQ-14 e CQ-32 são as regras desta tabela que bloqueiam com vermelho humano e não de máquina —a da cifra medida entrou com D-110, e entra aqui porque nenhuma comprovação pode percorrer a prosa de um projeto à procura de cifras—: se verificam no fechamento do pendente e com o caso manual na frente, igual a UX-22 e UX-27, não em cada commit. Se o projeto não consegue sustentar esse fechamento, a regra baixa a AVISA por decisão registrada, não por descuido. E CQ-29 (a cobertura da especificação) avisa por uma razão que já tem precedente na Parte B: a forma da linha é olhada por uma máquina — isso bloqueia-o CQ-28 — e que a enumeração de afirmações esteja completa julga-a uma pessoa; é a primeira regra desta tabela que fica fora da percentagem do painel. E CQ-30 (a correspondência com o documento que contratou a peça) avisa pela mesma razão e é a segunda desta tabela que fica fora da percentagem: que o construído se corresponda com o declarado não o pode olhar nenhuma comprovação, assim que o que a máquina olha é o desvio escrito com a sua razão, a sua classe e a sua aprovação datada, e o veredicto da correspondência é do dono.

**Adaptador por família de frontend.** Exemplo de como se instância a capa 2 (os nomes são ilustrativos; o projeto escolhe e escreve os seus):

| Conceito | Aplicação de página única (React, Vue, Angular) | Servidor com templates | Mobile nativo | Linha de comando |
|---|---|---|---|---|
| CQ-12 domínio na vista | Regra de lint sobre tamanho e dependências do componente + revisão | Revisão do controlador | Revisão do view-model | Revisão da capa de comandos |
| CQ-13 cliente único | Geração a partir do contrato da API | Serviço único do servidor | Cliente gerado | Cliente único do SDK |
| CQ-15 textos | Catálogo + regra que proíbe literais visíveis | Catálogo do motor de templates | Catálogo de recursos | Catálogo |
| CQ-16 identificadores | Atributos declarativos por elemento | Identificadores no markup | Identificadores de acessibilidade | Saída estável |
| CQ-17 tokens | Tokens na folha de estilos, sem valores soltos | O mesmo | O mesmo | Não aplica |
| CQ-18 acessibilidade | Analisador automático na comporta | Analisador sobre o HTML gerado | Analisador de acessibilidade | Não aplica |

O que muda entre colunas é a ferramenta e o limiar. O que não muda é o enunciado. Isso é o que torna a heurística agnóstica sem virar decorativa.

## 5. Parte B - Usabilidade

Seis famílias. A primeira e a segunda são as que o dono pediu explicitamente; as outras três existem porque sem elas o agrupamento e os perfis se degradam igual, mais devagar. A sexta nasceu depois, em 2026-10-27 (D-070), e é de outra classe: as cinco primeiras são sobre a tela que o sistema mostra a uma pessoa, e a sexta é sobre a conversa na qual o sistema é construído.

### B1 - Agrupamento por convergência funcional

A regra mãe: **uma funcionalidade se agrupa por aquilo que a pessoa veio fazer, não pelo módulo do qual saiu.** O código se organiza por entidades ("Fatura", "Cliente", "Pagamento"); as pessoas não. Ninguém entra no sistema para "gerenciar entidades": entra para cobrar, para despachar, para fechar o mês. Se o menu mostra as entidades, a pessoa faz a tradução. O menu *é* o trabalho.

| id | Enunciado | Verifica | Severidade |
|---|---|---|---|
| UX-01 | Todo grupo do menu se nomeia com um trabalho do usuário (no vocabulário dele, com o glossário do projeto), nunca com um módulo técnico nem com uma entidade de dados. | Caso manual + revisão da matriz | AVISA |
| UX-02 | Toda funcionalidade tem exatamente uma casa canônica. Se serve dois grupos, se escolhe uma casa e o outro aponta para ela; não se duplica a entrada. | Consulta a matriz | BLOQUEIA |
| UX-03 | Não há órfãs: toda funcionalidade declarada é alcançável desde a tela de entrada em no máximo três passos. | Caminhamento automático de rotas | BLOQUEIA |
| UX-04 | O tamanho de um grupo é razoável: menos de três funcionalidades indica um grupo que não era grupo; mais de sete indica uma gaveta. | Consulta a matriz | AVISA |
| UX-05 | Todo grupo tem uma tela de entrada que diz o que se faz ali e qual é a ação principal. Nenhum grupo abre direto em uma tabela vazia. | Caso manual | AVISA |
| UX-06 | Os fluxos que a pessoa faz seguido vivem juntos: se "registrar um pagamento" e "ver a conta do cliente" se usam na mesma sessão, compartilham grupo. | Caso manual (teste de tarefa) | REGISTRA |
| UX-07 | O teste do primeiro clique: o dono, diante de uma tarefa concreta ("onde se cobra um pagamento?"), nomeia um lugar. Se nomeia dois, há duplicação; se não nomeia nenhum, há órfã. Corre no fechamento de cada bloco. | Caso manual | AVISA |

### B2 - Perfis e funcionalidades habilitadas por perfil

Aqui está a peça que mais paga, e o motivo é de engenharia, não de desenho: **a habilitação se declara uma vez, em uma matriz, e tudo o resto se deriva dela.** Hoje o erro clássico é escrever a permissão três vezes (no menu, no guarda de rota e no filtro de dados) e ter as três desincronizadas. Com a matriz como produtor único, o menu, o roteamento, as permissões do servidor e os scripts de teste são consumidores, e a simetria produtor/consumidor que o método já exige se torna verificável sozinha.

A matriz tem uma linha por funcionalidade e estas colunas: *funcionalidade*, *casa* (o grupo de B1), *perfis que a tem*, *rota de entrada* e *qual teste a cobre*. Nada mais. As que descrevem o desenho se escrevem ao desenhar, no passo 5; a última não: é o apontamento do que se construiu e não uma promessa do desenho, então a linha nasce com essa célula vazia e se enche no passo 8, quando o teste existe e se o viu falhar. Uma linha com a célula vazia é uma matriz que não se atualizou com a sua funcionalidade, então o pendente não fecha: é UX-16 lida, e não uma regra nova. E com essa coluna a conta de funcionalidades cobertas **se deriva das linhas** em vez de se contar à mão, que é o que D-077 e D-090 decidiram duas vezes que não se faz.

| id | Enunciado | Verifica | Severidade |
|---|---|---|---|
| UX-08 | Toda funcionalidade declara na matriz que perfis a tem. Uma funcionalidade sem perfil não existe: ou se lhe dá um perfil ou se apaga. | Consulta a matriz | BLOQUEIA |
| UX-09 | Todo perfil declarado tem ao menos uma funcionalidade e um ponto de entrada próprio. Um perfil vazio é um perfil que ninguém usou ao desenhar. | Consulta a matriz | BLOQUEIA |
| UX-10 | A navegação se gera desde a matriz. Um menu escrito a mão é um fracasso, não um atalho. | Comporta (busca) | BLOQUEIA |
| UX-11 | Esconder não é proteger: toda rota verifica a permissão do lado do servidor além de esconder a entrada. Digitar o endereço a mão não basta para entrar. | Teste ponta a ponta | BLOQUEIA |
| UX-12 | Nem menos nem mais: para cada perfil, o conjunto de funcionalidades alcançáveis é exatamente o da sua linha da matriz. | Teste ponta a ponta por perfil | BLOQUEIA |
| UX-13 | A negativa se explica: se uma pessoa entra em uma funcionalidade que não é sua, vê uma mensagem que diz por que e a quem pedir acesso. Nunca uma tela em branco, nunca um botão cinza sem motivo. | Caso manual | AVISA |
| UX-14 | O mesmo botão significa o mesmo para todos: se dois perfis compartilham rótulo, compartilham efeito. Se o efeito muda por perfil, muda o rótulo ou a funcionalidade se divide em duas. | Caso manual | AVISA |
| UX-15 | Os dados também se filtram por perfil: quem vê a lista vê as linhas que lhe correspondem, não a lista inteira com as linhas escondidas no navegador. | Teste ponta a ponta + revisão do servidor | BLOQUEIA |
| UX-16 | A matriz e o manual do usuário se atualizam no mesmo pendente que a funcionalidade. Uma funcionalidade nova sem linha na matriz não fecha. | Fechamento do pendente | BLOQUEIA |

### B3 - Estados, e o que a pessoa vê quando algo não está

A maioria das reclamações de "não funciona" são telas que não souberam dizer "não há nada", "está carregando" ou "falhou". Quatro estados, sempre, em toda lista e em toda tela de detalhe.

| id | Enunciado | Verifica | Severidade |
|---|---|---|---|
| UX-17 | Toda lista tem os quatro estados resolvidos: com dados, vazia, carregando e com erro. A vazia distingue "ainda não há nada" de "sua busca não achou nada". | Caso manual + revisão | AVISA |
| UX-18 | Enquanto algo demora, se vê que está trabalhando e se pode cancelar se for longo. Um botão que não responde nada é a reclamação número um. | Caso manual | AVISA |
| UX-19 | O erro diz o que passou, o que se pode fazer e não apaga o que foi digitado. Nem um código técnico sozinho, nem um "ocorreu um erro". | Caso manual | AVISA |

### B4 - Ações e erros

| id | Enunciado | Verifica | Severidade |
|---|---|---|---|
| UX-20 | Uma tela tem uma ação principal evidente; o resto é secundário e se parece com isso. | Caso manual | AVISA |
| UX-21 | Toda ação destrutiva pede confirmação nomeando o objeto afetado, e quando se pode se desfaz em vez de confirmar. | Caso manual | AVISA |
| UX-22 | Um formulário que falha conserva o que foi digitado e marca o campo com o problema, no lugar do campo. | Caso manual | BLOQUEIA |
| UX-23 | Nenhuma ação deixa a tela sem saída: depois de salvar, apagar ou cancelar, a pessoa sabe onde está e como seguir. | Caso manual | AVISA |

### B5 - Linguagem e acessibilidade

| id | Enunciado | Verifica | Severidade |
|---|---|---|---|
| UX-24 | A interface fala o idioma do glossário do projeto: o mesmo objeto se chama igual na tela, no manual e no e-mail. Um sinônimo é um defeito. | Caso manual + revisão | AVISA |
| UX-25 | Tudo se pode fazer sem mouse e com leitor de tela nos fluxos principais; o foco está sempre visível e não se prende. | Comporta (CQ-18) + caso manual | AVISA |
| UX-26 | Os estados não se comunicam só por cor; toda imagem informativa tem texto alternativo; os textos se leem em tamanho normal sem zoom. | Comporta (CQ-18) | AVISA |
| UX-27 | Todo pendente que toca uma tela entrega a captura real do ambiente de teste, e o dono a olha antes de fechar. A captura não é opcional e não é um mockup. | Fechamento do pendente | BLOQUEIA |
| UX-30 | Da captura que UX-27 exige fica **constância escrita**: quem olhou, em que medidas de tela, em que data e o que disse — e o que disse é um veredicto que nomeia o que não acompanha, não um parágrafo de elogio. O critério que o método **sugere** para olhar a distribuição é a proporção áurea, e que a magnitude de cada elemento acompanhe a sua importância visual; é uma sugestão e não uma exigência, de modo que afastar-se dela não é um achado. Ninguém pode verificar que um juízo seja acertado: o que se verifica é que o juízo **exista**, com o seu autor e a sua data, porque um olhar que não ficou escrito não se distingue de um que não ocorreu. | Revisão do dono ao fechar o pendente | AVISA |

**O olhar sobre a tela, declarado e não simulado (D-097).** UX-30 entrou em 2026-11-28, no mesmo dia e do mesmo contraste que CQ-26, e é a sua metade não mecânica. A exigência de fora pedia avaliar se a distribuição e a acessibilidade para uma pessoa «estão bem». A parte medível é `CQ-26`; esta — se a distribuição acompanha, se a hierarquia visual deixa ver o que é o importante, se o conjunto se pode usar — **não é mecânica e nenhuma prova pode verificá-la**. Até esse dia o anexo declarava, na sua secção 9, que o olhar sobre a captura é humano, e aí terminava: não se pedia que esse olhar ficasse escrito, nem quem olhou, nem com que medidas de tela, nem o que disse. O precedente da forma é próprio e vive neste repositório: `docs/REVISION_SEMANTICA_INTERFAZ.md` arranca a dizer que a revisão fê-la um modelo, **e di-lo em cima porque muda como se lê**. A regra não exige que ninguém julgue bem; exige que fique escrito **quem olhou, com que medidas, em que data e o que disse**. O que uma máquina olha é a declaração, e a verdade da declaração decide-a uma pessoa a ler: a mesma fronteira de D-078, D-087, D-089 e D-095.

**O critério é do dono, e entrou sugerido e não obrigatório.** As palavras são suas, de 2026-11-28: *proporção áurea na distribuição de elementos*, e *magnitude de acordo com a importância visual do mesmo*. E a frase que define a regra é a terceira que mandou: *sugerida, não obrigatória*. Por isso o critério vive no nível de dados como um valor que o anexo **propõe** — `layout_proportion`, com a mesma forma que o limite de linhas por arquivo de `CQ-03`, que arranca em trezentas e que o projeto pode mudar — e não como um limiar que o dono tenha que responder. Afastar-se da proporção áurea **não é um achado**: o que a regra pede é que o olhar fique escrito, e o critério sugerido é o que dá a esse olhar algo contra que olhar, em vez de o deixar em «gosto» e «não gosto».

**Avisa, e fica fora da percentagem do painel.** Pelo mesmo que UX-28 e UX-29: nenhuma comprovação pode verificar que um juízo seja correto, e contar na pontuação uma regra que se satisfaz escrevendo um parágrafo produz um número que é metade medição e metade opinião, que é justo o que D-047 decidiu não fazer. E está declarado no dado, não só nesta prosa.

#### As quatro faces de UX-30

| id | Face | Enunciado |
|---|---|---|
| UX-30.1 | O olhar fica escrito | Das telas que um bloco toca fica constância escrita de quem olhou, em que medidas de tela, em que data e o que disse. Um olhar que não ficou escrito não se distingue de um que não ocorreu, e o bloco seguinte não tem forma de saber se alguém o fez. |
| UX-30.2 | Quem olhou diz-se em cima | Se quem olhou foi um modelo e não uma pessoa, a constância di-lo no princípio e não no fim, porque muda como se lê tudo o que vem depois. Uma revisão que não declara quem a fez lê-se como se a tivesse feito uma pessoa. |
| UX-30.3 | O veredicto nomeia o que não acompanha | O que o olhar deixa escrito é um veredicto — acompanha ou não acompanha — e nomeia a tela e a parte que não acompanha. Um parágrafo que diz que tudo se vê bem cumpre a forma e não informa nada, que é a mesma armadilha que CQ-22.4 descreve para os inventários. |
| UX-30.4 | O critério é sugerido, e diz-se que o é | O critério que o método sugere é a proporção áurea na distribuição dos elementos e a magnitude de cada elemento segundo a sua importância visual, e publica-se COMO sugestão: o projeto pode declarar outro critério ou nenhum, e afastar-se do sugerido não é um achado. Uma sugestão informada como exigência converte um critério de desenho numa comporta que ninguém pode defender. |

### B6 - A pergunta ao dono

O método ordena ao modelo **perguntar** em mais da metade dos seus prompts: vinte e duas vezes, em quinze dos vinte e sete arquivos do corpus publicado. E até 2026-10-27 não dizia em nenhuma parte **como se pergunta**, então a forma ficava na improvisação e o dono recebia a pergunta solta: sem os dados que a justificam, sem opções e sem recomendação. É a mesma assimetria que o passo 11 persegue -- algo exigido de um lado e não definido do outro -- na direção que sai mais caro: para a pessoa que decide. O método já fez isto duas vezes: o passo 8 não se contentou com "mostre-me o vermelho" e definiu o que é um recibo; o passo 12 não se contentou com "reporte" e separou verificado de acreditado.

| id | Enunciado | Verifica | Severidade |
|---|---|---|---|
| UX-28 | Quando o agente precisa de uma decisão do dono, a pergunta chega com as suas quatro partes e nesta ordem: os dados que a tornam necessária, enumerados; um parágrafo de no máximo cinco linhas que os ligue e deixe ver a dúvida; a pergunta com as suas respostas possíveis enumeradas; e a recomendação do agente. E na profundidade técnica que o projeto declarou. Uma pergunta solta deixa para o dono o trabalho de reconstruir por que lhe perguntam. | Revisão do dono no fechamento do pendente | AVISA |
| UX-29 | Quando o que o agente precisa não é escolher entre caminhos que já existem mas **descobrir** — o que serve ao usuário, ou que forma o desenho tem de tomar —, a pergunta chega aberta: sem lista fechada de respostas, nomeando o que ainda não se sabe e convidando a conversar sobre o melhor para os usuários da aplicação. A lista seria escrita por quem ainda não sabe, e a resposta que ninguém nomeou nunca entra. UX-28 rege a pergunta que decide; esta rege a que descobre, e na dúvida entre as duas a pergunta é das que descobrem. | Revisão do dono no fechamento do pendente | AVISA |
| UX-31 | Antes de propor como algo vai ser tratado, o agente pergunta até onde tem de chegar a cobertura —uma demonstração, um sistema produtivo ou um de empresa— e diz de frente que a diferença entre uma demonstração e um produto profissional são justamente os casos que ficam de fora. Depois investiga em profundidade e põe sobre a mesa o caso geral, o caso mais complexo, as casuísticas menores que enriquecem a solução e os casos de borda que saem do uso mais complexo que o quadro funcional torna previsível, enumerados em todas as suas variantes, com um quadro que os resolva a todos e não um remendo por caso, e cada um com a sua fonte de investigação, as suas alternativas e o seu custo. O esforço qualifica-o o agente; o que fica dentro e o que fica fora escolhe-o o dono, e o que fica fora fica escrito como deixado de fora. UX-29 rege a forma da pergunta; esta rege a cobertura do que se propõe. | Revisão do dono ao fechar o pendente | AVISA |

**Os três níveis de profundidade, e de onde saem.** O projeto declara um e o agente fala nesse nível: `beginner` (linguagem do dia a dia, orientada ao resultado, sem nomes de arquivo nem jargão), `decision_maker` (números medidos e consequências, sem caminhos de arquivo: o que o método usa por padrão) e `technical` (arquivo, linha e comando). Não foram inventados para esta regra: o nível principiante já é a forma de todo o método (D-025). O nome do parâmetro e os três valores vivem no nível de dados, em `project_config.communication_depth`, porque é o que uma ferramenta consumidora tem de ler sem adivinhar.

**O que esta regra não promete.** Uma comporta pode verificar que a cláusula esteja nos setenta e dois prompts e nos oito idiomas -- e verifica; nenhum teste pode verificar que uma pergunta concreta que um modelo escreveu numa terça tenha as suas quatro partes. Isso o dono julga, e é por isso que a regra avisa e não bloqueia. Uma regra que bloqueia e que ninguém pode verificar é pior que uma regra que avisa: é a mesma limitação declarada que CQ-12 e CQ-14 já têm.


**A pergunta que decide e a pergunta que descobre (D-096).** UX-29 entrou em 2026-11-28 e foi o dono que a pediu, e convém dizer de onde saiu, porque não saiu de um sistema que falhou: saiu de contrastar o método contra um conjunto de regras de fora que o dono trouxe, e uma dessas regras exige o contrário do que UX-28 exige — que nenhuma resposta seja escolher entre a, b e c, e que a conversa convide a falar sobre o melhor para os usuários da aplicação. O choque é real e está medido em `PND-130`. A saída não foi escolher uma das duas: foi ver que são **duas perguntas diferentes** e que o método tinha escrito só uma. Quando há que escolher entre caminhos que já existem, enumerar poupa tempo ao dono, e é para isso que UX-28 existe e por isso funciona. Quando há que descobrir o que serve ao usuário, enumerar é o erro, e o dano é silencioso, que é o pior que pode ser: o agente fabrica três opções plausíveis, a conversa sente-se eficiente e ordenada, e a quarta resposta — a que o dono tinha na cabeça e que ninguém nomeou — nunca entra, porque a lista foi escrita por quem ainda não sabe.

**E o texto de UX-28 não se tocou.** É deliberado e é D-061: uma decisão leva as palavras do seu dia. UX-28 fica **circunscrita** à pergunta que decide, e quem a circunscreve é UX-29, que o diz no seu enunciado; reescrever UX-28 para lhe acrescentar a palavra «decisão» teria sido editar uma decisão para que parecesse que sempre disse o que hoje sabemos. O que muda com uma regra nova é o catálogo, não a história do catálogo.

**As três faces que o dono acrescentou enquanto isto se escrevia, com o seu motivo.** `UX-29.3` é dele e é do desenho: o desenho tem de ter **o seu espaço de conversa não enumerada** antes de qualquer opção, porque a forma do que se vai construir conversa-se e não se escolhe de uma lista. E `UX-29.4` e `UX-29.5` saem de algo que o dono mediu na sua própria prática: em desenhos específicos o agente **não pode detectar sozinho** as regras de desenho de baixo nível — as que o desenho não diz e o agente completa com o seu próprio critério —, portanto o levantamento tem de ser intenso e tem de perguntar de frente se quem pede é um especialista que pode modelar regras que o agente desconhece. As duas faces são os dois lados disso: declarar o que se vai inferir e de onde sai (`UX-29.4`), e escrever como dada a regra que o especialista dita (`UX-29.5`), porque o agente não pode saber o que é que não sabe, e uma inferência que ninguém viu não se distingue de um requisito que alguém deu.

**O que esta regra não promete, dito aqui e não quando falhar.** O mesmo que UX-28, e pelo mesmo motivo: uma comporta pode exigir que a cláusula esteja nos prompts dos oito idiomas, e nenhum teste pode olhar uma pergunta concreta e dizer se estava a descobrir ou a decidir. Isso julga-o o dono no fechamento do pendente, que é por que avisa e não bloqueia, e por que fica fora da percentagem do painel juntamente com o resto do que só uma pessoa pode julgar.

#### As cinco faces de UX-29

| id | Face | Enunciado |
|---|---|---|
| UX-29.1 | A lista fechada | Uma pergunta que descobre não chega com as suas respostas possíveis enumeradas, porque a lista é escrita por quem ainda não sabe e a resposta que ninguém nomeou nunca entra. |
| UX-29.2 | A pergunta aberta | Chega nomeando o que não se sabe e por que faz falta sabê-lo, uma coisa de cada vez, e convida a conversar sobre o melhor para os usuários da aplicação. |
| UX-29.3 | O desenho também se conversa | O desenho tem o seu espaço de conversa não enumerada antes de qualquer opção: a forma do que se vai construir conversa-se e não se escolhe de uma lista. |
| UX-29.4 | A inferência declarada | Antes de completar com o seu próprio critério uma regra de desenho que o desenho não diz, o agente declara o que vai inferir e de onde o tira, para que quem pede possa corrigi-lo antes de que se construa com isso. |
| UX-29.5 | Quem pede pode saber mais que o agente | O levantamento do desenho é intenso e pergunta de frente se quem pede tem regras de desenho de baixo nível próprias; se as tem, escrevem-se como dadas e não se discutem contra o critério do agente, porque o agente não pode saber o que é que não sabe. |

**A cobertura do que o agente põe sobre a mesa (D-099).** UX-31 entrou em 2026-11-29, o dono pediu-a como premissa, e é a metade que faltava a UX-29. UX-29 rege **a forma** da pergunta quando o agente precisa de averiguar: sem lista fechada, aberta, com o seu espaço no desenho e com a inferência declarada. O que não rege é **a cobertura do que se propõe**, e por isso um agente podia cumpri-la à letra —perguntando aberto sobre o caso geral— e não ter olhado nunca para a borda. As palavras do dono ficam citadas porque são as que fixam a obrigação: «o modelo NÃO sabe tudo, e o que não sabe tem de o investigar em profundidade»; «deve propor tratamento para o caso geral, o caso mais complexo, as casuísticas menores particulares que enriquecem a solução e os casos de borda que surgem do modo de utilização de usuário mais complexo previsível pelo quadro funcional, listando todos eles em todas as suas variantes e propondo um quadro resolutor para todas elas»; e «a qualificação de esforço é do modelo, a escolha é do usuário». Medido no mesmo dia sobre o corpus castelhano: a palavra «casuística», **zero aparições**; «caso de borda» aparece na especificação do pendente, no caminho evolutivo-corretivo e nos dois manuais, sempre como um campo que o leitor preenche —«casos de borda e exceções»— e nunca como a exigência de enumerá-los todos nem de trazer o quadro que os resolve; e das regras deste anexo, nenhuma exigia investigar em profundidade antes de propor: o mais próximo era `UX-29.4`, que obriga a dizer o que se infere, não a averiguá-lo.

**O exemplo que fixou a fasquia, e por que não é de aerodinâmica.** Trouxe-o o dono: um simulador de túnel de vento sobre as equações de Navier-Stokes. O caso geral é a maqueta de um automóvel de Fórmula 1, e aí basta um número de Reynolds proporcional ao comprimento da maqueta. O caso mais complexo, para tirar a máxima eficiência da métrica, pede o Reynolds **de cada peça**, com o seu comprimento característico. E os casos de borda —que Reynolds e Mach não se podem igualar ao mesmo tempo à escala, a bolha laminar que aparece numa corda pequena e não existe no carro real, a pegada da roda que gira sobre solo móvel, a asa que se deforma e muda a altura de marcha, o difusor bi-estável onde a varredura que sobe e a que desce dão duas verdades— são os que separam um brinquedo de um instrumento profissional. Nenhum aparece se ninguém os exigir. E nada disso é de aerodinâmica: a forma geral é que um caso geral bem escolhido **tapa** a casuística que a borda revela, e que o artefacto se sente terminado justo antes de deixar de o estar.

**O nível de cobertura, que é a pergunta que o dono acrescentou enquanto isto se escrevia.** Faltava o limite: uma enumeração de variantes pode crescer para sempre e o método tem de distinguir a casuística que enriquece da que só incha. A saída não é um critério do agente, é uma **pergunta ao dono**, e trouxe-a ele: até onde tem de chegar a cobertura —uma demonstração, um sistema produtivo ou um de empresa—. É a primeira pergunta e não a última, porque ordena todas as outras; o que o nível muda é quanta casuística entra, nunca se os casos se enumeram. Vive no nível de dados como `coverage_depth`, com os seus três valores, pela razão de sempre: é o que uma ferramenta tem de poder ler sem adivinhar. E **não tem valor por omissão**, ao contrário de `communication_depth`: aqui o método não escolhe pelo dono, porque o nível de cobertura não é uma preferência de estilo mas o alcance do que se vai construir, e sem declarar informa-se como não declarado —que não é o mesmo que coberto—.

**As oito faces, e de onde saiu cada uma.** São as mais de qualquer regra deste anexo, e não é excesso de redação: o dono ditou oito obrigações distintas e cada uma tem de poder desligar-se sozinha, que é para isso que existem as faces. Sete saem das suas duas mensagens desse dia, uma por obrigação. A oitava —`UX-31.8`— é a frase que pediu que o dono tenha à frente **antes** de escolher: que o que se constrói pede certo conhecimento profissional e que um produto profissional é muito diferente de uma demonstração. Está como face e não como adorno da prosa porque é o que torna informada a escolha de `UX-31.7`: escolher o alcance sem essa frase à frente é escolher sem saber o que se está a deixar de fora.

**O que esta regra não promete, dito aqui e não quando falhar.** Que a enumeração esteja completa. Nenhuma prova pode olhar uma lista de casos e dizer se falta o que importa —se o pudesse olhar, o caso que falta já estaria na lista—, e por isso a regra avisa, julga-a o dono ao fechar o pendente e fica fora da percentagem do painel junto com tudo o mais que só pode julgar uma pessoa. O que uma máquina sim pode exigir é a declaração: que a cláusula esteja nos prompts dos oito idiomas, que os três níveis que nomeia sejam exactamente os que o dado declara, e que o nível de cobertura esteja declarado ou informado como não declarado. A verdade do que a declaração diz decide-a uma pessoa a ler, que é a mesma fronteira de D-078, D-087, D-089, D-095 e D-097.

#### As oito faces de UX-31

| id | Face | Enunciado |
|---|---|---|
| UX-31.1 | O nível de cobertura pergunta-se primeiro | Até onde chega a cobertura declara-o o projeto —uma demonstração, um sistema produtivo ou um de empresa, com o nome que o dado declara— e o método não o inventa: o agente pergunta-o antes de enumerar, e sem declarar informa-se como não declarado e nunca como coberto. O que o nível muda é quanta casuística entra, nunca se os casos se enumeram. |
| UX-31.2 | A investigação, com a sua fonte | Cada caso que o agente põe sobre a mesa diz de onde saiu: o que investigou e onde o leu. Um caso sem fonte não se distingue de um inventado, e o dono não tem com que julgar se o agente sabia ou estava a completar com o seu próprio critério. |
| UX-31.3 | As quatro classes de caso | O que se propõe cobre o caso geral, o caso mais complexo, as casuísticas menores que enriquecem a solução e os casos de borda que saem do uso mais complexo que o quadro funcional torna previsível, enumerados em todas as suas variantes. Uma proposta que cobre o caso geral e cala a borda lê-se igual a uma completa. |
| UX-31.4 | O quadro resolutor, e não o remendo por caso | Os casos chegam com um quadro que os resolve a todos, e não com uma exceção solta por caso. Uma lista de remendos cresce sem convergir e ninguém pode dizer quando está coberta; um quadro pode discutir-se, e o que não entra nele vê-se. |
| UX-31.5 | A qualificação é do agente | Cada caso chega qualificado pelo agente: as suas alternativas, o seu esforço e o seu custo. O dono não tem por que estimar o que o agente pode estimar, e uma lista sem custo ao lado obriga a escolher às cegas. |
| UX-31.6 | O caso que o agente não viu | A proposta pergunta de frente se há um caso que o dono acrescentaria e que o agente não viu. A lista escreveu-a quem ainda não sabe, que é a razão de `UX-29.1` aplicada aqui: à cobertura, e não à forma da pergunta. |
| UX-31.7 | A escolha do alcance é do dono, e fica escrita | Que caso fica dentro e que caso fica fora escolhe-o o dono, caso por caso, e o que fica fora fica escrito **como deixado de fora** e não desaparece. Um caso descartado sem registo volta como surpresa, e ninguém pode dizer se alguém o pensou. |
| UX-31.8 | Uma demonstração não é um produto profissional | Antes de escolher, o dono tem escrito que o que se constrói pede certo conhecimento profissional e que a diferença entre uma demonstração e um produto profissional são os casos que ficam de fora. Escolher o alcance sem essa frase à frente é escolher sem saber o que se está a deixar. |

## 6. Onde se engancha, e que artefatos produz

O anexo não inventa passos novos: pendura-se nos que existem. Isso evita duplicar comportas e evita o destino habitual das listas de usabilidade, que é serem lidas uma vez.

**Onde vai (D-043).** É transversal aos quatro trechos, com o peso principal no Loop de Construção (passos 5 a 12), que é onde se decide e se constrói. Não é um passo próprio: um passo numerado obrigaria a renumerar a escada, alteraria a contagem de passos e sujeitaria o anexo a tradução obrigatória dos contratos aos oito idiomas antes de que a construção pudesse passar em verde, sem agregar nenhuma comporta que o loop não tenha já.

**Como se engancha (D-044).** Uma fonte canônica, cinco âncoras e duas entradas prévias. O texto das regras vive só aqui e os prompts o citam; nunca o copiam. Repetir as regras dentro dos oito prompts do loop as dilui (competem com o trabalho de cada passo e o agente as obedece diferente em cada vez), as desalinha (duas cópias do mesmo texto se desincronizam sozinhas, que é o antipadrão que o passo 11 persegue) e não as torna mais transversais: o que torna uma regra transversal é que cada bloco passe pela mesma comporta, não que a regra esteja escrita em todas partes.

**A única regra que entra no prompt, e por quê (D-070).** UX-28 é a exceção escrita ao de cima, e convém dizer em que difere das demais: aquelas são exigências sobre **o sistema que se constrói**, e a comporta mede-as sobre artefatos que o projeto deixa escritos; UX-28 é uma exigência sobre **a conversa na qual se constrói**, e a única maneira de o modelo obedecê-la é que esteja no que o modelo lê. Entra acotada -- nomeia as quatro partes e o parâmetro, e nada mais -- numa única redação inglesa idêntica nos oito idiomas. O que esta exceção **não** autoriza é copiar nenhuma das outras: o argumento de D-044 segue inteiro para tudo o que uma comporta pode olhar.

**E desde 2026-11-28 são duas, e a exceção é de uma classe e não de uma regra (D-096).** UX-29 entra no prompt pelo mesmo argumento com que entrou UX-28, e convém dizê-lo assim em vez de acrescentar uma exceção cada vez: o que a exceção cobre não é «UX-28» mas **as regras sobre a conversa**, que são as que nenhuma comporta pode medir sobre um artefato, porque o seu único lugar de obediência é o que o modelo lê. As demais continuam fora, inteiras: o argumento de D-044 vale completo para tudo o que uma comporta pode olhar, e esta nota não autoriza copiar para o prompt nenhuma regra sobre o sistema. As duas cláusulas entram circunscritas — cada uma nomeia a sua regra e o que a sua regra exige da forma da pergunta, e nada mais — e o enunciado completo das duas continua a viver uma só vez, aqui.

**E desde 2026-11-29 são três (D-099).** UX-31 entra no prompt pelo argumento da classe, igual às duas de cima: o que exige —perguntar o nível de cobertura, investigar antes de propor, trazer as quatro classes de caso com o quadro que as resolve, qualificar o esforço e deixar a escolha ao dono— ocorre na conversa em que se decide o alcance, antes de que exista o artefacto que uma comporta poderia medir. A cláusula entra acotada como as outras duas —nomeia a sua regra e o que a sua regra exige, e nada mais— e o enunciado completo segue a viver uma só vez, aqui.

| Momento | O que se agrega | Por que ali |
|---|---|---|
| **Entrada prévia 1** - definição de escopo | O glossário do usuário, em `docs/GLOSSARY.md` | Sem glossário, UX-01 e UX-24 não têm com o que se comparar. |
| **Entrada prévia 2** - definição de escopo | A lista de perfis, em `docs/PROFILES.md` | Sem a lista, a matriz de B2 se inventa no passo 5 e tudo o que se deriva dela nasce sem base. |
| **Âncora 1** - passo 5 (o plano) | Todo pendente que toca uma tela declara três coisas: a que grupo de convergência pertence (B1), que perfis a tem e que critérios de aceitação são por perfil ("dado o perfil X, a pessoa pode fazer Y e não pode fazer Z"). Sem essa declaração o pendente não passa o passo. | Aqui *nascem* o agrupamento e os perfis: são decisões de planejamento, não de código. É a âncora de maior rendimento e a que hoje não existe. |
| **Âncora 2** - passo 8 (testes em vermelho) | A matriz se converte em um teste que primeiro se vê falhar: por cada perfil, o alcançável contra a sua linha (UX-11, UX-12, UX-15). | Sem isso a matriz é um documento que ninguém olha. |
| **Âncora 3** - passo 9 (qualidade) | O catálogo CQ completo com o seu adaptador e os seus limiares declarados; `docs/CODE_QUALITY.md` reporta por regra, não por número único. E a matriz como comporta (UX-02, UX-03, UX-08, UX-09, UX-10, UX-16). | É o único lugar onde o texto entra literal como diretiva, e é a comporta que corre em cada bloco com catraca. |
| **Âncora 4** - passo 10 (casos manuais) | Cada caso se executa **uma vez por perfil afetado**, derivado da matriz e não escrito a mão. Um caso corrido com um só perfil não conta como executado. | Os casos manuais são a única verificação humana do método; se não se abrem por perfil, a metade de B2 nunca se olha. |
| **Âncora 5** - passo 12 (verificação e reporte honesto) | O reporte diz o que se mediu, o que ficou em avisa e que regra está apagada, com o seu motivo, o seu autor e a sua data de revisão. | Zero dano silencioso: um grupo apagado não pode ser lido como cumprido. |
| Manual do usuário | Se organiza pelos grupos de B1 e declara, por grupo, que perfis entram. | O manual e o menu se nomeiam com as mesmas palavras ou o glossário se rompe. |
| Fechamento de cada bloco | Teste do primeiro clique (UX-07), captura do ambiente real (UX-27), a constância escrita do olhar (UX-30) e os dois testes ponta a ponta da matriz. | São as verificações que não se podem automatizar. |

**Estado (D-049).** As cinco âncoras estão ligadas: o prompt inicial dos peldanos 5, 8, 9, 10 e 12 cita este anexo nos oito idiomas, com uma única redação inglesa idêntica em todos e a sua tradução local ao lado. O documento é publicado no site com o resto do método nos oito idiomas, e os seus dois prompts entraram em `docs/html/api/prompts.json` como contrato `anexo-h`: a partir dali `build/prompts.mjs` compara-os byte a byte nos oito ou a construção falha.

Os passos 6, 7 e 11 recebem no máximo uma linha: o 6 já registra limiares e exceções como decisões (e o lugar natural da exceção declarada), e o 11 é onde entra a golpes o caso da matriz escrita em quatro lugares. Não se lhes agrega texto próprio para não diluí-los.

Os artefactos, todos em `docs/`: `CODE_QUALITY.md` (estendido), `USABILITY.md` (novo, com o resultado por regra e as exceções declaradas), `PROFILE_MATRIX.md` (a tabela da especificação, que é ao mesmo tempo documento e fonte do menu) e `SPEC.md` (novo, o documento da especificação, escrito a partir dessa tabela e atualizado no mesmo pendente que a move).

## 7. Configuração

Um único arquivo por projeto declara a capa 2 e a capa 3. Exemplo com a forma proposta, não com valores definitivos:

```json
{
  "frontend": "react-vite",
  "real_users": true,
  "communication_depth": "decision_maker",
  "coverage_depth": "production",
  "measured_by": {
    "format": "prettier",
    "lint": "eslint",
    "types": "tsc",
    "complexity": "eslint-complexity",
    "duplication": "jscpd",
    "dead": "knip",
    "coverage": "vitest-coverage",
    "mutation": "stryker",
    "accessibility": "axe-core"
  },
  "tools": {
    "eslint": "9.12.0",
    "vitest": "2.1.3",
    "stryker": "8.6.0"
  },
  "thresholds": {
    "lines_per_file": 300,
    "lines_per_function": 40,
    "paths_per_function": 10,
    "minimum_coverage": 0,
    "mutation_target": 0,
    "end_users_outside_the_organisation": false,
    "acceptable_data_loss_window": "1h",
    "minimum_text_size": 14,
    "minimum_tap_target": 44,
    "screen_sizes": ["360x640", "1440x900"],
    "layout_proportion": "golden_ratio",
    "accepted_licences": ["MIT", "Apache-2.0", "BSD-3-Clause"]
  },
  "switches": {
    "code_quality": true,
    "usability": true
  },
  "switched_off": [
    {
      "rule": "CQ-17",
      "reason": "relatório imprimível herdado, sem tokens",
      "authorized_by": "dono",
      "review_date": "2027-01-31"
    }
  ]
}
```

**As chaves desse arquivo são nível de dados e não se traduzem** (D-051, D-075): vão em inglês, em ASCII puro, com o nome exato que o dado declara —as de primeiro nível, as do registro de desligamento (`gates/schema.json#project_config`) e os identificadores de limiar (`gates/adapters.json`)— e **idênticas nos oito idiomas**. No idioma do leitor vão os **valores** que uma pessoa escreve: o motivo de um desligamento, por exemplo. Escreveu-se medido em 2026-10-29: até esse dia o exemplo levava as chaves traduzidas —quatro vocabulários distintos nos oito idiomas e oitenta e sete nomes para vinte e quatro casas— e um desligamento escrito como o exemplo ensinava passava pela própria comporta do método **em verde**, com a regra desligada e o registro de quatro campos de D-046 sem ser olhado, porque a comporta lê `switched_off` e o exemplo dizia `exceptions`. `build/claves_configuracion.mjs` agora o exige.

As nove chaves de dentro de `measured_by` são as únicas **ilustrativas**, e isso é uma decisão e não um descuido: o método **não abrange com que se mede cada regra**, o que fica a critério de quem mede (decisão do dono, 2026-10-29). E `end_users_outside_the_organisation` é o limiar da escalada de CQ-18 (D-048, D-076): em `true` a regra bloqueia, em `false` a escalada fica **declinada e registrada**, e sem declarar reporta-se como limiar não declarado —que é «escalada pendente, ninguém olhou» e não o mesmo que tê-la declinado—. Não se usa `real_users` para isso: uma ferramenta interna pode ter duzentos usuários reais e nenhum fora da organização. E `acceptable_data_loss_window` é o limiar de `CQ-22` para o ensaio de destruição e restituição do degrau 20 (D-089): é o período de perda de dados que o proprietário declara aceitável, e **responde-o ele, não o método nem o agente**. O valor do exemplo é ilustrativo como todos os de cima; o que não é ilustrativo é que sem essa resposta a cadência da cópia de segurança não se pode contrastar contra nada —uma cópia por hora, uma por dia e nenhuma são igualmente defensáveis— e a comporta reporta-o como limiar não declarado.

E os quatro últimos são das duas regras da geometria (D-097). `minimum_text_size`, `minimum_tap_target` e `screen_sizes` são os de `CQ-26`: o tamanho mínimo do texto visível, o da área que há que acertar, e as medidas de tela em que a verificação corre — que são além disso o seu denominador, porque uma medida que não se pôde desenhar é vermelha e nunca verde. **Os três declara-os o dono e o método não inventa nenhum**: dependem do meio, da distância a que se lê a tela e de quem a usa, e sem declarar informam-se como limiar não declarado. `layout_proportion` é distinto de todos os de cima e convém dizê-lo: é o único valor desta lista que o anexo **sugere** em vez de perguntar — a proporção áurea na distribuição, com a magnitude de cada elemento segundo a sua importância visual — e publica-se **como sugestão**, que é o que o dono decidiu no dia em que entrou `UX-30`. O projeto pode declarar outra proporção ou nenhuma, e afastar-se da sugerida não é um achado.

E `accepted_licences` é o limiar de `CQ-27` (D-101): a lista de licenças que o projeto aceita para o que arrasta. **Declara-a o dono e o método não declara nenhuma**, e não é prudência: que licença é aceitável depende de como se distribui o produto —um sistema que corre no servidor do seu dono e um que se entrega para que o cliente o instale não têm a mesma lista— e como se distribui é do projeto. As três do exemplo são ilustrativas como todas as de cima. Sem declarar informa-se como limiar não declarado, que é «ninguém olhou as licenças» e não o mesmo que não ter arrastado nenhuma de fora da lista.

`communication_depth` é o parâmetro de UX-28 e toma um de três valores -- `beginner`, `decision_maker`, `technical`. Se o projeto não o declara, o agente usa `decision_maker` e diz isso: o default declara-se, não se adivinha.

`coverage_depth` é o parâmetro de UX-31 e toma um de três —`demo`, `production`, `enterprise`—: até onde tem de chegar a cobertura de casos. É o único parâmetro desta lista que **não tem valor por omissão**, e é deliberado: `communication_depth` é uma preferência de estilo e o método pode escolher pelo dono sem dano, e o nível de cobertura é o **alcance do que se vai construir**, que não se adivinha. Sem declarar informa-se como não declarado e o agente pergunta-o antes de enumerar; o que o nível muda é quanta casuística entra, nunca se os casos se enumeram.

Os dois zeros são deliberados e são a parte que importa: a cobertura mínima a fixa a catraca com o medido, e o objetivo de mutação o fixa o dono quando o projeto tem usuários. Se estão em zero e ninguém os declarou, a comporta o reporta como limiar não declarado em vez de inventá-lo.

## 8. As duas peças, na forma que o método usa

**Qualidade de código.**

> Set up and maintain the code-quality gate for this project, configured for its frontend family. The core rules are the same in every project; what changes is how each one is measured and at which threshold. Install one formatter and one linter with a single shared configuration; enforce size limits per file and per function, complexity per function, duplication, dead code, declared-and-used dependencies, type checking where the language allows it, coverage with a ratchet, and secret scanning. Where the project has real users, add mutation testing scoped to the changed lines and record the score per block. Then extend the gate to the frontend itself: no business rule inside a screen, one typed client for every server call, one home for shared state, no user-visible string outside the translation catalogue, a stable identifier and role on every interactive element, styling only through tokens, and automatic basic accessibility checks. Every rule has a stable id, a severity (blocks, warns, records) and a named verifier. Thresholds and exceptions are declared by the owner in one configuration file; a rule switched off without a written exception is a gate failure, not a decision. Report the result per rule in `docs/CODE_QUALITY.md`, not as a single number.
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
> Monte e mantenha a comporta de qualidade de código do projeto, configurada para a sua família de frontend. As regras do núcleo são as mesmas em todo projeto; o que muda é com o que se mede cada uma e com qual limiar. Instale um único formatador e um único linter com configuração compartilhada; faça cumprir limites de tamanho por arquivo e por função, complexidade por função, duplicação, código morto, dependências declaradas e usadas, verificação de tipos onde a linguagem permitir, cobertura com catraca e varredura de segredos. Onde o projeto tiver usuários reais, agregue testes de mutação restritos às linhas mudadas e registre o escore por bloco. Depois estenda a comporta ao front: nenhuma regra de negocio dentro de uma tela, um único cliente tipado para toda chamada ao servidor, um só lugar para o estado compartilhado, nenhum texto visível fora do catálogo de traduções, identificador estável e papel em todo elemento interativo, estilos só por tokens e verificação automática de acessibilidade básica. Cada regra tem identificador estável, severidade (bloqueia, avisa, registra) e verificador nomeado. Os limiares e as exceções os declara o dono em um arquivo de configuração; uma regra apagada sem exceção escrita é um fracasso da comporta, não uma decisão. Reporte o resultado por regra em `docs/CODE_QUALITY.md`, não como um número único.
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

**Usabilidade.**

> Build the usability criteria for this project before writing the first screen, and enforce them where the method already has hooks. Group functionality by what the person came to do, never by the internal module or the data entity: every menu group is named with a user job in the project glossary, every functionality has exactly one canonical home, no functionality is orphaned, and every group is reachable in no more than three steps from the entry screen. Then declare accessibility in one matrix and derive everything from it: each functionality lists the profiles that have it, each functionality has at least one profile, each profile has at least one functionality and its own entry point, the navigation is generated from the matrix instead of written by hand, and every route checks the permission on the server because hiding an entry is not protecting it. Verify the matrix per profile with an end-to-end check that compares what is reachable with the matrix row: neither less nor more. Require the four states on every list (with data, empty, loading, error), a visible working indicator with the option to cancel long operations, an error message that says what happened and what to do without losing entered data, a primary action per screen, confirmation or undo for destructive actions, and a form that keeps what was typed. Run each manual test case once per affected profile, run the first-click check at the close of every block, and require a real screenshot of the test environment on every item that touches a screen. Record the result per rule, with owner-declared exceptions, in `docs/USABILITY.md`, and keep the matrix in `docs/PROFILE_MATRIX.md` as the single source of truth.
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
> Monte os critérios de usabilidade do projeto antes de escrever a primeira tela, e faça-os cumprir onde o método já tem enganches. Agrupe as funcionalidades pelo que a pessoa veio fazer, nunca pelo módulo interno nem pela entidade de dados: cada grupo do menu se nomeia com um trabalho do usuário no glossário do projeto, cada funcionalidade tem exatamente uma casa canônica, nenhuma fica órfã e todo grupo se alcanca em no máximo três passos desde a tela de entrada. Depois declare a acessibilidade em uma única matriz e derive tudo dela: cada funcionalidade enumera que perfis a tem, cada funcionalidade tem ao menos um perfil, cada perfil tem ao menos uma funcionalidade e um ponto de entrada próprio, a navegação se gera desde a matriz em vez de se escrever a mão, e toda rota verifica a permissão do lado do servidor porque esconder uma entrada não é protegê-la. Verifique a matriz por perfil com um teste ponta a ponta que compare o alcançável contra a linha da matriz: nem menos nem mais. Exija os quatro estados em toda lista (com dados, vazia, carregando, com erro), um indicador visível de trabalho em curso com opção de cancelar o longo, uma mensagem de erro que diga o que passou e o que fazer sem perder o carregado, uma ação principal por tela, confirmação ou desfazer nas ações destrutivas e um formulário que conserve o escrito. Rode cada caso de teste manual uma vez por perfil afetado, rode o teste do primeiro clique no fechamento de cada bloco e exija uma captura real do ambiente de teste em todo pendente que toque uma tela. Registre o resultado por regra, com as exceções declaradas pelo dono, em `docs/USABILITY.md`, e mantenha a matriz em `docs/PROFILE_MATRIX.md` como fonte única de verdade.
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

## 9. O que esta proposta não faz

- **Não agrega um passo.** São regras transversais — de qualidade de código e de usabilidade —, não uma etapa nova. Penduram-se nos passos que já existem. **Quantas são não o diz esta prosa: declara-o o dado publicado** (`heuristics.counts`), que é a única cópia que não vence (D-090).
- **Não inventa um escore.** Um número de "usabilidade 78" não diz o que arrumar e se otimiza na direção errada. Se reporta por regra. A seção 12 propõe duas cifras derivadas, mas são uma contagem de regras com o seu assento - não uma nota de qualidade nem de usabilidade - e não autorizam fechar nada.
- **Não substitui o dono.** O teste do primeiro clique, a captura e o teste de tarefa continuam sendo humanos: são o único instrumento que distingue "funciona" de "serve".
- **Não traz limiares de fabrica.** Os do adaptador são um ponto de partida declarado; o projeto que não declare os seus os herda e fica registrado como tal.
- **Não promete que a comporta detecte o mau agrupamento.** Uma máquina pode verificar que não haja duplicação nem órfãs; se o grupo se chama "Gestão", tem que ver uma pessoa.

## 10. As decisões: o que ficou resolvido e o que falta

### Resolvidas

| # | Decisão | Registro |
|---|---|---|
| 1 | **Transversal ao Loop de Construção, não passo próprio.** Não se renumera a escada, não se altera a contagem de passos e o anexo não herda a obrigação de traduzir um contrato de passo. | D-043 |
| 2 | **Uma fonte canônica com cinco âncoras e duas entradas prévias,** em vez de copiar as quarenta e cinco regras dentro dos oito prompts do loop. | D-044 |
| 3 | **Dois interruptores independentes** (qualidade e usabilidade), três estados por regra (bloqueia, avisa, apagada), adaptador por família de frontend, limiares e exceções declarados pelo dono. | D-045 |
| 4 | **Disciplina do interruptor:** vive na configuração do projeto e não no prompt; apagar só vale como decisão registrada com motivo, autor e data de revisão; o apagado é observável no reporte; e o interruptor se testa acendendo e apagando. | D-046 |
| 5 | **Severidades iniciais, fixadas regra por regra:** em qualidade bloqueiam catorze (CQ-01 a CQ-06, CQ-08, CQ-11 a CQ-17), CQ-09 bloqueia onde há usuários reais, e avisam três (CQ-07, CQ-10, CQ-18). Em usabilidade bloqueiam onze (UX-02, UX-03, UX-08 a UX-12, UX-15, UX-16, UX-22, UX-27), UX-06 só registra e o resto avisa. Nem "tudo bloqueia" - o projeto não arranca - nem "tudo avisa" - a heurística é um adorno. | D-048 |
| 6 | **A acessibilidade arranca avisando e escala a bloqueante por declaração do dono** quando o produto tem usuários finais fora da organização. O default não se inventa: a escalada se declara, com o mesmo mecanismo que qualquer limiar (D-045). | D-048 |
| 7 | **A forma da pergunta é uma regra com identificador (UX-28), e entra nos prompts.** O método ordenava perguntar vinte e duas vezes e nunca dizia como; a forma são quatro partes em ordem e um nível de profundidade declarado pelo projeto. É a exceção escrita a D-044, acotada e argumentada na seção 6. | D-070 |

### Fechado em D-048, e as duas correções que arrasta

As duas perguntas que travavam a escrita dos prompts já estão respondidas: a 1 ficou na linha 5 e a 2 na linha 6. Mas a recomendação que se aprovou tinha dois erros de fato, e ficam escritos aqui para que não voltem:

1. **O defeito da contagem.** Onde este anexo dizia "vinte e sete regras" o número correto é **quarenta e cinco**: 18 de qualidade (CQ-01 a CQ-18) e 27 de usabilidade (UX-01 a UX-27). A cifra velha vinha de um rascunho que só contava a metade. Corrigido nas seções 6 e 9 e anotado em D-048; o texto de D-044 se conserva tal como se escreveu, porque uma decisão é um registro e não se reescreve.
2. **O formatador, o linter, o tamanho e a complexidade não se afrouxam.** Uma versão anterior desta recomendação os mandava a "avisa" para não travar projetos com dívida herdada. Não pode ser: o passo 9 já os bloqueia hoje, e esta extensão o estende, não o substitui. A dívida herdada se resolve com exceção declarada - com motivo e data de revisão - ou com a linha de base da catraca, não baixando a severidade da regra.

**E desde 2026-11-08 são cinquenta e três.** CQ-25 entrou com D-095 e a conta passou a 25 de qualidade e 28 de usabilidade; é a sétima regra com **faces**, e a primeira que não sai de um sistema construído com o método mas de duas roturas do site onde o método se publica.

**E desde 2026-11-28 são cinquenta e quatro.** UX-29 entrou com D-096 e a conta passou a 25 de qualidade e 29 de usabilidade; é a oitava regra com **faces** — cinco —, a segunda da família B6, e a primeira que não sai de um sistema nem de uma rotura mas de contrastar o método contra um conjunto de regras de fora que o dono trouxe.

**E desde 2026-11-29 são cinquenta e sete.** UX-31 entrou com D-099 e a conta passou a 26 de qualidade e 31 de usabilidade; é a décima primeira regra com **faces** —oito, as mais de qualquer regra do anexo—, a terceira da família B6, e a primeira cujas faces o dono ditou uma por uma na mesma conversa em que pediu a regra.

**E desde 2026-11-29, no segundo lote do mesmo dia, são cinquenta e oito.** CQ-27 entrou com D-101 e a conta passou a 27 de qualidade e 31 de usabilidade; é a décima segunda regra com **faces** —cinco—, a primeira da família Licenciamento, e a primeira que entra por uma distância do método consigo mesmo: o que este repositório já fazia sobre si e não pedia aos seus leitores.

**E desde 2026-11-29, no terceiro lote do mesmo dia, são sessenta.** CQ-28 e CQ-29 entraram com D-102 e a conta passou a 29 de qualidade e 31 de usabilidade; são as duas primeiras da família Especificação, CQ-28 é a regra com mais **faces** da Parte A — seis — e CQ-29 é a primeira da Parte A que fica **fora da percentagem** do painel, porque o que ela julga não o pode olhar nenhuma comprovação.

**E desde 2026-11-30, no terceiro lote do mesmo dia, são sessenta e três.** CQ-32 entrou com D-110 e a conta passou a 32 de qualidade e 31 de usabilidade; é a primeira da família Cifra medida e a terceira regra da Parte A que bloqueia com **vermelho humano**, porque nenhuma comprovação pode percorrer a prosa de um projeto à procura de cifras.

**E desde 2026-11-30, no segundo lote do mesmo dia, são sessenta e duas.** CQ-31 entrou com D-109 e a conta passou a 31 de qualidade e 31 de usabilidade; é a primeira da família Risco aceito e a primeira regra do método que governa o que acontece **depois** de uma decisão do dono, em vez do que o sistema tem que cumprir.

**E desde 2026-11-30 são sessenta e uma.** CQ-30 entrou com D-105 e a conta passou a 30 de qualidade e 31 de usabilidade; é a primeira da família Correspondência, a segunda da Parte A que fica **fora da percentagem** do painel, e a primeira regra do método que não governa o que o sistema tem de cumprir mas **como constrói o agente** o que outro documento já declarou.

**E desde 2026-11-28, no segundo lote do mesmo dia, são cinquenta e seis.** CQ-26 e UX-30 entraram com D-097 e a conta passou a 26 de qualidade e 30 de usabilidade; são a nona e a décima regra com **faces** — quatro cada uma —, a primeira da família Geometria, e as duas primeiras que entram **a par**: uma mecânica que bloqueia e uma declarada que avisa, porque separar o que se mede do que se julga é o que tornou possíveis as duas.

**E desde 2026-11-07 são cinquenta e duas.** CQ-22, CQ-23 e CQ-24 entraram com D-089 e a conta passou a 24 de qualidade e 28 de usabilidade; são a quarta, a quinta e a sexta regra com **faces**, e na mesma mudança CQ-21 recebeu a sua quarta face, que é a primeira vez que uma regra publicada ganha uma face depois de ter entrado.

**E desde 2026-11-03 são quarenta e nove.** CQ-21 entrou com D-087 e a conta passou a 21 de qualidade e 28 de usabilidade; é a terceira regra com **faces** e a primeira que entra com o limite do que pode verificar escrito na sua própria seção.

**E desde 2026-11-01 são quarenta e oito.** CQ-19 e CQ-20 entraram com D-078 e a conta passou a 20 de qualidade e 28 de usabilidade; são as duas primeiras regras com **faces**, que é a forma que a seção 2 descreve.

**E desde 2026-10-27 são quarenta e seis.** UX-28 entrou com D-070 e a conta passou a 18 de qualidade e 28 de usabilidade. A nota de cima conserva-se tal como foi escrita, porque uma correção também é um registro; o que muda com uma regra nova é a conta, não a história da conta.

É uma limitação declarada, porque é a única de sua classe: **CQ-12 e CQ-14 bloqueiam com vermelho humano.** Nenhuma ferramenta prova que uma tela não decide regras de negocio. Se verificam no fechamento do pendente, com o caso manual na frente e o mesmo critério que UX-22 e UX-27; se o projeto não consegue sustentar esse fechamento, baixam a AVISA por decisão registrada. Uma regra que bloqueia e que ninguém verifica e pior que uma regra que avisa.

### Calendário, não decisão

**A tradução.** Feita: o anexo existe nos oito idiomas e os seus dois prompts fazem parte da API de prompts, idênticos em ingles nas oito versões (D-043 o exige e `build/prompts.mjs` o faz cumprir). O texto em castelhano continua sendo o canônico: se alguma vez uma tradução e o castelhano discordarem, ganha o castelhano e a tradução se corrige na mesma mudança.

**E o que essa precedência não diz, escrito desde D-120 porque o dono o pediu: o que acontece quando a fonte se equivoca.** A regra de precedência não se suspende, então propaga o erro, e uma tradução que estava certa fica registrada como a desviada. Há dois casos medidos, os dois neste repositório e os dois encontrados por uma pessoa lendo: `README.md` não listava este anexo na sua tabela e as sete traduções o listavam (D-061); e a ficha do glossário levava uma contagem de regras já vencida em seis dos oito idiomas, e os dois que a tinham **certa** eram o francês e o italiano, com o castelhano — que manda — errado. Então, de agora em diante: **uma divergência entre o castelhano e uma tradução é um achado, e o achado não presume qual dos dois lados está errado.** A precedência fica — sem ela há oito fontes —; o que muda é que a divergência se detecta nas duas direções e o dono a resolve, que é a forma que D-072 já escolheu para o vocabulário da página inicial. Quem olha é `build/simetria_entre_idiomas.mjs`, com o seu universo escrito no cabeçalho: os cabeçalhos, as linhas de tabela e o conjunto de documentos do método que cada versão nomeia. E o que nenhuma comprovação pode fazer, dito aqui e não quando falhar: verificar que um parágrafo diga o mesmo nos oito idiomas. Isso julga uma pessoa lendo.

## 11. Como se comprova que a comporta vigia

Uma heurística que não muda nada quando se acende ou se apaga não é uma comporta, é decoração. A prova de aceitação da implementação (PND-002) é um projeto fixture com violações deliberadas de cada família:

| Cenário | Resultado exigido |
|---|---|
| Qualidade acesa, com violação | Vermelho, nomeando a regra e o arquivo onde está a violação. |
| Qualidade apagada **com registro** | Verde, e o reporte **diz** que está apagada, desde quando e quem a autorizou. |
| Qualidade apagada **sem registro** | Vermelho. Apagar sem motivo escrito é um fracasso, não uma ausência de regra. |
| Usabilidade acesa, com perfil que alcanca a mais | Vermelho em UX-12, com o perfil e a funcionalidade nomeados. |
| Usabilidade acesa, com funcionalidade sem linha na matriz | Vermelho em UX-08 ao fechar o pendente (UX-16). |
| Os dois grupos apagados | Verde nos dois, com as duas linhas de apagado no reporte. |
| Se planta uma violação de uma regra que **avisa** | Verde, e se abre um pendente que nomeia a regra e o arquivo: avisar não é aprovar. |
| Se planta uma violação de uma regra que **bloqueia** | Vermelho, com regra, arquivo e remédio nomeados. E não há painel: a média não fecha blocos. |
| Painel: se apaga uma regra **com registro** | O cumprimento pode subir, mas a **cobertura da comporta baixa** e a cifra se pública com o assento que o explica. Com uma única cifra este cenário passaria inadvertido; e a prova de que as duas cifras existem por um motivo (D-047). |
| Painel: duas corridas com regulamentos distintos | As duas cifras se mostram com a sua impressão digital (versão do catálogo, regras ativas e apagadas, adaptador, versões de ferramentas) e **não se grafam como uma série contínua**: são duas medidas distintas e dizê-lo é parte do resultado. |
| Painel: regulamento inválido (regra apagada sem registro) | Não emite cifras. A saída é vermelho, não um painel com um asterisco. |
| Painel: cumprimento alto com uma regra que bloqueia em vermelho | O bloco **não fecha**. O painel faz média; o verde o decide cada regra, uma por uma. |
| Painel: melhora a porcentagem por tocar só o automático | A porcentagem sobe e a linha de verificação humana não se move; se reporta a parte e o reporte não soma as duas coisas em um número único. |

O que se olha não é só a cor: se olha que as duas linhas de apagado **existam** no reporte. Um resultado verde sem essa linha é o único fracasso que esta prova não pode detectar sozinha por cor, e por isso se verifica lendo a saída.

## 12. O painel de cumprimento (DECIDIDO: duas cifras, D-047)

**Estado.** Decidido em 2026-10-22 em D-047: o painel vai com duas cifras, com a impressão digital do regulamento, com catraca, com o humano fora da porcentagem e com o assento obrigatório. Não autoriza fechar blocos. O que segue é a especificação que a implementação (PND-002) tem que cumprir.

**O que é.** Um derivado determinista do resultado por regra que a comporta já emitiu. Não mede nada novo nem julga nada novo: conta. Se o painel pudesse mudar o veredito de uma regra haveria duas fontes de verdade para o mesmo, que é exatamente o que o anexo combate em UX-10 (a navegação se deriva da matriz) e em CQ-14 (um único lugar para o estado).

**O que não é.** Não é um critério de aceitação. Nenhuma cifra autoriza fechar um bloco: o verde ou o vermelho o decide cada regra que bloqueia, uma por uma. O painel descreve a tendência e aponta o que olhar. Se começa a se usar como limiar de fechamento, deixou de servir, porque o caminho mais curto para subir um número é apagar regras.

**Duas cifras, nunca uma.**

| Cifra | Formula | O que mede | Como se move |
|---|---|---|---|
| **Cumprimento** | regras que passam / regras ativas | quão limpo está o que se está olhando | sobe quando se arruma |
| **Cobertura da comporta** | regras ativas / regras declaradas no catálogo | quanto do anexo está realmente olhando | baixa quando se apaga uma regra |

A razão de que sejam duas: apagar uma regra **sobe** o cumprimento e **baixa** a cobertura. Com uma única cifra apagar é grátis e o painel premia a cegueira. Com duas cifras que se movem em direções opostas, o atalho desaparece: para mostrar um painel melhor tem que se arrumar código, não apagar regras. E a cobertura não se pode subir sem medir.

**A impressão digital do regulamento.** Cada registro guarda com que medida se calculou: versão do catálogo, regras ativas e apagadas, adaptador de frontend e versões das ferramentas. Sem isso, um 82 de ontem e um 91 de hoje não são a mesma medida ainda que se escrevam igual: são dois regulamentos distintos e a série é falsa. Duas cifras sem impressão digital produzem uma ilusão de progresso, que é pior que não ter painel. Se a impressão digital muda, o registro se marca como **não comparável** ou o histórico se recalcula com a medida vigente; nunca se grafa junto sem dizê-lo.

**Catraca.** O cumprimento não baixa de um bloco ao seguinte sem uma decisão registrada que o explique. É o mesmo mecanismo que a cobertura de testes já tem em CQ-08: o número de hoje é o piso de amanhã. Baixar não está proibido; baixar sem registro, sim.

**O que não entra na conta.** O que só pode julgar uma pessoa - o teste do primeiro clique (UX-07), o teste de tarefa (UX-06), a captura (UX-27), a constância escrita do olhar (UX-30), UX-28, UX-29, a cobertura do que se propõe (UX-31), a cobertura da especificação (CQ-29), a correspondência entre o construído e o declarado (CQ-30) e todos os casos manuais - se registra como passado ou falhado, por bloco, com nome e data, e se reporta a parte como cobertura de verificação humana. Não entra na porcentagem de cumprimento. Se se misturam, o resultado é um número que é sessenta por cento medição e quarenta por cento opinião, e ninguém pode dizer qual é qual. Por isso a seção 9 segue valendo: o painel não inventa uma nota de usabilidade, conta regras.

**Como se falsifica.** Amplia a prova de aceitação da seção 11:

| Cenário | Resultado exigido |
|---|---|
| Se planta uma violação de uma regra que bloqueia | O cumprimento baixa em exatamente uma regra sobre as ativas, e aparece o vermelho com a regra nomeada. |
| Se apaga uma regra com registro | O cumprimento pode subir; a cobertura baixa em uma regra sobre as declaradas; o reporte nomeia a regra, o motivo e a data de revisão. |
| Se apaga sem registro | Vermelho, e não se emite painel: um regulamento inválido não produz cifras. |
| Mesma árvore e mesma configuração, duas corridas | A mesma cifra, idêntica. |
| Muda a configuração entre dois blocos | Os dois registros ficam marcados como não comparáveis, ou o histórico se recalcula com a medida vigente. |
| O painel se usa como critério de fechamento | Uso indevido, não cenário válido: o verde o decide a regra, não a média. |

**Onde aparece.** No reporte honesto do passo 12 (âncora 5), e nesta ordem: primeiro o veredito binário da comporta, depois as duas cifras, depois o que está apagado e até quando, depois o movimento contra o bloco anterior com a sua causa nomeada. Sempre com o assento: *baixou quatro pontos: CQ-15, três cadeias fora do catálogo na tela de cobrança*. Uma cifra sem assento é ruído; o assento é o que a torna acionável para um dono que não lê código.

**Risco declarado.** O painel vai ser lido pelo dono, que não lê código, e por isso vai querer que suba. O número se converte no objetivo, e o objetivo desloca o propósito. As defesas são as de cima, e são cinco: duas cifras que se contradizem ao apagar, a impressão digital que impede comparar medidas distintas, a catraca que não deixa baixar sem registro, o humano fora da porcentagem e o assento obrigatório, com a comporta que não se negocia por média. Se alguma das cinco cai, o painel se apaga: um painel mal usado faz mais dano que não te-lo.

## 13. Registro

Toda decisão deste anexo fica em `docs/DECISIONES.md` com data, autor, citação textual e arquivos de impacto: D-043 (forma), D-044 (mecanismo), D-045 (interruptores), D-046 (disciplina do interruptor), D-047 (o painel com duas cifras) e D-048 (severidades iniciais e o peso da acessibilidade). A implementação e os seus critérios de aceitação vivem em PND-002; a tradução e a indexação, em PND-003.

Não fica nenhuma decisão aberta: a forma (D-043 e D-044), os interruptores (D-045 e D-046), o painel (D-047) e as severidades iniciais com o peso da acessibilidade (D-048) estão decididas. O texto viaja nos oito idiomas e faz parte da API de prompts, o que fecha o único item que ficava no calendário.
