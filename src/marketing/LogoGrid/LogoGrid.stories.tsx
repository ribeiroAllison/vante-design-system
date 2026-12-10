import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { LogoGrid } from "./LogoGrid";

const meta = preview.meta({
  component: LogoGrid,
  args: {
    logos: [
      { src: "mock/parceiro-google-cloud.png", alt: "Google Cloud" },
      { src: "mock/parceiro-databricks.png", alt: "Databricks" },
    ],
  },
});

export const OnTeal = meta.story({
  name: "Sobre Teal",
  decorators: [(Story) => <div data-vante-surface="teal" style={{ padding: 32 }}><Story /></div>],
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Databricks" })).toBeVisible();
  },
});

export const WithLinks = meta.story({
  name: "Com links",
  args: {
    logos: [
      { src: "mock/parceiro-google-cloud.png", alt: "Google Cloud", href: "https://cloud.google.com" },
      { src: "mock/parceiro-databricks.png", alt: "Databricks", href: "https://www.databricks.com" },
    ],
  },
  decorators: [(Story) => <div data-vante-surface="teal-dark" style={{ padding: 32 }}><Story /></div>],
});

/** Sem logos: renderiza a grade vazia, sem erro. */
export const Empty = meta.story({
  name: "Vazio",
  args: { logos: [] },
  play: async ({ canvas }) => {
    await expect(canvas.queryAllByRole("img")).toHaveLength(0);
  },
});
