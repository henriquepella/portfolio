# Arquitetura

## Visão geral

Site estático na maior parte. Todas as páginas são geradas no build (`generateStaticParams`) para os dois idiomas. Só duas rotas rodam sob demanda: o endpoint do formulário (`/api/contact`) e a imagem Open Graph.

```
request ─► proxy.ts ─► /pt/... ou /en/... ─► HTML estático (SSG)
                │
                └─ sem prefixo de idioma? redireciona (cookie → Accept-Language → pt)

formulário ─► POST /api/contact ─► valida ─► FormSubmit (do servidor)
página Sobre ─► GitHub API (no servidor, cache de 24 h) ─► números reais ou texto alternativo
```

## Rotas

| Rota | Arquivo | Renderização |
|---|---|---|
| `/` e qualquer caminho sem idioma | `src/proxy.ts` | Redireciona 307 |
| `/pt`, `/en` | `app/[locale]/page.tsx` | SSG |
| `/[locale]/projects` | `app/[locale]/projects/page.tsx` | SSG |
| `/[locale]/projects/[slug]` | `app/[locale]/projects/[slug]/page.tsx` | SSG, `dynamicParams = false` |
| `/[locale]/about` | `app/[locale]/about/page.tsx` | SSG, revalida a cada 24 h (dados do GitHub) |
| `/[locale]/contact` | `app/[locale]/contact/page.tsx` | SSG |
| `/api/contact` | `app/api/contact/route.ts` | Dinâmica (POST) |
| `/[locale]/opengraph-image` | `app/[locale]/opengraph-image.tsx` | Dinâmica (PNG) |
| qualquer outra | `app/global-not-found.tsx` | 404 bilíngue |

As âncoras da V1 (`#projetos`, `#sobre`, `#experiencia`, `#skills`, `#contato`) continuam existindo na home, então links antigos para seções ainda funcionam.

## Idiomas

- Roteamento por subcaminho: `/pt` e `/en`. O layout raiz fica em `app/[locale]/layout.tsx` e define `<html lang>` corretamente para cada idioma.
- `src/proxy.ts` decide o idioma de quem chega sem prefixo: cookie `NEXT_LOCALE` (gravado ao trocar de idioma), depois `Accept-Language`, depois português.
- Os dicionários (`content/translations/*.ts`) só rodam no servidor. Componentes client recebem as strings já resolvidas por props, então nenhum dicionário vai para o bundle do navegador.
- `en.ts` é tipado como `Dictionary` (o formato de `pt.ts`): uma chave a mais ou a menos quebra o `typecheck`.
- O conteúdo (projetos, trajetória) usa `Localized<T> = { pt: T; en: T }` no próprio dado.

### Por que um 404 global

Com o layout raiz dentro de `[locale]`, um `not-found.tsx` por idioma só renderizava no navegador: o HTML do servidor saía vazio (`<html id="__next_error__">`). A documentação do Next indica `global-not-found.tsx` para esse caso (`experimental.globalNotFound`). Ele é gerado uma vez no build, então não sabe o idioma de quem visita e mostra o texto nos dois idiomas. `dynamicParams = false` no layout faz qualquer primeiro segmento desconhecido (`/de`, `/foo.png`) cair nesse 404 em vez de renderizar o layout.

## Servidor e cliente

Server Components por padrão. Os únicos componentes client são ilhas pequenas:

| Componente | Por quê |
|---|---|
| `layout/nav-links` | Marca a página atual (`usePathname`) |
| `layout/locale-switch` | Caminho equivalente no outro idioma e cookie |
| `layout/theme-toggle` | Tema claro/escuro |
| `layout/mobile-menu` | Diálogo de tela cheia |
| `projects/project-filter` | Filtro por origem |
| `shared/lightbox` | Ampliar imagem |
| `contact/contact-form` | Estado do envio |

O filtro de projetos recebe os cards já renderizados no servidor como `ReactNode`, e só escolhe quais mostrar. Sem JavaScript, a lista inteira aparece.

## Formulário de contato

1. O navegador valida com o mesmo validador do servidor (`src/lib/contact.ts`) e foca o primeiro campo inválido.
2. `POST /api/contact` com JSON.
3. O servidor, em ordem:
   - rejeita `Origin` de outro site ou opaco (`null`): 403
   - rejeita corpo que não é objeto JSON: 400
   - limita 5 envios por IP a cada 10 minutos: 429
   - campo honeypot `website` preenchido: responde `{ ok: true }` e não envia nada
   - valida de novo: 422 com o erro de cada campo
   - envia ao FormSubmit pelo servidor, com timeout de 10 s; qualquer falha: 502
4. A interface só mostra sucesso quando a resposta é `{ ok: true }`. Em erro, mostra o motivo e o e-mail direto.

O rate limit fica em memória, por instância serverless. É suficiente contra spam casual; para algo mais firme, troque por um store compartilhado (Vercel KV, Upstash). Os logs registram só o status HTTP, nunca o conteúdo da mensagem.

## Dados do GitHub

`src/lib/github.ts` faz uma única chamada (`/users/henriquepella/repos`), com cache de 24 h e timeout de 5 s. Conta os repositórios próprios (sem forks) e a linguagem principal de cada um. Qualquer falha devolve `null`, e a página mostra uma frase e o link do perfil em vez de zeros. O token, se existir, só é lido no servidor.

## SEO

- `src/lib/metadata.ts`: toda página passa por `pageMetadata()`, que gera canonical, `hreflang` (pt-BR, en, x-default), Open Graph e Twitter card.
- Imagem Open Graph gerada por idioma (`opengraph-image.tsx`, fontes Geist em `src/assets/fonts`, licença OFL). Estudos de caso usam a capa do projeto.
- `sitemap.xml` com as 22 URLs (11 páginas × 2 idiomas) e alternates.
- `robots.txt` bloqueia tudo fora de produção (`VERCEL_ENV !== "production"`), e o layout marca `noindex` nesses ambientes. Previews não competem com o site principal.
- JSON-LD `Person` no layout.

## Segurança

Headers em `next.config.ts`: CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, sem `X-Powered-By`.

A CSP da V1 liberava formsubmit.co, api.github.com, jogruber.de e github-readme-stats. Agora o navegador só fala com a própria origem: `connect-src 'self'`, `form-action 'self'`, `img-src 'self' data: blob:`. `script-src` mantém `'unsafe-inline'` por causa do script do next-themes, do JSON-LD e do bootstrap do Next. Trocar por nonces obrigaria toda página a ser dinâmica.

## Movimento

Tudo em CSS (`globals.css`), dentro de `@media (prefers-reduced-motion: no-preference)`:

- Entrada do nome na home: máscara de linha (850 ms) e o ponto final (450 ms, depois de 760 ms).
- Retrato do hero: entrada só com transform (sem opacidade), para continuar candidato a LCP.
- Imagens de projeto, blocos de tecnologia e itens da trajetória: revelação guiada pela rolagem (`animation-timeline: view()`), só onde o navegador suporta. Em texto a revelação usa só transform, nunca opacidade.
- Microinterações de 150 a 300 ms (hover, foco, botões).
- Troca de tema com View Transitions, quando disponível.
- Transição entre páginas: cada `page.tsx` envolve o conteúdo em `PageTransition` (`<ViewTransition>` do React, exportado pela build do React que vem com o Next; os tipos vêm de `src/types/react-canary.d.ts`). Fica na página, não no layout, porque layouts não entram nem saem. Navegação pelo histórico do navegador não anima, por decisão do React.

Sem JavaScript, ou com movimento reduzido, todo o conteúdo aparece no lugar final. Não há sequestro de rolagem.
