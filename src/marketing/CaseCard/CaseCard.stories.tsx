import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { CaseCard } from "./CaseCard";

const meta = preview.meta({
  component: CaseCard,
  args: {
    href: "#case",
    image: { src: "/mock/case-pricing.webp", alt: "" },
    meta: "Serviços Financeiros · Legacy Modernization",
    title: "Pricing modernizado",
    description: "Entregas incrementais, com valor gerado a cada entrega.",
  },
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link")).toHaveAttribute("href", "#case");
  },
});

export const OnSubtle = meta.story({
  name: "Sobre cinza",
  decorators: [(Story) => <div data-vante-surface="subtle" style={{ padding: 32 }}><Story /></div>],
});

export const WithoutImage = meta.story({ name: "Sem imagem", args: { image: undefined } });
