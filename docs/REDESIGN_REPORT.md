# Relatório do redesign: Portfólio V2

Branch `redesign/v2`, criada a partir de `main` (`55a595b`). Nada foi enviado ao GitHub, mesclado ou publicado. Data: 10/12/2026.

## 1. Resumo executivo

A V2 troca a página única cheia de cards, gradientes e widgets por um site editorial com quatro páginas por idioma e um estudo de caso para cada projeto. O nome em tamanho de cartaz é a identidade; o resto é tipografia, espaço e linhas finas.

O que mudou de fato para quem visita:

- **Idiomas com URL própria** (`/pt`, `/en`): cada idioma é indexável, compartilhável e tem `lang`, canonical e `hreflang` corretos. Na V1, o inglês era trocado no navegador, na mesma URL, e só o português existia para buscadores.
- **Estudos de caso** em `/projects/<slug>`, com contexto, responsabilidades, problema, solução, aprendizados e galeria. Seções sem dado não aparecem.
- **Conteúdo alinhado ao currículo atualizado** (PT): disponibilidade, níveis de tecnologia, DemandaTrack, período do Aldino.
- **Formulário que não mente**: validação no servidor, honeypot, rate limit, envio pelo servidor. A tela só mostra sucesso quando a mensagem foi aceita.
- **Menos peso**: oito dependências de runtime a menos (animação, smooth scroll, formulários, calendário do GitHub). O movimento é CSS e respeita `prefers-reduced-motion`.
- **Qualidade verificada**: lint, typecheck e build limpos; 89 testes Playwright passando (inclui axe WCAG 2.2 AA nos dois temas); acessibilidade 100 no Lighthouse em todas as páginas medidas.

Pontos que dependem de você estão na seção 18. O principal: confirmar no preview da Vercel que o FormSubmit aceita envios vindos do servidor.

## 2. Comparação V1 × V2

| | V1 (produção hoje) | V2 |
|---|---|---|
| Estrutura | Uma página, 9.423px de altura em 1440px | Início (5.827px), Projetos, 7 estudos de caso, Sobre, Contato, 404 |
| Idiomas | Troca no navegador via `localStorage`, mesma URL, `lang="pt-BR"` fixo, canonical `/` | `/pt` e `/en`, `lang` por idioma, canonical e `hreflang` por página, sitemap com alternates |
| Hero | Foto, nome em gradiente, badges de stack, ícones | Nome em tipo display com o ponto da marca, papel, disponibilidade, CTAs |
| Projetos | Grade de 6 cards com diálogo | 3 destaques na home, listagem com filtro por origem, página por projeto, "próximo projeto" |
| Números | Contadores "6 projetos", "+2 anos", "+30 tecnologias" | Nenhum contador inventado; repositórios e linguagens reais do GitHub, só na página Sobre |
| Tecnologias | Duas nuvens de badges com ícones ("Sólido" / "Em aprendizado") | Lista por área com o nível do currículo (intermediário / básico) |
| GitHub | Calendário de contribuições e widgets externos | Uma consulta no servidor, cache de 24 h, texto alternativo em falha |
| Formulário | Navegador → FormSubmit direto; ID do FormSubmit no bundle | Navegador → `/api/contact` → FormSubmit; validação, honeypot, rate limit, origem |
| Movimento | Framer Motion, GSAP, Lenis, partículas, barra de progresso | Uma entrada no nome, revelação leve de imagens, microinterações; tudo CSS |
| 404 | Padrão do Next | 404 bilíngue com caminho de volta |
| CSP | Liberava formsubmit.co, api.github.com, jogruber.de, github-readme-stats | Só a própria origem |
| Testes | Nenhum | 89 (Playwright + axe) e CI |

| V1 | V2 |
|---|---|
| ![V1 desktop](screenshots/v1-home-desktop.jpg) | ![V2 desktop](screenshots/v2-home-desktop-dark.jpg) |

## 3. Decisões de arquitetura

Detalhes em [ARCHITECTURE.md](ARCHITECTURE.md). As que mais pesam:

1. **Roteamento por idioma com layout raiz em `[locale]`.** É o padrão do Next 16 para i18n e dá `<html lang>` certo no HTML do servidor. Custo: o 404 precisou de `global-not-found.tsx` (o `not-found.tsx` por idioma só renderizava no navegador).
2. **Tudo estático.** As 22 páginas (11 por idioma) saem prontas do build. Só o formulário e a imagem OG rodam sob demanda.
3. **Dicionários só no servidor.** Componentes client recebem strings por props; nenhum JSON de tradução vai para o navegador.
4. **Ilhas client pequenas.** Sete componentes client, todos de interação (menu, tema, idioma, filtro, lightbox, formulário, item ativo). O filtro recebe os cards já renderizados no servidor e funciona sem JS.
5. **Validação compartilhada.** O mesmo `validateContact()` roda no navegador e no servidor. Saíram zod e react-hook-form, que eram usados só para isso.
6. **Envio pelo servidor.** O destino do FormSubmit deixa de estar no bundle, e a CSP pode fechar `connect-src` e `form-action` na própria origem.
7. **Sem biblioteca de animação.** CSS com `@media (prefers-reduced-motion: no-preference)`; sem JS, o conteúdo aparece no estado final.
8. **Previews fora do Google.** `robots.txt` e `noindex` fora de `VERCEL_ENV=production`.

## 4. Componentes criados

| Área | Componentes |
|---|---|
| Marca | `brand/monogram` (HP. com ponto quadrado), `app/icon.svg`, `favicon.ico`, `apple-icon.png`, `[locale]/opengraph-image` |
| Layout | `layout/nav-links`, `layout/locale-switch`, `layout/theme-toggle`, `layout/mobile-menu` |
| Seções | `sections/hero`, `featured-projects`, `about-preview`, `profile-facts`, `experience`, `timeline-list`, `tech-stack`, `contact-cta`, `github-evidence` |
| Projetos | `projects/project-card`, `project-media`, `project-filter` |
| Compartilhados | `shared/external-link`, `shared/section-header`, `shared/lightbox` |
| Contato | `contact/contact-form`, `app/api/contact/route.ts` |
| Páginas | `[locale]/layout`, `page`, `projects/page`, `projects/[slug]/page`, `about/page`, `contact/page`, `global-not-found` |
| Lib | `lib/i18n`, `lib/metadata`, `lib/contact`, `lib/fonts`, `proxy.ts`, `translations/config` |

## 5. Componentes refatorados

| Arquivo | Mudança |
|---|---|
| `layout/header`, `layout/footer` | Reescritos para as rotas por idioma; currículo no header; rodapé com navegação e redes |
| `ui/button` | Variantes `primary`/`secondary`/`ghost` com os novos tokens; `asChild` mantido |
| `ui/dialog` | Overlay e conteúdo configuráveis, animações CSS (sai `tw-animate-css`) |
| `lib/github` | De várias chamadas por revalidação para uma; `null` em falha |
| `lib/utils` | `cn()` passa a conhecer a escala tipográfica (bug descrito na seção 11) |
| `types/content` | Modelo localizado de projeto com seções opcionais, visibilidade e destaque |
| `content/*` | Projetos, trajetória, skills e textos revisados contra o currículo |
| `providers/theme-provider` | Sem mudança |

## 6. Funcionalidades preservadas

- Tema escuro padrão e tema claro, com escolha persistida.
- Português e inglês em todo o conteúdo.
- Todos os 6 projetos da V1, com descrição, desafio, solução e aprendizados originais (desafio virou "Problema").
- Trajetória completa, incluindo o diploma da Lassen High School em tela cheia.
- Serviços (agora em Contato, sem ícones).
- Formulário de contato via FormSubmit, e-mail, LinkedIn, GitHub, WhatsApp.
- Download dos currículos PT e EN.
- Âncoras antigas da home (`#projetos`, `#sobre`, `#experiencia`, `#skills`, `#contato`).
- Headers de segurança, Open Graph, sitemap, robots.

## 7. Funcionalidades alteradas ou removidas

| Item | O que aconteceu | Por quê |
|---|---|---|
| Troca de idioma | Agora muda a URL (`/pt` ↔ `/en`) e mantém a página | Indexação e links compartilháveis por idioma |
| Projetos | Diálogo virou página de estudo de caso; filtro por origem | Espaço para contar o projeto; URL própria |
| DemandaTrack | **Novo**, a partir do currículo atualizado | Projeto atual do Projeto Integrador II |
| Contadores (projetos, anos, tecnologias) | Removidos | "+2 anos" e "+30 tecnologias" não se sustentam e o briefing pede para evitá-los |
| Calendário e widgets do GitHub | Trocados por repositórios e linguagens reais na página Sobre | Dependiam de serviços externos e mostravam zeros quando falhavam |
| Skills com ícones "Sólido / Em aprendizado" | Lista por área com os níveis do currículo | Coerência com o currículo enviado |
| Partículas, barra de progresso, voltar ao topo, smooth scroll | Removidos | Ruído visual, peso de JS e rolagem sequestrada |
| Foto no hero | Foi para a seção Sobre | O hero é tipográfico |
| Cargo "Software Engineer" | Agora "Desenvolvedor de software" / "Software developer" | Evita superestimar para um estudante buscando estágio. Confirme (seção 18) |
| Link do repositório do Fluxo | `controle-financeiro` → `fluxo` | O repositório foi renomeado; o antigo só redirecionava |
| URL canônica | `henriquepella.vercel.app` → domínio de produção atual | O antigo respondia 404, então todo canonical apontava para um domínio morto |

## 8. Arquivos modificados

Contra `main`, só código (`src`, `public`, `next.config.ts`, `package.json`): 90 arquivos, +4.131 / −4.059 linhas. Em `src`: 39 criados, 19 alterados, 29 removidos.

Removidos: `app/page.tsx`, `app/layout.tsx`, `app/opengraph-image.tsx`, `components/layout/scroll-progress`, `providers/lenis-provider`, `providers/locale-provider`, as nove seções antigas (`about`, `contact`, `github-stats`, `hero`, `project-dialog`, `projects`, `services`, `skills`, `timeline`), `shared/back-to-top`, `particles-background`, `profile-avatar`, `reveal`, `section-heading`, `ui/badge`, `card`, `input`, `label`, `sheet`, `textarea`, `content/stats.ts`, `hooks/use-active-section`, `hooks/use-count-up`.

Fora de `src`: `public/cv/Curriculo_Henrique_Pella_PT.pdf` (substituído pelo currículo atualizado que você enviou), `src/assets/fonts/` (Geist para a imagem OG, com a licença OFL), `.env.example`, `.gitignore`, `README.md`, `playwright.config.ts`, `tests/`, `.github/workflows/ci.yml`, `docs/`.

Commits na branch:

```
891cc85 feat: favicon.ico and Apple touch icon from the HP. monogram
ae6bd6e perf: stop preloading Geist Mono
2b6dd1a test: Playwright suite with axe checks, and CI
4b59566 feat: Portfolio V2 redesign
4ff92c7 fix(deps): patch Next.js, sharp, zod and source-map-js advisories
```

mais o commit desta documentação.

## 9. Dependências

**Atualizadas por segurança** (`npm audit` apontava falhas críticas no Next, incluindo execução remota de código em `next/og`): `next` 16.3.4 → 16.5.1, `eslint-config-next` → 16.5.1, e transitivas (sharp, source-map-js). `npm audit`: 0 vulnerabilidades.

**Removidas** (runtime): `framer-motion`, `gsap`, `lenis`, `react-github-calendar`, `react-hook-form`, `@hookform/resolvers`, `zod`, `tw-animate-css`. **Removida** (dev): `shadcn` (CLI; `components.json` continua no repositório se quiser usá-lo de novo).

**Adicionadas** (só dev): `@playwright/test`, `@axe-core/playwright`.

Permanecem: `next`, `react`, `react-dom`, `next-themes`, `radix-ui`, `lucide-react`, `react-icons` (ícones de marca, que o lucide não tem), `class-variance-authority`, `clsx`, `tailwind-merge`.

## 10. Testes: resultados reais

Rodados nesta máquina (Windows 11, Node 24.18, Chromium do Playwright) contra `next build` + `next start`:

| Verificação | Resultado |
|---|---|
| `npm run lint` | 0 problemas |
| `npm run typecheck` | 0 erros |
| `npm run build` | OK, 30 rotas estáticas (22 páginas, ícones, robots, sitemap, 404) |
| `npm test` | **89 passaram, 1 pulado** (o teste do menu mobile é pulado de propósito no projeto desktop e roda no projeto mobile) |
| `npm audit` | 0 vulnerabilidades |

O que cada arquivo cobre está em [TESTING.md](TESTING.md). Nenhum teste envia e-mail. O CI (`.github/workflows/ci.yml`) ainda não rodou, porque a branch não foi enviada ao GitHub.

Falhas reais que os testes pegaram e que foram corrigidas: rolagem horizontal de 18px em 320px no estudo de caso do Fluxo; violações de contraste e de nome acessível (seção 11).

## 11. Desempenho: resultados reais

Lighthouse 12.8.2, `next start` local, sem HTTPS nem CDN. Mobile usa a emulação padrão (4G lento, CPU 4× mais lenta); desktop usa `--preset=desktop`. Formato: desempenho / acessibilidade / boas práticas / SEO.

**Com a máquina em velocidade normal** (índice de CPU do Lighthouse entre 2.100 e 2.400):

| Página | Mobile | LCP | TBT | Desktop |
|---|---|---|---|---|
| `/pt` | 89 / 100 / 100 / 100 | 3,0 s | 270 ms | 100 / 100 / 100 / 100 |
| `/en` | 92 / 100 / 100 / 100 | 3,0 s | 180 ms | 100 / 100 / 100 / 100 |
| `/pt/projects` | 94 / 100 / 100 / 100 | 2,9 s | 130 ms | 100 / 100 / 100 / 100 |
| `/pt/projects/fluxo` | 95 / 100 / 100 / 100 | 2,9 s | 80 ms | 100 / 100 / 100 / 100 |
| `/pt/projects/demandatrack` | 96 / 100 / 100 / 100 | 2,7 s | 60 ms | 100 / 100 / 100 / 100 |
| `/pt/about` ¹ | 95 / 100 / 100 / 100 | 2,8 s | 120 ms | 100 / 100 / 100 / 100 |
| `/pt/contact` ¹ | 96 / 100 / 100 / 100 | 2,6 s | 100 ms | 100 / 100 / 100 / 100 |

CLS 0 em todas. ¹ Medidas num build um pouco anterior (antes de remover o fade de página e de corrigir o seletor de idioma, mudanças que só reduzem trabalho).

**Com a máquina limitada**: durante as medições seguintes, o notebook estava na bateria (27%) e com um gravador de tela aberto, e o índice de CPU caiu para 730–860. Nessas condições, o mobile ficou em 68–72 (`/pt`), 72–75 (`/pt/about`) e 74–76 (`/pt/contact`), com TBT entre 830 e 1.270 ms; o desktop ficou em 99. Esses números medem o notebook, não o código, mas ficam registrados.

**Leitura**: no trace real, o LCP acontece junto com o primeiro paint em todas as páginas (0,27–0,6 s). O LCP mobile de ~3 s é a simulação do Lighthouse para 4G lento, que conta o download do JavaScript do framework (~180 KB transferidos, a maior parte React e o runtime do Next) e das fontes. A home ficou 1 ponto abaixo da meta de 90 no mobile. Depois dessas medições, a Geist Mono deixou de ser pré-carregada (uma fonte a menos no caminho crítico), mas isso não foi medido em velocidade normal.

Para números de referência, rode o [PageSpeed Insights](https://pagespeed.web.dev) no preview da Vercel, que tem HTTPS, CDN e compressão.

## 12. Capturas

Todas em [`docs/screenshots/`](screenshots/), feitas no build de produção.

| | |
|---|---|
| Home, desktop, escuro | ![](screenshots/v2-hero-desktop-dark.png) |
| Home, mobile, claro (EN) | ![](screenshots/v2-hero-mobile-light.png) |
| Menu mobile | ![](screenshots/v2-mobile-menu-dark.png) |
| 404 | ![](screenshots/v2-404-desktop-dark.png) |

Páginas inteiras: [home escuro](screenshots/v2-home-desktop-dark.jpg), [home claro](screenshots/v2-home-desktop-light.jpg), [home mobile](screenshots/v2-home-mobile-dark.jpg), [projetos](screenshots/v2-projects-desktop-dark.jpg), [estudo de caso](screenshots/v2-case-study-desktop-dark.jpg), [estudo de caso mobile](screenshots/v2-case-study-mobile-light.jpg), [sobre](screenshots/v2-about-desktop-light.jpg), [contato](screenshots/v2-contact-desktop-dark.jpg). V1 para comparação: [desktop](screenshots/v1-home-desktop.jpg), [mobile](screenshots/v1-home-mobile.jpg).

## 13. Problemas encontrados e como foram resolvidos

| Problema | Causa | Solução |
|---|---|---|
| A pasta não era um repositório git | Download em zip | Clonei o repositório, confirmei que o zip era idêntico a `main@55a595b` e anexei o histórico. Nada local foi descartado |
| `npm audit` com falhas críticas | Next 16.3.4 | `npm audit fix` (só lockfile), commit separado |
| Texto do botão principal invisível | `tailwind-merge` tratava `text-caption` como cor e apagava `text-background` | Escala tipográfica registrada em `cn()`. Isso também restaurou tamanhos que estavam sendo descartados na navegação |
| 404 renderizava vazio no servidor | `not-found.tsx` dentro de `[locale]` com layout raiz dinâmico | `global-not-found.tsx` + `dynamicParams = false` no layout |
| Páginas internas sem `og:image` | O `openGraph` da página substitui o herdado | `pageMetadata()` aponta para a imagem gerada quando não há capa |
| Rolagem horizontal em 320px | "DemandaTrack" em `text-h1` não cabia | Mínimo do `text-h1` de 48 para 40px e `overflow-wrap: break-word` no `body`; teste para todo estudo de caso |
| LCP apontava um "EN" de 13px | O fade de 300 ms do `template.tsx` deixava todo o conteúdo em opacidade 0 na primeira carga | Fade de página removido; o nome da home virou o elemento de LCP |
| Acessibilidade 96 | Seletor de idioma e botão do diploma com nome acessível diferente do texto visível; contraste do placeholder | Seletor reescrito (só o idioma de destino é link), `aria-label` removido onde há texto, cores ajustadas |
| Contraste no tema claro | `#71717A` dava 4,4:1 sobre `#F4F4F5` | `faint` claro → `#6E6E77`; axe nos dois temas no CI |
| `Origin: null` derrubava a API com 500 | `new URL("null")` lança exceção | Verificação de origem com `try`; teste cobre |
| `next dev` recriava `AGENTS.md` | Comportamento do Next 16.5 | `agentRules: false`; o arquivo que você apagou continua apagado |

## 14. Limitações conhecidas

- **Envio real pelo FormSubmit não testado.** Testá-lo mandaria um e-mail de verdade para você. Agora o envio sai do servidor; se o FormSubmit recusar chamadas de servidor, o formulário mostra o erro e o e-mail direto (nunca um falso sucesso). Confira no preview.
- **Rate limit em memória**, por instância serverless: segura spam casual, não um ataque distribuído.
- **O honeypot responde sucesso para bots**, de propósito.
- **O 404 é bilíngue** porque é gerado uma vez e não sabe o idioma de quem chega.
- **Ano do rodapé** é calculado no build; atualiza no próximo deploy depois da virada do ano.
- **CSP com `'unsafe-inline'` em scripts**, exigido pelo next-themes e pelo bootstrap do Next; nonces exigiriam renderização dinâmica.
- **Só Chromium nos testes.** A revelação por rolagem é ignorada em navegadores sem `animation-timeline`, com o conteúdo visível.
- **Estado vazio do filtro** existe no componente, mas não é alcançável pela interface com os dados atuais.
- **Contagem do GitHub** considera só os 100 primeiros repositórios.

## 15. Como rodar localmente

```bash
npm install
npm run dev                 # http://localhost:3000

npm run lint && npm run typecheck && npm run build
npm run test:install        # uma vez
npm test
```

Variáveis em `.env.example`; nenhuma é obrigatória.

## 16. Como adicionar projetos

Uma entrada em `src/content/projects.ts` e as imagens em `public/projects/<slug>/`. Listagem, filtro, estudo de caso, navegação, sitemap e metadados saem dos dados. Passo a passo e modelo em [ADDING_PROJECTS.md](ADDING_PROJECTS.md).

## 17. Branch e estado do git

- Branch: `redesign/v2`, enviada ao GitHub em 10/12/2026 com a V2.2 (seção 21). O CI passou e a Vercel criou um preview protegido por login (Vercel Authentication) e marcado `noindex`.
- `main` não foi tocada (local e remota em `55a595b`). Nada foi mesclado nem publicado em produção.
- Árvore de trabalho limpa depois do commit desta documentação.
- `core.autocrlf=input` foi definido só neste repositório, porque o global (`true`) marcava todos os arquivos como alterados.

## 18. Aprovações pendentes

### Ações

1. ~~Enviar `redesign/v2` ao GitHub.~~ Feito na V2.2: CI verde e preview criado.
2. **Testar o formulário no preview** com um envio real (seção 14).
3. **Abrir PR e fazer merge em `main`.** Isso publica em produção.
4. Opcional: criar `FORMSUBMIT_ID` na Vercel com o mesmo valor de `NEXT_PUBLIC_FORMSUBMIT_ID`.

### Conteúdo para confirmar

Não inventei nada. Onde as fontes divergiam, segui o currículo atualizado, ou mantive o que a V1 já dizia, e listei aqui:

| # | Item | Situação |
|---|---|---|
| 1 | **LinkedIn** | O site usa `linkedin.com/in/henrique-aguiar-de-souza-pella-16009b328` (o link real do currículo antigo). O currículo novo mostra o texto `linkedin.com/in/henriquepella`, sem link. Qual é o certo? O LinkedIn bloqueia verificação automática |
| 2 | **Currículo em inglês** | `Resume_Henrique_Pella_EN.pdf` é o antigo: não tem o DemandaTrack, e níveis e disponibilidade estão desatualizados |
| 3 | **Capturas do Fut360** | Nomes e RAs removidos na V2.2 (seção 21); as versões antigas seguem na `main` até o merge. Continua em aberto: a tecnologia diverge: o projeto diz Java Swing + MySQL, as telas parecem web e o currículo fala em APIs REST |
| 4 | **Destaques da home** | Fluxo, DemandaTrack, Aldino. O Fluxo não está no currículo novo e usa NestJS, Prisma e DDD, acima dos níveis declarados. Mantém como primeiro destaque? |
| 5 | **Cargo** | "Desenvolvedor de software" em vez de "Software Engineer" da V1 |
| 6 | **Serviços** em Contato | Citam Spring Boot, procedures e triggers em Oracle, e QA, que não estão nas tecnologias do currículo. Vieram da V1; mantenho, ajusto ou removo? |
| 7 | **Ensino médio no Brasil e curso de inglês** | Estão na trajetória (vieram da V1), mas não no currículo novo |
| 8 | **Responsabilidades** | Só DemandaTrack e Aldino têm. Os outros projetos ganhariam muito com 2–3 linhas sobre o que foi seu |
| 9 | **DemandaTrack** | Sem imagens nem repositório. Desde a V2.1 aparece com um diagrama de arquitetura montado só com as responsabilidades descritas, rotulado como diagrama. Capturas reais substituem o diagrama automaticamente |
| 10 | **Capas ilustrativas** | Aldino e Biblioteca usam ilustrações, marcadas como tal no site |
| 11 | **Foto** | É uma selfie de 640px, e desde a V2.1 está no hero (em tons de cinza, cor no hover). Uma foto com luz melhor, fundo neutro e pelo menos 1000px valorizaria muito a primeira tela |

## 19. Recomendações

1. Resolver os itens 1 e 2 da tabela acima antes de publicar: link errado e currículo desatualizado são os que ainda podem prejudicar (os dados de terceiros do item 3 já saíram das capturas).
2. Medir no PageSpeed Insights em produção, depois do merge (o preview é protegido por login). Localmente, com o Lighthouse 13, o celular fica perto de 80 por tempo de bloqueio do JavaScript. Se ficar abaixo de 90 em produção, o próximo passo é carregar o diálogo do menu mobile só quando ele for aberto.
3. Escrever as responsabilidades dos projetos sem elas. É o que um recrutador mais procura num estudo de caso.
4. Se o spam aparecer, trocar o rate limit em memória por Vercel KV ou Upstash.
5. Com domínio próprio, definir `NEXT_PUBLIC_SITE_URL` e enviar o sitemap ao Google Search Console.

## 20. V2.1: refinamento visual

A V2 foi aprovada na estrutura, mas lida como minimalista demais: pouca personalidade, vãos grandes, todas as seções com o mesmo desenho. A V2.1 mexe só na camada visual. Arquitetura, rotas, i18n, temas, formulário e conteúdo ficaram iguais, e não entrou nenhuma dependência (os ícones de tecnologia vêm do `react-icons`, que já estava no projeto).

### O que mudou

| Área | V2 | V2.1 |
|---|---|---|
| Hero | Nome a 248px ocupando a primeira tela inteira; CTAs abaixo da dobra em 1440×900 | Duas colunas 7/5. Nome a 150px (−40%), cargo em destaque, introdução, CTAs, GitHub, LinkedIn e e-mail, tudo na primeira tela em 1024×768, 1440×900 e 1920×1080. Retrato emoldurado com marcas de registro e legenda de formação; grade de linhas finas e uma luz índigo atrás |
| Identidade | Fundo único, linhas finas | Faixas `subtle` em Projetos e Tecnologias, painel iluminado no Contato, grade com máscara, `--glow` e `--frame-shadow`. Monograma, paleta e Geist mantidos |
| Projetos | Imagem solta, mesmo cinza para todos | Vitrine: cada projeto tem cor própria (Fluxo esmeralda, DemandaTrack azul, Aldino violeta), painel tingido com grade, captura em moldura que sangra pela borda e sobe no hover, linhas alternadas na home, tecnologias em etiquetas, links com seta |
| DemandaTrack sem imagem | Placeholder com o nome | Diagrama de arquitetura em HTML (interface → API Express → banco SQL, API de feriados), feito só com o que o projeto já descreve e rotulado "Diagrama" |
| Trajetória | Tabela | Linha do tempo com trilho, ícone por tipo (freelance, graduação, intercâmbio, escola, curso), período como marcador, descrição curta e link para o projeto. Título fixo na lateral |
| Tecnologias | Lista com níveis | Bento de 4 áreas (Front-end, Back-end, Banco de dados, Engenharia de software) com ícones e os projetos onde cada área foi usada. Os níveis do currículo saíram da home e continuam na página Sobre |
| Sobre (home) | Foto + parágrafos | Sem foto (foi para o hero): título lateral, primeiro parágrafo como declaração, fatos em 4 colunas com ícones |
| Ritmo | 144px entre seções e 64px até o conteúdo | 112px e 56px; seções seguidas no mesmo fundo dividem o vão; cada seção com composição própria |
| Movimento | Entrada do nome, revelação de imagens | Também: entrada do retrato (só transform), marcas de registro, revelação na rolagem de blocos e itens da trajetória, moldura que sobe no hover, botões que afundam ao clicar e setas que avançam, transição entre páginas com `ViewTransition` do React. Tudo desligado com movimento reduzido |

Textos novos: só descrições curtas da trajetória e das áreas de tecnologia, tiradas do que o site e o currículo já dizem (por exemplo, "mais de 50 visualizações" do Aldino, "conclusão prevista para dezembro de 2027" da página Sobre). Nenhum projeto, métrica ou experiência nova.

### Antes e depois

| Tamanho | Antes | Depois |
|---|---|---|
| 1440×900 | `screenshots/v21-before-home-1440.jpg` | `screenshots/v21-after-home-1440.jpg` |
| 1920×1080 | `screenshots/v21-before-home-1920.jpg` | `screenshots/v21-after-home-1920.jpg` |
| 390×844 | `screenshots/v21-before-home-390.jpg` | `screenshots/v21-after-home-390-light.jpg` |

Páginas inteiras: `v21-home-full-1440-dark.jpg`, `v21-home-full-1440-light.jpg`, `v21-home-full-390-dark.jpg`, `v21-projects-1440-dark.jpg`, `v21-case-demandatrack-1440-dark.jpg`.

Altura da home: 5827 → 6455px (1440), 5855 → 6525px (1920), 6932 → 8875px (390). Os vãos diminuíram, mas a página cresceu porque ganhou conteúdo: o diagrama, as descrições da trajetória, o bento com os projetos de cada área e, no celular, o retrato. Nenhuma página vaza horizontalmente em nenhum dos três tamanhos.

Também conferi no navegador: 768×1024 e 1024×768, temas claro e escuro, hover nos projetos, três navegações seguidas com transição de página e o console sem erros nem avisos.

### Verificação

| Verificação | Resultado |
|---|---|
| `npm run typecheck` | 0 erros |
| `npm run lint` | 0 problemas |
| `npm run build` | OK, 30 rotas estáticas |
| `npm test` | 89 passaram, 1 pulado de propósito (o mesmo da V2) |
| Lighthouse `/pt` celular | 93 / 100 / 100 / 100 (V2: 89), LCP 3,2 s simulado, TBT 80 ms, CLS 0 |
| Lighthouse `/pt` desktop | 100 / 100 / 100 / 100, LCP 0,7 s |

O axe apontou dois problemas na primeira rodada, ambos corrigidos: o texto `faint` do tema escuro dava 4.4:1 sobre os novos painéis `surface` (passou de `#7E7E87` para `#85858E`, 4.85:1) e a lista de fatos tinha um `div` a mais dentro do `dl`. O elemento LCP agora é o retrato, carregado com `preload`.

### Para decidir

- **Retrato em cinza.** Escolhi tons de cinza para casar com a paleta e reduzir o peso do fundo claro da selfie no tema escuro; a cor volta no hover. Se preferir colorido, é tirar `grayscale-[0.85]` em `hero.tsx`.
- **Foto**: com o retrato na primeira tela, a qualidade da foto (item 11 da seção 18) pesa mais do que antes.
- **Diagrama do DemandaTrack**: confira se a divisão em três camadas corresponde ao sistema. Ela segue as responsabilidades descritas, mas não vi o código. (Conferido no código na V2.2; veja a seção 21.)

## 21. V2.2: polimento final

Polimento sobre a V2.1, sem redesenho: identidade HP., paleta, navbar, vitrine alternada, cores dos projetos, linha do tempo, bento, contato, rodapé, i18n e os dois temas continuam. Nenhuma dependência nova, nenhum projeto, métrica ou dado profissional novo.

### O que mudou

| Área | Mudança |
|---|---|
| Capturas do Fluxo | `cover.png`, `lancamentos.png`, `orcamentos.png` e `categorias.png` recortadas para dentro da borda cinza e do fundo escuro que vinham embutidos (a moldura agora é só a do site). A capa mostrava o selo "N" do modo dev do Next.js no canto inferior esquerdo: cobri com um quadrado na cor da sidebar. Os originais continuam no histórico do git |
| Capturas do Fut360 | O nome de um colega de turma e o avatar com a inicial dele apareciam no canto superior direito das cinco telas (em `atletas.png`, desfocado atrás de um modal, mas legível). Foram cobertos com a cor do fundo; fica só o ícone de sair. O rodapé de `dashboard.png` listava os cinco integrantes com os números de RA; a linha saiu e ficou só "Projeto Integrador - Fut360". A barra de status do navegador ("localhost:8080/…") saiu do rodapé de `relatorios.png`, `calendario.png` e `financeiro.png` |
| Mídia dos projetos | Painel 16:9; no hover, luz na cor do projeto sobe por trás da moldura e a imagem cresce 2%. Captura mais larga que a moldura fica ancorada à esquerda, onde está a navegação do app |
| Galeria do estudo de caso | Miniaturas com `object-contain` sobre o painel tingido: a imagem aparece inteira. Prepara o Aldino para mapas, gráficos e páginas de relatório (a galeria dele continua vazia até existirem imagens reais; veja `ADDING_PROJECTS.md`) |
| Diagrama do DemandaTrack | Conferido no repositório da equipe (`Nathan-Kenzo/PI-II-Time2`): o banco tem as tabelas `comentario` e `historico`, e o servidor Express consulta a BrasilAPI de feriados ao criar e editar demandas (o front também consulta, para avisar antes de enviar). O diagrama já desenhava a API sob o servidor; o banco passou a dizer "Demandas e comentários, Histórico automático". Os itens de cada camada só aparecem quando o painel tem largura para eles |
| Tipografia | `h1` 112 → 88px no máximo, `h2` 64 → 56px, `h3` 32 → 28px, com entrelinha um pouco mais aberta. A declaração do Sobre saiu de `h3` para 24px com largura de 44 caracteres |
| Contraste | `muted` e `faint` mais claros no escuro e mais escuros no claro (tabela em `DESIGN_SYSTEM.md`): `faint` vai de 4.9 para 5.5:1 no pior caso do escuro e de 4.6 para 5.5:1 no claro |
| Ritmo | `--section-space` = `clamp(3.5rem, 2rem + 5vw, 6.5rem)`: 56px no celular, ~70px no tablet, 104px no desktop. Hero sem altura mínima fixa; menos vão entre projetos (112 → 80px), até "Ver todos", entre contato e rodapé |
| Bento | Cada tecnologia aponta para os projetos em que foi usada; "Usado em" virou links. Ponteiro ou foco de teclado num projeto acende as tecnologias dele e esmaece as outras. Luz que segue o ponteiro e borda iluminada no hover (`spotlight`). Ícones numa caixa fixa de 16px |
| Contato | Botão de copiar ao lado do e-mail (home e página Contato): check por 2s e "E-mail copiado" anunciado para leitor de tela; em inglês, "Copy email" / "Email copied" |
| Navegação | Hover nos itens mostra uma prévia do traço do item ativo |

Já existiam e foram conferidos, sem mudança: lightbox da galeria, `demoUrl` (vira o link "Demonstração" no card e no estudo de caso quando preenchido), indicador do item ativo, setas que avançam, botões que afundam ao clicar e transição entre páginas.

### Antes e depois

| Página | V2.1 | V2.2 |
|---|---|---|
| Home 1440×900 | `v21-after-home-1440.jpg` | `v22-home-1440-dark.jpg` |
| Home 390×844 | `v21-after-home-390-light.jpg` | `v22-home-390-light.jpg` |
| Home inteira 1440 | `v21-home-full-1440-light.jpg` | `v22-home-full-1440-light.jpg` |
| Home inteira 390 | `v21-home-full-390-dark.jpg` | `v22-home-full-390-dark.jpg` |

Também: `v22-home-768-light.jpg` (tablet), `v22-case-fluxo-1440-light.jpg` (capturas recortadas e galeria), `v22-project-hover-dark.jpg`, `v22-bento-hover-dark.jpg` (ponteiro em "Fluxo" acende NestJS), `v22-contact-copied-light.jpg`.

Altura da home: 6455 → 6128px (1440), 6525 → 6152px (1920), 8875 → 8631px (390). Primeira tela: nome, cargo, introdução, disponibilidade, os dois botões e GitHub, LinkedIn e e-mail aparecem inteiros em 1440×900, 1920×1080, 768×1024 e 390×844.

### Verificação

| Verificação | Resultado |
|---|---|
| `npm run typecheck` | 0 erros |
| `npm run lint` | 0 problemas |
| `npm run build` | OK, 30 rotas estáticas |
| `npm test` | 89 passaram, 1 pulado de propósito. Com 3 workers; com o padrão (6) e o servidor de desenvolvimento aberto ao lado, alguns testes estouraram o tempo de 30s por carga da máquina e passaram ao rodar de novo |
| GitHub Actions | Verde no push de `redesign/v2` (`b85309e`): `npm ci`, lint, typecheck, build e testes end-to-end em Ubuntu limpo |
| Preview da Vercel | Criado automaticamente pelo push. Protegido por Vercel Authentication (só abre logado na conta) e servido com `X-Robots-Tag: noindex` |
| Links | As 22 páginas do sitemap percorridas: 26 links internos, nenhum quebrado, nenhuma âncora sem destino, nenhuma imagem sem `alt`. Os repositórios externos existem e são públicos |
| Traduções | 172 chaves em PT e em EN, nenhuma faltando; os textos iguais nos dois idiomas são nomes próprios ou termos que não mudam (Freelance, Status, LinkedIn) |
| Lighthouse `/pt` | Acessibilidade, boas práticas e SEO 100 em todas as rodadas. Desempenho medido com a máquina ociosa, alternando V2.1 e V2.2 nas mesmas condições: celular 78 (TBT 957 ms) contra 79 (TBT 938 ms), medianas de 3 rodadas; LCP 1,4 s nas duas. Sem regressão. O 93 registrado na V2.1 usou outra versão do Lighthouse (12.8.2, agora 13.8.0) e do Chrome, por isso não serve de comparação. Desktop variou demais com a carga da máquina (62 a 92 nas duas versões). O preview é protegido, então o PageSpeed Insights não consegue medi-lo; vale medir depois do merge, já em produção |
| Navegador | Capturas em 1440, 1920, 768 e 390, claro e escuro, PT e EN; nenhuma página vaza horizontalmente |
| Interações | Ponteiro e foco de teclado no bento, hover do projeto, copiar e-mail (área de transferência conferida), movimento reduzido sem nenhuma animação rodando; console sem erros nem avisos nos dois temas |

### Para decidir

- **Capturas do Fluxo.** O recorte e o quadrado sobre o selo do Next.js são remendos. Capturas novas feitas no build de produção, na mesma proporção da moldura (cerca de 16:9), ficam melhores e dispensam os dois.
- **Versões antigas do Fut360.** As telas com nomes e RAs continuam na `main` (e no site em produção, que sai da `main`) até o merge, e no histórico do git depois dele. Apagar do histórico exige reescrevê-lo e um force push, o que só faço com autorização explícita.
- **Banco do DemandaTrack.** O repositório usa Oracle (`sqlplus`, `xepdb1` no README). O site diz "SQL" e "Banco SQL", o que está certo, mas "Oracle" seria mais específico se você quiser citar no texto.
- **Capturas novas na pasta.** 65 imagens novas apareceram em `public/projects/` durante esta etapa (Aldino com mapas, LISA e relatório em PDF; Fluxo; Fut360; Registro de Riscos; Biblioteca), sem estarem no git. Não entraram em nenhum commit nem no preview. Usá-las no site exige revisar dados pessoais em cada uma, escrever texto alternativo e legenda em PT e EN e reduzir o peso (25 MB no total).
- **Aldino.** A galeria continua vazia de propósito: nenhuma imagem fictícia. As capturas reais acima podem preenchê-la.
- **Formulário de contato.** Falta um envio real a partir do preview (seção 14).
