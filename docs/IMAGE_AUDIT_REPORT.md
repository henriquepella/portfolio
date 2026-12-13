# Auditoria, curadoria e limpeza das imagens

Data: 11/12/2026. Branch: `redesign/v2`. A `main` não foi alterada.

## Resumo

| Item | Valor |
|---|---|
| Imagens rasterizadas em `public/` no início | 96 (31,0 MB). 94 em `public/projects/` (30,85 MB), mais `avatar.jpg` e `timeline/lassen-diploma.jpg` |
| Analisadas visualmente | 96, em folhas de contato por pasta e recortes ampliados onde havia texto pequeno ou dado pessoal |
| Selecionadas para o site | 39 imagens de projeto (6 capas e 33 de galeria). `avatar.jpg` e o diploma continuam como estavam |
| Descartadas | 55 imagens (36 capturas novas e as 19 antigas que estavam no git) |
| Arquivos removidos de `public/projects/` | 93 originais. As 39 selecionadas voltaram como versões otimizadas, com nome novo |
| Duplicatas exatas | 0 (hash SHA-1) |
| Quase duplicatas | 8 pares pelo hash perceptual (dHash ≤ 6) e mais variantes vistas a olho, como o mesmo layout em tema claro e escuro: 18 variantes removidas. Outras 13 eram versões antigas de telas que ganharam captura nova |
| Otimizadas | 39: redimensionadas, recomprimidas e com nome semântico. 4 também anonimizadas e 1 com margem ajustada |
| Tamanho de `public/projects/` antes → depois | 30,85 MB (94 arquivos) → 3,80 MB (39 arquivos) |
| Espaço economizado | 27,05 MB (−88 %). Só nas 39 selecionadas: 15,8 MB → 3,8 MB |
| Peso das imagens versionadas no git | 2,11 MB (19 arquivos no último commit) → 3,80 MB (39 arquivos). O site ganha 20 imagens reais e o repositório cresce 1,7 MB |
| Backup local | `C:\Users\henri\Downloads\portfolio-main\image-backup-2026-12-11\projects\`, fora do repositório e fora de `public/`. São os 94 arquivos originais, intactos, inclusive os selecionados |

## Como as imagens foram tratadas

- **Formato.** As imagens da galeria são WebP com qualidade 86. As capas são JPEG com qualidade 88, mozjpeg e croma 4:4:4. A capa também é a imagem de Open Graph do estudo de caso, e o LinkedIn não exibe WebP de forma confiável. No navegador, o `next/image` entrega AVIF ou WebP em qualquer caso (`images.formats` em `next.config.ts`).
- **Resolução.** As capturas vinham em 2× (2880 × 1800 e 2560 × 1600). Foram reduzidas para no máximo 1920 de largura e 1800 de altura, sem ampliar as que já eram menores. Três exceções:
  - o dashboard completo do Fluxo, uma página inteira, vai até 2100 de altura;
  - o relatório PDF do projeto geoespacial tem quatro páginas lado a lado e vai até 2560 de largura, para o texto continuar legível no lightbox;
  - as telas de celular ficaram com cerca de 830 × 1800.
- **Proporção.** Foi mantida em todas as imagens, com uma exceção: a capa do Registro de Riscos (quatro celulares, 2:1) é mais larga que a moldura da capa e perdia o último celular. Ela ganhou faixas acima e abaixo na cor do próprio fundo (rgb 236, 253, 240) até chegar a 16:10. Nenhum elemento novo foi desenhado.
- **Bordas.** Nenhuma das capturas novas tinha barra de navegador, barra de status ou borda embutida. Não houve recorte.
- **Anonimização.** O cabeçalho do Fut360 mostrava o nome de um colega de turma e o avatar com a inicial dele.
  - Nas quatro telas em que aparecem (`cover.jpg`, `athletes.webp`, `calendar.webp`, `finances.webp`), o script localiza os pixels do nome e do avatar e pinta a área com a cor do cabeçalho (rgb 10, 25, 47). Fica só o ícone de sair.
  - Em `athlete-performance.webp` a página está rolada e o cabeçalho não aparece, então não houve pintura.
  - A tela "dashboard completo", com o rodapé que lista os integrantes e os RAs, foi descartada.
- **Conferência de dados pessoais nas demais.**
  - Aurora: dados sintéticos de empresa fictícia, e-mails `@aurora.example`.
  - Projeto geoespacial: base de demonstração `demo_soil.xlsx`, "Fazenda Modelo", e responsável técnico como texto de exemplo.
  - Fluxo: o nome do próprio Henrique na barra lateral.
  - Registro de Riscos: as coordenadas apontam para a região do campus I da PUC-Campinas, e o único e-mail visível (`henrique@exemplo.com`) estava em uma tela descartada.
  - Biblioteca: membros e funcionários de exemplo do seed. A tela com os hashes BCrypt foi descartada.
  - Fut360: os atletas são nomes genéricos de seed.
- **Conteúdo.** Nenhuma interface foi alterada além da pintura do nome do colega. Nenhuma imagem foi gerada ou completada por IA.

Script de processamento: lê do backup, aplica as etapas acima e grava em `public/projects/`. Ficou fora do repositório, porque é uma operação única.

## Seleção por projeto

As pastas seguem o slug do projeto. A exceção é `biblioteca/`, que já existia com esse nome. `riscos/` virou `registro-riscos/`, e `rpg/` saiu. Em cada tabela, a primeira linha é a capa e as demais aparecem na galeria, nessa ordem.

### Assistente Aurora (novo, no lugar do RPG Adventure): 8

| Arquivo | Origem | Por que entrou |
|---|---|---|
| `aurora/cover.jpg` | 07, orquestrador com roteamento automático | Mostra o projeto inteiro numa tela: a pergunta, o encaminhamento ao agente com a confiança, a resposta, o critério do cálculo e as fontes |
| `agent-selection.webp` | 01, tela inicial | Apresenta os três agentes |
| `guided-questions.webp` | 02, agente financeiro com sugestões | Mostra o menu de perguntas sugeridas e a conversa guiada |
| `financial-agent-sources.webp` | 03, resposta com fontes | Mostra as fontes abertas (CSV e JSON) |
| `internal-information-agent.webp` | 04, informações internas | Mostra citações de documentos de política |
| `ombudsman-agent.webp` | 06, ouvidoria | Mostra o agente dizendo o que não pode fazer |
| `sensitive-request-refusal.webp` | 08, recusa de pedido sensível | Mostra a recusa de credenciais |
| `mobile-clarification.webp` | 10, resposta no celular | Mostra o pedido de esclarecimento com opções e a versão para celular |

A sequência conta a história: escolher → perguntar → ver a fonte → outros domínios → limites → celular.

### Projeto geoespacial: 10

| Arquivo | Origem |
|---|---|
| `geoespacial/cover.jpg` | 12, painel de resultados (tema escuro) |
| `column-mapping.webp` | 03, confirmar colunas |
| `data-diagnostics.webp` | 04, diagnóstico da base |
| `analysis-pipeline.webp` | 05, executar análise |
| `kriging-maps.webp` | 06, krigagem: variograma e mapa |
| `moran-scatter.webp` | 08, diagrama de dispersão de Moran |
| `method-comparison.webp` | 09, comparação de métodos |
| `external-drift-kriging-map.webp` | 15, mapa final da krigagem com deriva externa |
| `lisa-map.webp` | 16, mapa LISA |
| `generated-report.webp` | 17, relatório PDF |

A capa ilustrativa antiga saiu, e a galeria, que estava vazia de propósito, agora mostra o sistema real. Os mapas e o relatório PDF são saídas reais do sistema. A legenda do diagnóstico diz que os dados são a base de demonstração.

### Fluxo: 7

| Arquivo | Origem |
|---|---|
| `fluxo/cover.jpg` | 11, dashboard (escuro) |
| `transactions.webp` | 13, lançamentos (escuro) |
| `new-transaction.webp` | 14, novo lançamento (escuro) |
| `budgets.webp` | 15, orçamentos (escuro) |
| `accounts.webp` | 16, contas (escuro) |
| `dashboard-light.webp` | 02, dashboard completo (claro), que mostra o tema claro e a página inteira |
| `mobile-dashboard.webp` | 18, celular (escuro) |

As capturas novas foram feitas no build de produção. Com isso saem os remendos da V2.2: o recorte da borda e o quadrado sobre o selo "N" do modo dev.

### Fut360: 5

| Arquivo | Origem |
|---|---|
| `fut360/cover.jpg` | 02, dashboard (anonimizada) |
| `athletes.webp` | 04, atletas (anonimizada) |
| `athlete-performance.webp` | 06, desempenho do atleta |
| `calendar.webp` | 07, calendário (anonimizada) |
| `finances.webp` | 08, financeiro (anonimizada) |

### Registro de Riscos: 4

| Arquivo | Origem |
|---|---|
| `registro-riscos/cover.jpg` | 00, visão geral com quatro telas (margem ajustada para 16:10) |
| `risk-report.webp` | 05, registro de risco preenchido |
| `history.webp` | 07, histórico |
| `risk-details.webp` | 08, detalhes do risco |

### Sistema de Biblioteca: 5

| Arquivo | Origem |
|---|---|
| `biblioteca/cover.jpg` | 07, JShell executando as classes do modelo: permissões, multa e regra de estoque |
| `class-diagram.webp` | 01, diagrama de classes |
| `database-model.webp` | 02, modelo do banco |
| `catalog-and-loans.webp` | 05, consultas ao acervo e aos empréstimos |
| `loan-and-fine-code.webp` | 09, código de atraso e multa |

A capa deixou de ser a ilustração de código e virou a saída real das classes em execução, por isso não leva mais o rótulo "Ilustração". O diagrama de classes e o modelo do banco são diagramas, e a legenda diz isso.

### DemandaTrack: 0

Não há capturas. O card e o estudo de caso continuam com o diagrama de arquitetura.

## O que saiu e por quê (55)

| Projeto | Arquivo | Motivo |
|---|---|---|
| Aurora | 05, agente de ouvidoria com sugestões | Mesmo layout do menu de sugestões (02), com outro agente |
| Aurora | 09, início no celular | Repete a tela inicial (01). A versão de celular escolhida (10) mostra mais |
| Geoespacial | 01, lista de projetos | Lista com um item, sem informação |
| Geoespacial | 02, painel (claro) | Mesmo conteúdo da capa escura (12) |
| Geoespacial | 07, mapas de deriva externa | Mesma tela de 06 para outro método. O mapa final (15) mostra o resultado em tamanho legível |
| Geoespacial | 10, galeria de mapas | Miniaturas de mapas que já aparecem grandes (15, 16) |
| Geoespacial | 11, ESDA univariada | Estatística básica, menos representativa que Moran e LISA |
| Geoespacial | 13, krigagem (escuro) | Versão escura de 06 |
| Geoespacial | 14, mapa de krigagem ordinária | Quase idêntico ao 15 pelo hash perceptual. O 15 é o método vencedor |
| Geoespacial | `cover.jpg` antigo | Ilustração abstrata, substituída por captura real (mesmo nome, conteúdo novo) |
| Fluxo | 01, 03, 04, 05, 06, 07 e 10 (tema claro) | Duplicatas das versões escuras escolhidas. O tema claro aparece no dashboard completo |
| Fluxo | 12, dashboard completo (escuro) | Duplicata do 02, que ficou para mostrar o tema claro |
| Fluxo | 17, categorias (escuro) | Lista simples, pouco valor |
| Fluxo | 08, login, e 09, cadastro | Telas genéricas |
| Fluxo | `cover.png`, `lancamentos.png`, `orcamentos.png`, `categorias.png` | Versões antigas, recortadas e remendadas, substituídas pelas novas |
| Fut360 | 01, login | Tela genérica com foto de fundo e 2,5 MB |
| Fut360 | 03, dashboard completo | O rodapé lista os integrantes com os RAs. O dashboard já é a capa |
| Fut360 | 05, perfil do atleta | Mesmo modal de 06, aba menos informativa |
| Fut360 | 09, folha salarial | Mesma tela de 08, outra aba |
| Fut360 | 10, relatórios | Central de botões de relatório, pouca informação visual |
| Fut360 | 11 e 12, PDFs de relatório | Páginas pequenas de texto simples, pouco legíveis |
| Fut360 | `atletas.png`, `calendario.png`, `dashboard.png`, `financeiro.png`, `relatorios.png` | Versões antigas (já anonimizadas), substituídas pelas novas |
| Riscos | 01, login, e 02, login preenchido | Tela genérica, que já aparece na capa. A 02 mostra um e-mail de exemplo |
| Riscos | 03, cadastro | Formulário genérico |
| Riscos | 04, registro de risco | Versão vazia da 05 |
| Riscos | 06, menu lateral | Menu com dois itens |
| Riscos | `cadastro.png`, `cover.png`, `login.png`, `registro.png` | Versões antigas, substituídas |
| Biblioteca | 03, estrutura do projeto | Árvore de pastas. Mostra só os pacotes `model` e `util` |
| Biblioteca | 04, build com Maven | Log de build, pouco valor visual |
| Biblioteca | 06, funcionários e senhas BCrypt | Exibe hashes de senha, ainda que de usuários de exemplo. O BCrypt já está no texto |
| Biblioteca | 08, código de herança e polimorfismo | Duas janelas lado a lado com texto pequeno demais. A herança aparece no diagrama |
| Biblioteca | `cover.png` antigo | Ilustração de código, substituída por saída real |
| RPG | `combate.png`, `criacao.png`, `gameplay.png`, `inventario.png` | Projeto substituído pelo Assistente Aurora |

Antes de apagar, procurei referências a cada arquivo em `src/`, `tests/`, `docs/` e na configuração. Isso inclui imports, caminhos montados em código, metadados, Open Graph e páginas. A única referência a imagens de projeto é `src/content/projects.ts`. O Open Graph do estudo de caso usa a capa de lá. Não há imports estáticos de imagem nem caminhos montados dinamicamente.

## Código e conteúdo alterados

- `src/content/projects.ts`:
  - capas e galerias novas, com `alt` e `caption` em PT e EN;
  - `illustration: true` saiu do projeto geoespacial e da Biblioteca, porque as capas agora são capturas reais;
  - a entrada do RPG Adventure foi substituída pelo Assistente Aurora, com texto tirado só do README do repositório: problema, solução, funcionalidades, desafios, resultados com os números da avaliação (inclusive o conjunto de validação, que é menor), aprendizados e o link do repositório.
- `src/content/skills.ts`: o Aurora entra em Python, FastAPI, HTML, CSS e JavaScript na visão de tecnologias da home. FastAPI estava sem projeto.
- `tests/logic.spec.ts`: um teste novo falha se sobrar em `public/projects/` um arquivo que nenhum projeto usa. Já existia o teste inverso, que falha se uma referência apontar para um arquivo inexistente.

## Desempenho

- **Peso.** O total em `public/projects/` caiu 88 %. Exemplo do que o navegador recebe: `athletes.webp` sai do otimizador em AVIF com 18,8 KB na largura de 1080 px. O PNG original tinha 396 KB.
- **next/image.** Já estava configurado e continua igual:
  - `fill` dentro de caixas com proporção fixa (`aspect-[16/9]`, `aspect-[16/10]`), o que evita mudança de layout;
  - `sizes` por contexto (card, estudo de caso, galeria, lightbox);
  - `preload` na capa do estudo de caso e nos primeiros cards;
  - galeria com carregamento tardio (padrão);
  - formatos AVIF e WebP.
- **Cache.** `geoespacial/cover.jpg` manteve o nome com conteúdo novo, então o cache do otimizador (`.next/cache/images`) foi apagado antes dos testes.

## Validação

| Verificação | Resultado |
|---|---|
| Referências quebradas | 0. O teste "every referenced image exists in /public" passa |
| Arquivos órfãos | 0. O teste novo "every file in public/projects is used by a project" passa |
| `npm run typecheck` | Sem erros |
| `npm run lint` (ESLint) | Sem erros nem avisos |
| `npm run build` | OK, 30 rotas estáticas. `/pt/projects/aurora-assistente` gerada |
| Playwright (desktop e mobile, 3 workers) | 90 passaram, 1 ignorado (o mesmo de antes). Inclui os estudos de caso com verificação de imagem decodificada, o lightbox, o layout sem overflow no celular e o axe (WCAG 2.2 AA) |
| Imagens quebradas nas páginas | 0, em todos os estudos de caso, na lista de projetos e na home, em 1440 × 900 (escuro, PT) e 390 × 844 (EN) |
| Inspeção visual | Capturas de página inteira dos sete estudos de caso, da lista e da home, mais o projeto geoespacial e o Fut360 no tema claro e o lightbox aberto no Aurora. As galerias aparecem inteiras, sem corte, nos dois temas |
| Rotas antigas | `/pt/projects/rpg-adventure` e `/projects/rpg/*.png` respondem 404 |

## Limitações e pontos para você decidir

- **Histórico do git.** As imagens antigas continuam no histórico, e na `main` até o merge. Isso inclui as versões do Fut360 com o nome do colega, que estão na `main`. O histórico não foi reescrito.
- **Projeto geoespacial: "dados urbanos" × solo.** O texto do site fala em dados urbanos multidimensionais. As capturas mostram o sistema rodando sobre uma base de demonstração de análise de solo. Não mudei o texto, porque é informação profissional: confirme qual descrição vale. As legendas dizem que os dados são de demonstração.
- **Fut360: tecnologia.** O site lista Java, Swing, MySQL e JDBC, mas as capturas mostram uma interface web. A divergência já estava registrada e continua aberta.
- **Biblioteca.** As telas de terminal vêm em janelas compostas, com título descritivo. Tratei como saída real do sistema, como dizem os títulos. Se alguma não for, a capa deve voltar a levar `illustration: true`.
- **Capa do Registro de Riscos no celular.** Abaixo de 640 px, o estudo de caso usa uma moldura 4:3 ancorada à esquerda, e o quarto celular aparece cortado. É o comportamento da moldura em todas as capas largas. A galeria e o lightbox mostram as telas inteiras.
- **Aurora: posição e destaque.** O Aurora ocupa a posição do RPG, a última da lista, e não aparece na home. Se quiser destacá-lo, basta mudar `order` e `featured`.
- **URL antiga do RPG.** Depois do merge, `/projects/rpg-adventure` passa a dar 404. Não criei redirecionamento para o Aurora, porque é outro projeto.
