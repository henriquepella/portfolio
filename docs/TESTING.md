# Testes

## Rodando

```bash
npm run lint
npm run typecheck
npm run build          # os testes rodam contra o build de produção
npm run test:install   # uma vez: baixa o Chromium do Playwright
npm test
```

`npm test` sobe `next start` na porta 3100 (ou reaproveita um servidor já rodando nela, fora do CI). Para ver um teste falhando passo a passo: `npx playwright show-trace test-results/<pasta>/trace.zip`.

## O que é coberto

90 testes em dois projetos do Playwright: `desktop` (Chrome desktop, tudo) e `mobile` (Pixel 7, só os marcados com `@mobile`). O teste do menu mobile aparece como pulado no `desktop`, de propósito.

| Arquivo | Cobre |
|---|---|
| `logic.spec.ts` | Sem navegador. Slugs únicos e válidos; todo projeto público tem título, resumo e descrição nos dois idiomas; rascunhos escondidos; três destaques; toda imagem referenciada existe em `public/` e tem `alt` nos dois idiomas. Validador do formulário (válido, cada campo inválido, excesso de caracteres, entrada que não é texto). Dados do GitHub com `fetch` simulado: recusa da API, falha de rede, lista vazia (todos devolvem `null`, nunca zeros) e a contagem correta, sem forks |
| `navigation.spec.ts` | `/` redireciona para `/pt` ou `/en` conforme o navegador; trocar idioma mantém a página e é lembrado; item ativo do menu (`aria-current`); skip link; tema alterna e persiste; download do currículo certo em cada idioma; todo link externo tem `noopener noreferrer`; 404 com status, `noindex` e caminho de volta; menu mobile abre, fecha com Esc devolvendo o foco e navega |
| `projects.spec.ts` | Filtro por origem (contagem, `aria-pressed`, voltar para todos); listagem funciona sem JavaScript; cada estudo de caso renderiza, toda imagem carrega e "próximo projeto" leva ao projeto certo; lightbox abre, fecha com Esc e devolve o foco |
| `contact.spec.ts` | Validação no navegador sem enviar nada; sucesso limpa o formulário; falha de entrega nunca mostra sucesso e oferece o e-mail; erros de campo vindos do servidor. API: 422 com erro por campo, 400 para corpo inválido, 403 para origem estrangeira ou `null`, honeypot responde sucesso sem encaminhar, 429 no sexto envio |
| `layout.spec.ts` | Sem rolagem horizontal em 320, 375, 390, 768, 1024, 1440 e 1920px nas páginas principais e em todo estudo de caso a 320px; movimento reduzido não anima nada; a entrada do nome termina no lugar em menos de 2 s; conteúdo legível sem JavaScript; bloco do GitHub mostra número real ou texto alternativo, nunca zero |
| `seo.spec.ts` | Em 10 páginas: `lang`, título, descrição, canonical, `hreflang` (pt-BR, en, x-default), `og:image`, Twitter card e um único `h1`. JSON-LD válido; sitemap com 22 URLs; robots; imagem OG; favicon, ícone SVG e ícone Apple; headers de segurança |
| `accessibility.spec.ts` | axe-core (WCAG 2.0/2.1/2.2 A e AA) em 8 páginas, nos temas escuro e claro |

## Garantias

- **Nenhum teste envia e-mail.** Os testes de navegador interceptam `/api/contact`. Os testes da API só mandam requisições que a rota recusa antes de encaminhar, ou que o honeypot descarta. Cada teste usa um `x-forwarded-for` próprio para não esbarrar no rate limit de outro.
- **Dados do GitHub**: a chamada acontece no servidor, fora do alcance do `page.route`. Por isso a lógica de falha é testada direto em `getGithubProfile()` com `fetch` simulado, e a página só é checada quanto a nunca mostrar zero.

## O que não é coberto

- O envio real pelo FormSubmit. Ele mandaria um e-mail de verdade; confira uma vez no preview da Vercel antes de publicar (ver [DEPLOYMENT.md](DEPLOYMENT.md)).
- Estado vazio do filtro: o filtro só mostra categorias que têm projetos, então não dá para chegar nele pela interface com os dados atuais. O componente trata o caso.
- Leitores de tela reais (NVDA, VoiceOver). O axe pega nomes, papéis e contraste, mas não substitui um teste manual.
- Safari e Firefox: o CI roda só Chromium. A rolagem guiada (`animation-timeline`) é ignorada onde não há suporte, e o conteúdo continua visível.

## CI

`.github/workflows/ci.yml` roda em push para `main` e `redesign/**` e em pull requests: `npm ci`, lint, typecheck, build e Playwright. Em falha, os traces ficam como artefato por 7 dias.
