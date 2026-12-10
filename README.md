# @vante/ui

Design system da **Vante** (Peers Group): tokens de marca e componentes React,
baseados no Vante Brand Book v2.1.

Funciona em projetos **Vite** e **Next.js** (App Router e Pages Router), com React 18 ou 19.

## Usar em um projeto

1. Configure o feed no `.npmrc` do projeto:

   ```
   @vante:registry=https://pkgs.dev.azure.com/peersconsulting/Vante/_packaging/vante-packages/npm/registry/
   ```

   Na máquina local, autentique com `npx vsts-npm-auth -config .npmrc` (Windows) ou
   gere um Personal Access Token com escopo *Packaging (Read)* e siga as instruções
   de "Connect to feed" do Azure Artifacts.

2. Instale:

   ```bash
   npm install @vante/ui
   ```

3. Importe o CSS uma vez na raiz da aplicação e use os componentes:

   ```tsx
   // Vite: src/main.tsx  |  Next.js: app/layout.tsx
   import "@vante/ui/styles.css";
   ```

   ```tsx
   import { Button } from "@vante/ui";

   <Button variant="primary">Iniciar projeto</Button>
   ```

4. Para seções escuras, marque o container. As cores dos componentes se ajustam às regras da marca:

   ```tsx
   <section data-vante-surface="teal">…</section>
   ```

Componentes de site institucional ficam em `@vante/ui/marketing`, ícones em `@vante/ui/icons`
e grafismos da marca em `@vante/ui/graphics`. Quer só os tokens (variáveis CSS)? Importe
`@vante/ui/tokens.css`.

### Fonte

A TG Haido Grotesk tem licença comercial e **não** vem no pacote. Carregue-a no projeto com
`@font-face` usando o nome de família `"TG Haido Grotesk"`. Sem ela, a biblioteca usa **Manrope**
(como nos mockups). Carregue também a **IBM Plex Mono** (eyebrows e dados):
`next/font/google` no Next.js, ou `@fontsource-variable/manrope` e `@fontsource/ibm-plex-mono` no Vite.

## Prova de conceito no GitHub

Enquanto os recursos do Azure não existem, o projeto também está no GitHub:

- **Storybook:** publicado no GitHub Pages a cada push na `main` (`.github/workflows/storybook.yml`).
- **Pacote sem registry:** cada tag `vX.Y.Z` gera uma release com o `.tgz` do pacote
  (`.github/workflows/release.yml`). Para instalar sem acesso ao feed do Azure:

  ```bash
  npm install https://github.com/ribeiroAllison/vante-design-system/releases/download/v0.1.1/vante-ui-0.1.1.tgz
  ```

O Azure DevOps continua sendo o destino oficial (feed `vante-packages` e pipeline).

## Desenvolver a biblioteca

```bash
npm install
npx playwright install chromium   # uma vez, para os testes
npm run dev                        # Storybook em http://localhost:6006
npm test                           # testes das stories + acessibilidade
npm run build                      # gera dist/
```

### Estrutura

```
src/
  tokens/tokens.css         variáveis da marca (primitivas e semânticas)
  styles/                   CSS base
  components/<Nome>/        base: sites e sistemas (@vante/ui)
  marketing/<Nome>/         site institucional (@vante/ui/marketing)
  icons/                    ícones (@vante/ui/icons)
  graphics/                 grafismos da marca (@vante/ui/graphics)
  pages/                    páginas de referência remontadas (só Storybook)
  <pasta>/<Nome>/
    <Nome>.tsx              componente
    <Nome>.module.css       estilos (só tokens semânticos)
    <Nome>.stories.tsx      variações + testes de interação
    index.ts
  docs/                     páginas de documentação do Storybook
```

### Regras para novos componentes

- Use apenas tokens **semânticos** (`--vante-color-text`, `--vante-color-action`…), nunca hex
  nem primitivos. É isso que faz o componente funcionar em superfícies claras e Teal.
- Toda variação ganha uma story; componentes interativos ganham `play` com asserções.
- Os testes rodam o axe: violação de acessibilidade quebra o build.
- Os mockups de página têm precedência sobre o brand book. Sem sombras decorativas ou glow.
- Ao receber um mockup novo, remonte a página em `src/pages/` só com componentes da biblioteca.

### Publicar uma versão

1. Em cada PR com mudança visível para quem usa a biblioteca, rode `npm run changeset`
   e descreva o que mudou (patch, minor ou major).
2. Para lançar, abra um PR de release rodando `npm run version`: ele aplica os changesets,
   sobe a versão no `package.json` e atualiza o `CHANGELOG.md`.
3. Ao fazer o merge desse PR na `main`, o pipeline (`azure-pipelines.yml`) publica a nova
   versão no feed. Merges sem versão nova não publicam nada.
