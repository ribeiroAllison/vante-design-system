import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Tagline } from "./Tagline";

const meta = preview.meta({
  component: Tagline,
  parameters: { fullPage: true },
});

export const Lime = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Planejamento › Execução/)).toBeVisible();
  },
});

export const Teal = meta.story({ args: { surface: "teal" } });

export const CustomItems = meta.story({
  name: "Outros termos",
  args: { items: ["Entender", "Acelerar", "Co-construir", "Entregar"] },
});
