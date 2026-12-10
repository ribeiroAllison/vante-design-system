import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Logo } from "./Logo";

const meta = preview.meta({
  component: Logo,
  argTypes: {
    tone: { control: "inline-radio", options: ["auto", "white", "teal", "teal-dark"] },
  },
});

/** `auto` segue a superfície: Deep Teal no claro, branco no Teal. */
export const Auto = meta.story({
  args: { tone: "auto" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "VANTE Peers Group" })).toBeVisible();
  },
});

export const OnTealDark = meta.story({
  name: "Sobre Teal Dark",
  render: (args) => (
    <div data-vante-surface="teal-dark" style={{ padding: 32 }}>
      <Logo {...args} />
    </div>
  ),
});

export const Tones = meta.story({
  name: "Cores",
  render: () => (
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
      <div style={{ padding: 24, background: "var(--vante-white)", border: "1px solid var(--peers-blue-04)" }}>
        <Logo tone="teal" />
      </div>
      <div style={{ padding: 24, background: "var(--vante-white)", border: "1px solid var(--peers-blue-04)" }}>
        <Logo tone="teal-dark" />
      </div>
      <div style={{ padding: 24, background: "var(--vante-teal)" }}>
        <Logo tone="white" />
      </div>
    </div>
  ),
});

export const MinimumSize = meta.story({
  name: "Tamanho mínimo digital",
  args: { width: 160 },
});
