# Adicionando um projeto

Um projeto novo é uma entrada em `src/content/projects.ts` e uma pasta de imagens. Não é preciso mexer em componente, rota, sitemap ou tradução da interface: a listagem, o filtro, o estudo de caso, a navegação "próximo projeto", o sitemap e os metadados saem dos dados.

## 1. Imagens

Crie `public/projects/<slug>/` e coloque as imagens:

- **Capa**: `cover.jpg`, proporção próxima de 16:10, de 1600 a 1920px de largura. JPEG (qualidade ~88) porque a capa também é a imagem de Open Graph do estudo de caso e o LinkedIn não exibe WebP de forma confiável; no site o `next/image` converte para AVIF/WebP de qualquer jeito. A capa aparece numa moldura dentro de um painel na cor do projeto, recortada a partir do topo e cortada na borda inferior: deixe a parte importante da tela no alto.
- **Nomes e formato**: a pasta tem o nome do slug e cada arquivo um nome que diz o que mostra (`transactions.webp`, `lisa-map.webp`), não a ordem da captura. Galeria em WebP (qualidade ~86), no máximo 1920px de largura; capturas 2× costumam cair para metade do peso sem perder legibilidade. Não deixe em `public/projects/` arquivo que nenhum projeto usa: o teste `every file in public/projects is used by a project` falha.
- **Galeria**: outras telas do sistema, mapas, gráficos ou páginas de relatório. Não repita a capa. As miniaturas usam `object-contain` sobre o painel tingido, então nada é cortado: uma página de relatório em pé e um mapa largo aparecem inteiros. Escreva `caption` dizendo o que a imagem mostra ("Mapa LISA de …", "Página 3 do relatório técnico").
- Capture em build de produção (`npm run build && npm start`) ou no sistema publicado: em modo dev o Next.js mostra um selo "N" no canto da tela.
- Ao trocar uma imagem mantendo o mesmo nome, apague `.next/cache/images` antes de conferir localmente; o otimizador guarda a versão antiga pela URL.
- Antes de publicar, confira se a captura não mostra dados pessoais de outras pessoas (nomes, e-mails, RA, telefones).
- Se a imagem não for uma captura real do sistema (diagrama, arte, mock), marque `illustration: true`. O site mostra o rótulo "Ilustração" e uma nota no estudo de caso.

Sem imagens? Deixe `cover` de fora e `gallery: []`. O card mostra um placeholder com o nome do projeto, ou um diagrama de arquitetura se você preencher `diagram` (veja abaixo).

## 2. Dados

Copie este modelo para o fim do array `projects`:

```ts
{
  slug: "meu-projeto",                 // URL: /pt/projects/meu-projeto (minúsculas, hífens)
  title: { pt: "Meu Projeto", en: "My Project" },
  summary: {                           // uma frase; aparece nos cards
    pt: "…",
    en: "…",
  },
  description: {                       // parágrafo de visão geral do estudo de caso
    pt: "…",
    en: "…",
  },
  category: "academic",                // "academic" | "client" | "personal": a seção da listagem
  period: { pt: "Ago 2026", en: "Aug 2026" },  // igual ao da trajetória (testado)
  contribution: {                      // obrigatório: o que você fez, não o que a equipe fez
    description: { pt: "…", en: "…" },
  },
  status: "completed",                 // "completed" | "in-progress" | "in-validation" (pronto, em validação com o cliente) | "archived"
  visibility: "public",                // "draft" esconde o projeto do site inteiro
  featured: false,                     // true para aparecer na home (dois por categoria)
  order: 8,                            // posição na listagem, crescente
  technologies: ["TypeScript", "Node.js"],
  accent: "#0EA5E9",                 // opcional: cor de identidade (hex) do painel e dos marcadores
  cover: {
    src: "/projects/meu-projeto/cover.jpg",
    alt: { pt: "O que a imagem mostra", en: "What the image shows" },
  },
  gallery: [
    {
      src: "/projects/meu-projeto/tela.webp",
      alt: { pt: "…", en: "…" },
      caption: { pt: "…", en: "…" },   // opcional
    },
  ],
  repositoryUrl: "https://github.com/henriquepella/meu-projeto",  // opcional, só se for público
  privateSource: true,                 // opcional: projeto de cliente com código privado; o estudo de caso avisa
  demoUrl: "https://…",                                            // opcional
},
```

### Seções opcionais do estudo de caso

Inclua só o que for verdade e tiver conteúdo. Seção sem dado não aparece.

| Campo | Tipo | Seção |
|---|---|---|
| `context` | texto | Contexto (disciplina, equipe, prazo, cliente) |
| `problem` | texto | Problema |
| `objective` | texto | Objetivo |
| `solution` | texto | Como funciona |
| `architecture` | texto | Arquitetura |
| `features` | lista | Funcionalidades |
| `decisions` | lista | Detalhes técnicos |
| `challenges` | lista | Desafios |
| `results` | lista | Resultados (só números reais e verificáveis) |
| `learnings` | texto | Aprendizados |

Texto é `{ pt: "…", en: "…" }`; lista é `{ pt: ["…"], en: ["…"] }`.

### Diagrama no lugar da capa

Sem capturas, `diagram` desenha a arquitetura no painel do card e do estudo de caso, com o rótulo "Diagrama" e uma nota de que não é captura do sistema. Use só camadas e itens que já estão descritos em `contribution`, `solution` ou `technologies`; o DemandaTrack é o exemplo:

```ts
diagram: {
  layers: [                            // da esquerda para a direita; o diagrama foi pensado para 3
    { title: { pt: "Interface web", en: "Web interface" }, stack: "HTML, CSS, JavaScript",
      items: { pt: ["Login e cadastro"], en: ["Login and sign-up"] } },
    // …servidor, banco
  ],
  external: {                          // opcional: serviço externo, desenhado sob a 2ª camada
    title: { pt: "API de feriados", en: "Holidays API" },
    note: { pt: "Validação de prazo", en: "Deadline validation" },
  },
},
```

Quando a capa real existir, ela tem prioridade e o diagrama deixa de aparecer.

## 3. Destaque na home

A home mostra os projetos públicos com `featured: true`, em ordem de `order`, numa grade de duas colunas: dois acadêmicos, dois de clientes e dois pessoais (testado). Para trocar o destaque, ajuste `featured` e `order`.

As tecnologias de cada projeto ficam só no estudo de caso. O bloco "Habilidades" da home (`src/content/skills.ts`) lista apenas o que foi estudado, sem relação com os projetos.

## 4. Conferir e publicar

```bash
npm run dev            # confira /pt/projects/meu-projeto e /en/projects/meu-projeto
npm run typecheck      # o TypeScript acusa campo faltando ou tipo errado
npm run build
npm test               # inclui: slug único, textos nos dois idiomas, imagens existentes,
                       # estudo de caso renderiza, nada vaza horizontalmente em 320px
```

Para guardar um projeto ainda incompleto sem publicá-lo, use `visibility: "draft"`. Rascunhos não aparecem na listagem, não geram página (nem no `npm run dev`) e não entram no sitemap. Para pré-visualizar, troque para `"public"` localmente e volte antes do commit.
