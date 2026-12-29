# Bruno Romeiro — Blog v2

Blog e portfólio pessoal, desenvolvido em Astro, TypeScript e Tailwind CSS, com geração estática.

## Desenvolvimento

Requer Node.js 24.

```bash
npm ci
npm run dev
npm run check
npm run build
npm test
```

Os artigos ficam em `src/content/posts/` e são validados por uma coleção de conteúdo.
A versão inicial migra os dois artigos reais do repositório Gatsby, com suas datas originais e uma foto de perfil que já constava publicamente no projeto. Os exemplos do artigo sobre Jest são históricos.

## GitHub Pages

1. Inicializar o repositório com uma branch `main` contendo um README.
2. Adicionar a aplicação em `preview/initial` e abrir um PR para `main`.
3. Em Settings → Pages, selecionar **GitHub Actions** como fonte.
4. Em Settings → Environments → github-pages, permitir deploys da branch `main` e de `preview/*` (somente branches internas confiáveis). Não autorizar forks.
5. Executar novamente o workflow se a primeira tentativa tiver ocorrido antes da configuração do Pages.

O workflow publica o candidato em `https://brunoromeiro.github.io/blog-v2/preview/` (a URL só existe após o deploy). Se houver uma versão aprovada em main, ela permanece na raiz, e o candidato fica em /preview/. Caso contrário, a raiz apresenta uma página que aponta para o preview.

O PR executa checagem de tipos, build e testes sem privilégios de deploy. Depois de aprovado e integrado à main, o Pages publica a nova versão na raiz e encerra o preview. Nenhuma alteração de DNS é realizada nesse fluxo.

O ambiente cria apenas um preview ativo por vez. Para vários PRs simultâneos, use um fluxo de previews isolados por número de PR.

## Publicação futura no domínio próprio

Defina SITE_URL=https://brunoromeiro.com e SITE_BASE=/ para a build da produção no novo destino. Valide redirecionamentos de artigos antigos antes de trocar o DNS. O blog Gatsby atual não precisa ser alterado para avaliar o preview.

## Estrutura

- src/pages/index.astro: página longa com apresentação, artigos, sobre e projetos.
- src/pages/blog/: arquivo pesquisável, categorias e artigos estáticos.
- src/content/posts/: Markdown de conteúdo.
- src/layouts/: layout, navegação e metadados.
- src/styles/: tokens de design, responsividade e tema.
- .github/workflows/pages.yml: validação, build e prévia.

O projeto não utiliza APIs, cookies de rastreamento ou serviços pagos. O tema é salvo apenas no navegador.
