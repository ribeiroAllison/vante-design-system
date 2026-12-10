import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { DescriptionList } from "./DescriptionList";

const items = [
  { term: "Dor de negócio", description: "O que impede o cliente de atingir suas metas." },
  { term: "Causas e processos", description: "Onde a dor nasce: processos, sistemas e decisões." },
  { term: "Dados disponíveis", description: "Quais dados existem, onde estão e com que qualidade." },
  { term: "Oportunidades de valor", description: "Ganhos em receita, custo, risco e experiência." },
];

const meta = preview.meta({
  component: DescriptionList,
  args: { items, style: { maxWidth: 520 } },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("term")).toHaveLength(4);
  },
});

export const OnTeal = meta.story({
  name: "Sobre Teal",
  render: (args) => (
    <div data-vante-surface="teal" style={{ padding: 40 }}>
      <DescriptionList {...args} />
    </div>
  ),
});

/** Sem itens (ex.: todos apagados no editor): renderiza a lista vazia, sem erro. */
export const Empty = meta.story({
  name: "Vazio",
  args: { items: [] },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("dl")).toBeInTheDocument();
    await expect(canvasElement.querySelectorAll("dt")).toHaveLength(0);
  },
});
