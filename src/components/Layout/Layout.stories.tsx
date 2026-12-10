import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "../Button";
import { Section, SectionHeader } from "./Layout";

const meta = preview.meta({
  component: Section,
  parameters: { fullPage: true },
  argTypes: {
    surface: { control: "inline-radio", options: ["light", "subtle", "teal", "teal-dark", "lime"] },
    spacing: { control: "inline-radio", options: ["none", "sm", "md"] },
  },
  args: {
    children: (
      <SectionHeader
        eyebrow="O que fazemos"
        title="Dois pilares. Uma proposta integrada."
        description="Cada negócio está em um momento. Às vezes falta a solução tecnológica; às vezes, um time especializado e disponível para executar."
      />
    ),
  },
});

export const Light = meta.story({ args: { surface: "light" } });
export const Subtle = meta.story({ args: { surface: "subtle" } });
export const Teal = meta.story({ args: { surface: "teal" } });
export const TealDark = meta.story({ args: { surface: "teal-dark" } });

export const HeaderWithAction = meta.story({
  name: "SectionHeader com ação",
  args: {
    surface: "subtle",
    children: (
      <SectionHeader
        eyebrow="Cases"
        title="Do problema ao resultado."
        description="Situações reais de clientes, da dor do negócio à solução em operação."
        action={
          <Button href="#cases" withArrow>
            Ver todos os cases
          </Button>
        }
      />
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2, name: "Do problema ao resultado." })).toBeVisible();
    await expect(canvas.getByRole("link", { name: /Ver todos os cases/ })).toBeVisible();
  },
});
