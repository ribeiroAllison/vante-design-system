import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { IconIndustry, IconProcess } from "../../icons";
import { FeatureCard } from "./FeatureCard";

const meta = preview.meta({
  component: FeatureCard,
  args: {
    icon: <IconIndustry size={56} />,
    title: "Expertise de mercado",
    children: (
      <p>
        Com o know-how de indústria do Peers Group em cada projeto, entendemos contexto, processos e
        indicadores antes de&nbsp;propor a&nbsp;solução.
      </p>
    ),
    style: { maxWidth: 300 },
  },
});

export const OnTeal = meta.story({
  name: "Sobre Teal",
  render: (args) => (
    <div data-vante-surface="teal" style={{ padding: 40 }}>
      <FeatureCard {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 3, name: "Expertise de mercado" })).toBeVisible();
  },
});

export const WithExtraLine = meta.story({
  name: "Com destaque",
  args: {
    icon: <IconProcess size={56} />,
    title: "Metodologia própria",
    variant: "outlined",
    children: (
      <>
        <p>O cliente navega o protótipo e valida os indicadores antes do&nbsp;contrato.</p>
        <p style={{ fontWeight: 700, color: "var(--vante-color-text-heading)" }}>
          Entender › Acelerar › Co-construir ›&nbsp;Entregar
        </p>
      </>
    ),
  },
});
