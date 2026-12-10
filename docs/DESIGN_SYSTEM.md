# Design system

Direção: editorial, minimalista, tipográfica. A tipografia grande carrega a identidade; cor e ornamento são raros de propósito. Os tokens ficam em `src/app/globals.css` e viram utilitários do Tailwind (`bg-background`, `text-muted`, `text-h2` etc.).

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
| `muted` | Texto secundário | `#A1A1AA` | `#52525B` |
| `faint` | Rótulos, metadados | `#7E7E87` | `#6E6E77` |
| `accent` | Foco, item ativo, o ponto da marca | `#818CF8` | `#4F46E5` |
| `success` | Disponibilidade, "em andamento" | `#4ADE80` | `#15803D` |
| `danger` | Erros de formulário | `#F87171` | `#B91C1C` |

Contraste (sobre `background` / `subtle`), todos AA para texto:

| Token | Escuro | Claro |
|---|---|---|
| foreground | 19.1 / 18.1 | 17.0 / 16.1 |
| muted | 7.8 / 7.4 | 7.4 / 7.0 |
| faint | 4.9 / 4.7 | 4.8 / 4.6 |
| accent | 6.7 / 6.3 | 6.0 / 5.7 |
| success | 11.4 / 10.8 | 4.8 / 4.6 |
| danger | 7.2 / 6.8 | 6.2 / 5.9 |

Duas mudanças em relação ao briefing, ambas por contraste: `faint` escuro passou de `#71717A` (4.1:1, reprova) para `#7E7E87`, e `faint` claro de `#71717A` para `#6E6E77` (o original dava 4.4:1 sobre `subtle`). `border-strong` serve só para bordas e nunca para texto.

Regra do acento: nunca é preenchimento de botão nem decoração. Aparece no foco, no item de navegação ativo, no hover de títulos de projeto e no ponto final da marca.

## Tipografia

Geist Sans para tudo; Geist Mono só para nomes de tecnologias (linguagens, frameworks), onde a fonte de código tem significado.

| Utilitário | Tamanho | Entrelinha | Tracking | Peso | Uso |
|---|---|---|---|---|---|
| `text-display` | clamp(3.75rem, 20vw, 15.5rem) | 0.84 | -0.06em | 600 | Nome na home, "404" |
| `text-h1` | clamp(2.5rem, 8vw, 7rem) | 0.92 | -0.05em | 600 | Título de página |
| `text-h2` | clamp(2.25rem, 4.6vw, 4rem) | 0.98 | -0.04em | 600 | Seções |
| `text-h3` | clamp(1.5rem, 2.2vw, 2rem) | 1.1 | -0.025em | 600 | Títulos de card |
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
- Grade de 12 colunas a partir de `md` (768px). Padrões recorrentes: título 7 / descrição 5, rótulo 3 / conteúdo 9, card principal 8 / texto 4.
- Ritmo vertical `section-space` (`clamp(5rem, 11vw, 9rem)`) entre seções; linhas finas (`border-t`) separam blocos em vez de cards.
- Raios: 4px (`sm`, tags), 8px (`md`, botões, campos, mídia); o anel de foco usa 2px.

## Marca

Monograma "HP." (`src/components/brand/monogram.tsx`): letras desenhadas numa grade de traço de 12 unidades e um ponto quadrado no acento, cortado como o ponto final da Geist, para casar com o "Pella." da home. A mesma geometria aparece em `src/app/icon.svg` e na imagem Open Graph; altere os três juntos.

## Componentes

| Componente | Arquivo | Notas |
|---|---|---|
| Button | `ui/button.tsx` | `primary` (inverte a página), `secondary` (contorno), `ghost`. Tamanhos `sm` 36px, `md` 44px, `icon` 40px |
| Dialog | `ui/dialog.tsx` | Radix; overlay com desfoque; animação de 220 ms |
| SectionHeader | `shared/section-header.tsx` | Linha fina, título 7 colunas, descrição 5 |
| ExternalLink | `shared/external-link.tsx` | `target="_blank"`, `rel="noopener noreferrer"`, seta e aviso para leitor de tela |
| Lightbox | `shared/lightbox.tsx` | Ampliação em tela cheia; devolve o foco ao fechar |
| ProjectCard | `projects/project-card.tsx` | Layout `stacked` ou `lead` (8/4); status só quando não concluído |
| ProjectMedia | `projects/project-media.tsx` | 16:10, rótulo "Ilustração" quando a imagem não é captura real, placeholder quando não há imagem |
| ProfileFacts | `sections/profile-facts.tsx` | Formação, base, idiomas, disponibilidade |

## Movimento

| Tipo | Duração | Onde |
|---|---|---|
| Entrada (uma vez) | 850 ms por linha, ponto aos 760 ms | Nome na home |
| Revelação | guiada pela rolagem | Imagens de projeto (`animation-timeline: view()`) |
| Transição | 320 ms | Troca de tema (View Transitions) |
| Diálogos | 220 ms entrada, 160 ms saída | Menu mobile, lightbox |
| Microinteração | 150–250 ms | Hover, foco, botões |

Curva padrão `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`. Tudo fica dentro de `prefers-reduced-motion: no-preference`; com movimento reduzido, ou sem JavaScript, o conteúdo aparece direto no estado final.

## O que ficou de fora de propósito

Glassmorphism, gradientes decorativos, partículas, contadores animados, barras de progresso de habilidade, emojis, ícones em todo título, cards em tudo. A V1 tinha vários desses; a V2 usa tipografia, espaço e linhas finas.
