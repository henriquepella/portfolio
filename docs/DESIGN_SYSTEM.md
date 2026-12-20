# Design system

Direção: minimalismo premium com traço editorial e de produto. A tipografia grande carrega a identidade; a V2.1 acrescentou profundidade contida: superfícies alternadas, uma grade de linhas finas, luz ambiente índigo e uma cor de identidade por projeto. Cor e ornamento continuam raros de propósito. Os tokens ficam em `src/app/globals.css` e viram utilitários do Tailwind (`bg-background`, `text-muted`, `text-h2` etc.).

## Cor

Paleta zinc neutra com um único acento índigo. O tema escuro é o padrão.

| Token | Uso | Escuro | Claro |
|---|---|---|---|
| `background` | Fundo da página | `#09090B` | `#FAFAFA` |
| `subtle` | Superfícies secundárias, hover | `#111113` | `#F4F4F5` |
| `surface` | Superfície elevada | `#18181B` | `#FFFFFF` |
| `border` | Linhas finas | `#27272A` | `#E4E4E7` |
| `border-strong` | Bordas de controles | `#3F3F46` | `#D4D4D8` |
| `foreground` | Texto principal | `#FAFAFA` | `#18181B` |
| `muted` | Texto secundário | `#B1B1BA` | `#46464E` |
| `faint` | Rótulos, metadados | `#8F8F99` | `#62626B` |
| `accent` | Foco, item ativo, o ponto da marca | `#818CF8` | `#4F46E5` |
| `success` | Disponibilidade, "em andamento" | `#4ADE80` | `#15803D` |
| `danger` | Erros de formulário | `#F87171` | `#B91C1C` |

Contraste (sobre `background` / `subtle`), todos AA para texto:

| Token | Escuro | Claro |
|---|---|---|
| foreground | 19.1 / 18.1 | 17.0 / 16.1 |
| muted | 9.3 / 8.9 (8.3 sobre `surface`) | 9.0 / 8.5 (9.3 sobre `surface`) |
| faint | 6.2 / 5.9 (5.5 sobre `surface`) | 5.8 / 5.5 (6.0 sobre `surface`) |
| accent | 6.7 / 6.3 | 6.0 / 5.7 |
| success | 11.4 / 10.8 | 4.8 / 4.6 |
| danger | 7.2 / 6.8 | 6.2 / 5.9 |

Duas mudanças em relação ao briefing, ambas por contraste: `faint` escuro passou de `#71717A` (4.1:1, reprova) para `#85858E` (a V2 usava `#7E7E87`, que caía para 4.4:1 sobre os painéis `surface` da V2.1), e `faint` claro de `#71717A` para `#6E6E77` (o original dava 4.4:1 sobre `subtle`). Na V2.2 `muted` e `faint` subiram nos dois temas para o texto secundário ler melhor sobre os painéis (`faint` escuro `#8F8F99`, claro `#62626B`; `muted` escuro `#B1B1BA`, claro `#46464E`). `border-strong` serve só para bordas e nunca para texto.

Regra do acento: nunca é preenchimento de botão. Aparece no foco, no item de navegação ativo, no hover de títulos de projeto, no ponto final da marca, nos ícones de fatos e da trajetória e como luz ambiente (`--glow`) atrás do retrato, dos blocos de tecnologia e do contato.

### Profundidade (V2.1)

| Token / utilitário | Uso |
|---|---|
| `--grid-line`, `grid-lines` | Grade de linhas finas (56px; 32px nos painéis). Sempre com máscara radial ou linear, nunca chapada |
| `--glow` | Luz índigo difusa: uma fonte por bloco, nunca neon |
| `--frame-shadow` | Sombra de molduras (retrato, capturas, painéis) |
| `project-panel`, `project-dot` | Painel e marcador tingidos com `--project` |
| `spotlight` (V2.2) | Luz que segue o ponteiro dentro do bloco e acende a borda (1px) no hover. Posição em `--spot-x`/`--spot-y`, gravada por `PointerEffects`; só em dispositivos com hover |

Cores de identidade dos projetos (campo `accent` em `src/content/projects.ts`): Fluxo `#10B981` (esmeralda), DemandaTrack `#3B82F6` (azul), Plataforma de Análise Geoespacial e Geoestatística `#8B5CF6` (violeta); os demais têm tons próprios e discretos. São decorativas: nunca usadas em texto.

Superfícies: a home alterna o fundo da página com faixas `subtle` (Projetos e Tecnologias) e fecha com um painel `surface` iluminado (Contato).

## Tipografia

Geist Sans para tudo; Geist Mono só para nomes de tecnologias (linguagens, frameworks), onde a fonte de código tem significado.

| Utilitário | Tamanho | Entrelinha | Tracking | Peso | Uso |
|---|---|---|---|---|---|
| `text-display` | clamp(3.75rem, 9vw + 1.25rem, 9.5rem) | 0.86 | -0.06em | 600 | Nome na home, "404" |
| `text-h1` | clamp(2.5rem, 6vw, 5.5rem) | 0.95 | -0.045em | 600 | Título de página |
| `text-h2` | clamp(2rem, 3.6vw, 3.5rem) | 1.02 | -0.035em | 600 | Seções |
| `text-h3` | clamp(1.375rem, 1.8vw, 1.75rem) | 1.15 | -0.025em | 600 | Títulos de card |
| `text-lead` | clamp(1.125rem, 1.4vw, 1.3125rem) | 1.55 | -0.011em | 400 | Introduções |
| `text-body` | 1rem | 1.65 | 0 | 400 | Texto corrido |
| `text-caption` | 0.875rem | 1.5 | 0 | 400 | Links, botões, notas |
| `text-label` | 0.8125rem | 1.45 | 0 | 400 | Rótulos de metadados |
| `text-tech` | 0.8125rem | 1.6 | 0 | 400 | Listas de tecnologia (mono) |

Títulos terminam com ponto final ("Projetos.", "Sobre."). É o mesmo gesto do nome na home e do monograma. Sem caixa-alta em rótulos.

Linhas de texto ficam abaixo de ~70 caracteres (`max-w-[46ch]` a `max-w-[60ch]`). `body` usa `overflow-wrap: break-word` para que um nome longo em tamanho display quebre em vez de vazar em telas de 320px.

`cn()` (`src/lib/utils.ts`) registra essa escala no `tailwind-merge`. Sem isso, `text-caption` era lido como cor e apagava a cor real do botão.

## Grid e espaçamento

- Container `container-page`: até 85rem (1360px), margem lateral `clamp(1.25rem, 4vw, 3rem)`.
- Grade de 12 colunas a partir de `md` (768px). Padrões recorrentes: hero 7 / 5 (texto e retrato), título 7 / descrição 5, projeto 7 / 5 alternando lados, título fixo 4 / trajetória 7, bento 7·5 / 5·7.
- Ritmo vertical `--section-space` (`clamp(3.5rem, 2rem + 5vw, 6.5rem)`: ~56px no celular, ~70px no tablet, 104px no desktop; utilitário `section-space`) entre seções. Seções seguidas sobre o mesmo fundo dividem o espaço (a segunda só tem padding inferior), para não somar dois vãos.
- Cada seção tem uma composição diferente: hero em duas colunas, vitrine alternada, declaração editorial, linha do tempo com título fixo, bento, painel.
- Raios: 4px (`sm`, tags), 8px (`md`, botões, campos, mídia); o anel de foco usa 2px.

## Marca

Monograma "HP." (`src/components/brand/monogram.tsx`): letras desenhadas numa grade de traço de 12 unidades e um ponto quadrado no acento, cortado como o ponto final da Geist, para casar com o "Pella." da home. A mesma geometria aparece em `src/app/icon.svg` e na imagem Open Graph; altere os três juntos.

## Componentes

| Componente | Arquivo | Notas |
|---|---|---|
| Button | `ui/button.tsx` | `primary` (inverte a página), `secondary` (contorno), `ghost`. Tamanhos `sm` 36px, `md` 44px, `icon` 40px |
| Dialog | `ui/dialog.tsx` | Radix; overlay com desfoque; animação de 220 ms |
| SectionHeader | `shared/section-header.tsx` | Título 7 colunas, descrição 5; linha fina no fundo da página, `rule={false}` dentro de faixas |
| ExternalLink | `shared/external-link.tsx` | `target="_blank"`, `rel="noopener noreferrer"`, seta e aviso para leitor de tela |
| Lightbox | `shared/lightbox.tsx` | Ampliação em tela cheia; devolve o foco ao fechar |
| ProjectCard | `projects/project-card.tsx` | Mídia em cima, período e (na home) categoria, título, resumo, quatro tecnologias; status só quando não concluído |
| ProjectMedia | `projects/project-media.tsx` | Painel 16:9 na cor do projeto, captura em moldura que sangra pela borda inferior, ancorada no canto superior esquerdo; no hover, luz na cor do projeto e zoom de 2%; rótulos "Ilustração" e "Diagrama"; placeholder quando não há nada |
| ArchitectureDiagram | `projects/architecture-diagram.tsx` | Diagrama em HTML montado só com os dados do projeto; detalhes aparecem conforme a largura (container queries) |
| Skills | `sections/skills.tsx` | Home, em duas partes com painéis de linhas finas: "Tecnologias que uso" (quatro grupos de chips com ícone, react-icons/si) e "O que aprendi na graduação" (seis áreas em lista, `courseAreas`). Sem níveis, porcentagens ou barras |
| ResumeLinks | `shared/resume-links.tsx` | Os dois currículos, o do idioma da página primeiro, cada um com Visualizar (nova aba) e Baixar. Cabeçalho móvel, Sobre, Contato e rodapé |
| CopyEmail | `shared/copy-email.tsx` | Botão ao lado do e-mail (contato da home e página Contato): copia, troca o ícone por um check por 2s e anuncia "E-mail copiado" em `aria-live` |
| TimelineList | `sections/timeline-list.tsx` | Grupos (formação, intercâmbio, projetos acadêmicos, de clientes e pessoais), cada um com trilho vertical, ícone por tipo, período, descrição e link para o projeto |
| PageTransition | `shared/page-transition.tsx` | `ViewTransition` do React em volta de cada página |
| ProfileFacts | `sections/profile-facts.tsx` | Formação, base, idiomas, disponibilidade; `wide` em 4 colunas |

## Movimento

| Tipo | Duração | Onde |
|---|---|---|
| Entrada (uma vez) | 850 ms por linha, ponto aos 760 ms | Nome na home |
| Entrada do retrato | 1100 ms, só transform | Hero (continua candidato a LCP) |
| Marcas de registro | 600 ms, aos 700 ms | Cantos do retrato |
| Revelação | guiada pela rolagem | Imagens de projeto, blocos de tecnologia e itens da trajetória (`animation-timeline: view()`, só transform em texto) |
| Profundidade no hover | 500 ms | Moldura do projeto sobe 6px e a imagem cresce 2%, com luz na cor do projeto; blocos de tecnologia ganham `spotlight`, borda e sombra |
| Transição de página | 140 ms saída, 420 ms entrada | Navegação interna (React `ViewTransition`) |
| Transição | 320 ms | Troca de tema (View Transitions) |
| Diálogos | 220 ms entrada, 160 ms saída | Menu mobile, lightbox |
| Microinteração | 150–300 ms | Hover, foco, botões (`active:scale-[0.97]`), setas que avançam, prévia do traço ativo no hover da navegação, confirmação ao copiar o e-mail |

Curva padrão `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`. Tudo fica dentro de `prefers-reduced-motion: no-preference`; com movimento reduzido, ou sem JavaScript, o conteúdo aparece direto no estado final.

## O que ficou de fora de propósito

Neon, partículas, gradientes decorativos soltos, contadores animados, barras de progresso de habilidade, emojis, cards idênticos em tudo. A V1 tinha vários desses; a V2 usa tipografia, espaço e linhas finas, e a V2.1 só acrescenta profundidade onde ela diz algo (a cor de cada projeto, a luz atrás do que importa).
