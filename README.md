# Portfólio — Henrique Pella

Portfólio pessoal de **Henrique Aguiar de Souza Pella**, estudante de Engenharia de Software na PUC-Campinas.
V2: editorial e minimalista, em português e inglês, com estudos de caso para cada projeto.

![Home, desktop, tema escuro](docs/screenshots/v2-hero-desktop-dark.png)

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) + React 19 + TypeScript strict
- [Tailwind CSS v4](https://tailwindcss.com), tokens em `src/app/globals.css`
- Geist Sans e Geist Mono via `next/font`
- [next-themes](https://github.com/pacocoursey/next-themes) (escuro por padrão, claro opcional)
- Radix (`radix-ui`) só para diálogos: menu mobile e ampliação de imagens
- lucide-react (ícones de interface) e react-icons (marcas: GitHub, LinkedIn)
- [Playwright](https://playwright.dev) para testes de ponta a ponta

Animações são CSS e View Transitions nativas (troca de tema e navegação entre páginas) e respeitam `prefers-reduced-motion`. Não há biblioteca de animação nem smooth scroll.

## Rodando localmente

Requer Node.js 20.9 ou mais recente.

```bash
npm install
npm run dev          # http://localhost:3000 (redireciona para /pt ou /en)
```

| Script | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Serve o build de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test:install` | Baixa o Chromium do Playwright (uma vez) |
| `npm test` | Testes Playwright contra o build de produção (rode `npm run build` antes) |

## Variáveis de ambiente

Copie `.env.example` para `.env.local`. Nenhuma é obrigatória para rodar.

| Variável | Para quê |
|---|---|
| `FORMSUBMIT_ID` | ID aleatório do FormSubmit. O envio acontece no servidor, então o ID não vai para o navegador. |
| `NEXT_PUBLIC_FORMSUBMIT_ID` | Nome usado na V1, ainda aceito como alternativa. Prefira `FORMSUBMIT_ID`. |
| `GITHUB_TOKEN` | Opcional. Eleva o rate limit da API do GitHub. Token fine-grained sem permissões. Só no servidor. |
| `NEXT_PUBLIC_SITE_URL` | Opcional. Domínio canônico, se houver domínio próprio. |

Sem `FORMSUBMIT_ID`, o formulário envia para o e-mail de `src/content/site.ts`; isso também fica só no servidor.

## Estrutura

```
src/
  app/
    [locale]/         páginas: início, projetos, projetos/[slug], sobre, contato
    api/contact/      endpoint do formulário (validação, honeypot, rate limit)
    global-not-found  404 bilíngue
    robots, sitemap, icon.svg, opengraph-image
  components/         brand, layout, sections, projects, contact, shared, ui
  content/            todo o conteúdo tipado: site, projects, timeline,
                      skills, services, translations/{pt,en}
  lib/                i18n, metadata, contact (validação), github, fonts
  proxy.ts            redireciona / para /pt ou /en
public/
  projects/           imagens dos projetos
  cv/                 currículos PT e EN
tests/                Playwright
docs/                 arquitetura, design system, testes, deploy, relatório
```

## Editando o conteúdo

Nenhum texto fica fixo nos componentes. Tudo está em `src/content/`:

- **Textos da interface (PT/EN)**: `translations/pt.ts` e `translations/en.ts`. O inglês é tipado a partir do português, então uma chave faltando quebra o build.
- **Projetos**: `projects.ts`. Passo a passo em [docs/ADDING_PROJECTS.md](docs/ADDING_PROJECTS.md).
- **Trajetória**: `timeline.ts`
- **Habilidades**: `skills.ts` (só o que foi estudado; as tecnologias de cada projeto ficam no estudo de caso)
- **Currículos**: PDFs em `public/cv`, feitos à mão; substitua os arquivos mantendo os nomes
- **Links, e-mail, currículos**: `site.ts`

## Documentação

- [Arquitetura](docs/ARCHITECTURE.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Adicionando projetos](docs/ADDING_PROJECTS.md)
- [Testes](docs/TESTING.md)
- [Deploy](docs/DEPLOYMENT.md)
- [Relatório do redesign V2](docs/REDESIGN_REPORT.md)

## Licença

[MIT](LICENSE)
