import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import * as icons from "./icons";

const { IconIndustry } = icons;

const meta = preview.meta({
  component: IconIndustry,
  args: { size: 56 },
});

export const Gallery = meta.story({
  name: "Galeria",
  render: (args) => (
    <ul style={{ listStyle: "none", padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 24 }}>
      {Object.entries(icons).map(([name, Icon]) => (
        <li key={name} style={{ display: "grid", justifyItems: "center", gap: 8, color: "var(--vante-color-text-heading)" }}>
          <Icon {...args} />
          <code style={{ fontSize: 12 }}>{name}</code>
        </li>
      ))}
    </ul>
  ),
});

export const OnTeal = meta.story({
  name: "Sobre Teal",
  render: (args) => (
    <div data-vante-surface="teal" style={{ padding: 32, display: "flex", gap: 24, flexWrap: "wrap" }}>
      {Object.entries(icons).map(([name, Icon]) => (
        <Icon key={name} {...args} />
      ))}
    </div>
  ),
});

/** Com `label`, o ícone é anunciado por leitores de tela. Sem ele, é decorativo. */
export const Labelled = meta.story({
  name: "Com rótulo acessível",
  args: { label: "Indústria" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Indústria" })).toBeVisible();
  },
});
