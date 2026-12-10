# @vante/ui

## 0.1.2

### Patch Changes

- DescriptionList, StepList, IconList e LogoGrid não quebram mais com a lista vazia
  ou ausente: `items`, `steps` e `logos` passam a ser opcionais, com `[]` como padrão.

## 0.1.1

### Patch Changes

- Compatibilidade com Next.js App Router e TypeScript 6:
  
  - Só o `SiteHeader` é Client Component (`"use client"`). Os demais componentes
    funcionam em Server Components, o que permite passar o `<Link>` do Next.js
    em `as` (ex.: `<CaseCard as={Link}>`).
  - Tipos para `@vante/ui/styles.css` e `@vante/ui/tokens.css`, evitando erro no
    import do CSS em projetos sem declaração de módulos `.css`.
  - Remove a margem padrão do `<body>`.

## 0.1.0

### Minor Changes

- Primeira versão do design system da Vante: tokens da marca, componentes base,
  componentes de marketing, ícones e grafismos, a partir do mockup da Home.
