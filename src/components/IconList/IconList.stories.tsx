import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import {
  IconAgro,
  IconEducation,
  IconFinance,
  IconHealth,
  IconNaturalResources,
  IconPrivateEquity,
  IconRetail,
} from "../../icons";
import { IconList } from "./IconList";

const items = [
  { icon: <IconFinance size={20} />, label: "Serviços Financeiros" },
  { icon: <IconHealth size={20} />, label: "Saúde" },
  { icon: <IconPrivateEquity size={20} />, label: "Private Equity" },
  { icon: <IconRetail size={20} />, label: "Varejo" },
  { icon: <IconEducation size={20} />, label: "Educação" },
  { icon: <IconAgro size={20} />, label: "Agro, F&B e Consumo" },
  { icon: <IconNaturalResources size={20} />, label: "Recursos Naturais e Utilities" },
];

const meta = preview.meta({
  component: IconList,
  args: { items, ordered: true },
});

export const TwoColumnsOnTeal = meta.story({
  name: "Duas colunas sobre Teal",
  args: { columns: 2 },
  render: (args) => (
    <div data-vante-surface="teal" style={{ padding: 40 }}>
      <IconList {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(7);
  },
});

export const OneColumn = meta.story({
  name: "Uma coluna",
  args: { columns: 1, style: { maxWidth: 360 } },
});

/** Sem itens: renderiza a lista vazia, sem erro. */
export const Empty = meta.story({
  name: "Vazio",
  args: { items: [], columns: 2 },
  play: async ({ canvas }) => {
    await expect(canvas.queryAllByRole("listitem")).toHaveLength(0);
  },
});
