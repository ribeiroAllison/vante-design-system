import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Eyebrow, Heading, Text } from "../Typography";
import { Card, cardMediaClassName } from "./Card";

const meta = preview.meta({
  component: Card,
  argTypes: {
    variant: { control: "inline-radio", options: ["plain", "outlined", "teal", "teal-dark", "lime"] },
    padding: { control: "inline-radio", options: ["none", "sm", "md", "lg"] },
  },
  args: {
    style: { maxWidth: 420 },
    children: (
      <>
        <Eyebrow>Planejamento acelerado</Eyebrow>
        <Heading as="h3" variant="display" size="sm">
          Code.ai
        </Heading>
        <Text>Estrutura as entrevistas e sintetiza os insights do negócio.</Text>
      </>
    ),
  },
});

export const Outlined = meta.story({ args: { variant: "outlined" } });
export const Teal = meta.story({ args: { variant: "teal" } });
export const TealDark = meta.story({ args: { variant: "teal-dark" } });
export const Lime = meta.story({ args: { variant: "lime" } });

/** Branco sem borda, para usar sobre fundo Teal ou cinza. */
export const PlainOnTeal = meta.story({
  name: "Plain sobre Teal",
  render: (args) => (
    <div data-vante-surface="teal" style={{ padding: 32 }}>
      <Card {...args} variant="plain" />
    </div>
  ),
});

export const WithMedia = meta.story({
  name: "Com imagem e link",
  args: {
    variant: "teal",
    padding: "lg",
    href: "#ofertas",
    media: (
      <img
        src="/mock/oferta-digital.webp"
        alt="Profissional usando um notebook diante de uma janela para o mar."
        className={cardMediaClassName}
        style={{ height: 240 }}
      />
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link")).toHaveAttribute("href", "#ofertas");
  },
});
