import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { StepList } from "./StepList";

const meta = preview.meta({
  component: StepList,
  args: {
    style: { maxWidth: 480 },
    steps: [
      "Estrutura as entrevistas e sintetiza os insights do negócio.",
      "Define rapidamente a necessidade e o mapa de dores.",
      "Gera o protótipo: o cliente vê a dor sendo resolvida.",
      "Propõe uma arquitetura pragmática, sem superdimensionar.",
      "Produz a primeira versão da proposta e do roadmap.",
    ],
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(5);
  },
});

export const TwoSteps = meta.story({
  name: "Dois passos",
  args: { steps: ["Entender o problema.", "Entregar a solução."] },
});

export const OnTeal = meta.story({
  name: "Sobre Teal",
  render: (args) => (
    <div data-vante-surface="teal" style={{ padding: 40 }}>
      <StepList {...args} />
    </div>
  ),
});

/** Sem passos: renderiza a lista vazia, sem erro. */
export const Empty = meta.story({
  name: "Vazio",
  args: { steps: [] },
  play: async ({ canvas }) => {
    await expect(canvas.queryAllByRole("listitem")).toHaveLength(0);
  },
});
