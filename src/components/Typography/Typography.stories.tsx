import preview from "../../../.storybook/preview";
import { Eyebrow, Heading, Text } from "./Typography";

const meta = preview.meta({
  component: Heading,
  args: { children: "Do problema ao resultado." },
  argTypes: {
    variant: { control: "inline-radio", options: ["display", "statement", "title"] },
    size: { control: "inline-radio", options: ["xs", "sm", "md", "lg", "xl"] },
  },
});

/** Extra-bold em caixa alta, com trecho em peso fino. Usado nos títulos de seção. */
export const Statement = meta.story({
  args: {
    variant: "statement",
    size: "lg",
    children: (
      <>
        Tecnologia aplicada <Heading.Light>à dor do negócio.</Heading.Light>
      </>
    ),
  },
});

/** Semibold espaçado. Usado no hero e nos títulos dos cards de oferta. */
export const Display = meta.story({
  args: {
    as: "h1",
    variant: "display",
    size: "xl",
    children: "A Vante existe para que o plano chegue ao destino.",
  },
});

export const Title = meta.story({
  args: { as: "h3", variant: "title", size: "xs", children: "Expertise de mercado" },
});

export const Sizes = meta.story({
  name: "Tamanhos",
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <Heading key={size} {...args} size={size}>
          {size} · Conte o desafio <Heading.Light>do seu negócio.</Heading.Light>
        </Heading>
      ))}
    </div>
  ),
});

export const EyebrowLabel = meta.story({
  name: "Eyebrow",
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <Eyebrow>Quem somos</Eyebrow>
      <Heading>
        Tecnologia aplicada <Heading.Light>à dor do negócio.</Heading.Light>
      </Heading>
    </div>
  ),
});

export const TextSizes = meta.story({
  name: "Text",
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 640 }}>
      <Text size="xl">xl · Primeiro entendemos o problema. Depois, aplicamos a tecnologia certa.</Text>
      <Text size="lg">lg · A Vante faz parte do Peers Group e combina conhecimento de negócio.</Text>
      <Text size="md">md · O cliente navega o protótipo e valida os indicadores antes do contrato.</Text>
      <Text size="sm" tone="muted">sm muted · Squads as a Service · Managed Services · Support N1/N2</Text>
      <Text weight="bold">bold · Entender › Acelerar › Co-construir › Entregar</Text>
    </div>
  ),
});

export const OnTeal = meta.story({
  name: "Sobre Teal",
  render: () => (
    <div data-vante-surface="teal" style={{ padding: 40, display: "grid", gap: 24 }}>
      <Eyebrow>Por que a Vante</Eyebrow>
      <Heading>
        Da dor do negócio <Heading.Light>à entrega, sem&nbsp;desvios.</Heading.Light>
      </Heading>
      <Text size="lg" tone="muted">Para nuvem, dados e&nbsp;IA.</Text>
    </div>
  ),
});
