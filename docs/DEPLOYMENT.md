# Deploy

O site roda na Vercel, ligado ao repositório `henriquepella/portfolio`. Pushes para `main` publicam em produção; qualquer outra branch gera um preview.

## Variáveis de ambiente na Vercel

*Project Settings → Environment Variables*:

| Variável | Production | Preview | Observação |
|---|---|---|---|
| `FORMSUBMIT_ID` | recomendado | recomendado | Mesmo valor da `NEXT_PUBLIC_FORMSUBMIT_ID` atual. Server-only |
| `NEXT_PUBLIC_FORMSUBMIT_ID` | já existe | — | Continua funcionando; remova depois de criar `FORMSUBMIT_ID` |
| `GITHUB_TOKEN` | opcional | opcional | Token fine-grained sem permissões |
| `NEXT_PUBLIC_SITE_URL` | só com domínio próprio | — | Sem ela, usa o domínio de produção da Vercel |

Nada disso precisa existir para o build passar.

## Previews não são indexados

Fora de produção (`VERCEL_ENV` diferente de `production`), `robots.txt` bloqueia tudo e toda página sai com `noindex, nofollow`. Em produção, as páginas são indexáveis e o sitemap fica em `/sitemap.xml`.

## Checklist antes de publicar a V2

No preview da branch `redesign/v2`:

1. **Formulário de contato, envio real (o único passo que os testes não cobrem).** Envie uma mensagem e confira se ela chega. Mudou uma coisa em relação à V1: o envio sai do servidor da Vercel, não do navegador. O endpoint manda `Origin` e `Referer` do site, mas o FormSubmit pode recusar chamadas de servidor. Se recusar, o formulário mostra o erro com o e-mail direto (nunca um falso sucesso), e a alternativa é trocar para um provedor com chave de API, como Resend. Isso exige criar uma conta, então fica para você decidir.
2. Troque o idioma em uma página interna e confira se continua na mesma página.
3. Baixe os dois currículos.
4. Abra `/pt/opengraph-image` e `/en/opengraph-image`.
5. Cole a URL do preview no [PageSpeed Insights](https://pagespeed.web.dev) para ter números de desempenho de referência (as medições locais estão no relatório, com as ressalvas).

## Publicando

Depois de aprovar o preview, abra um pull request de `redesign/v2` para `main` e faça o merge. A Vercel publica sozinha.

Para reverter: *Deployments*, escolha o deploy anterior e use **Promote to Production**. Nada no banco ou em serviços externos depende da versão, então voltar é imediato.

## Depois de publicar

- Confira `https://<domínio>/robots.txt` (deve permitir) e `/sitemap.xml`.
- Envie o sitemap no Google Search Console, se usar.
- As URLs da V1 eram todas âncoras na raiz (`/#projetos` etc.). `/` agora redireciona para `/pt` ou `/en`, e as âncoras continuam existindo na home, então links antigos seguem funcionando.
