import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
  ],
  framework: "@storybook/react-vite",
  // Fotos e ilustrações do mockup, usadas só nas stories.
  staticDirs: ["./public"],
  // O plugin de tipos (vite-plugin-dts) é só para o build da biblioteca:
  // no Storybook ele geraria .d.ts soltos dentro do storybook-static.
  viteFinal: (config) => ({
    ...config,
    plugins: (config.plugins ?? []).flat().filter(
      (plugin) => !(plugin && typeof plugin === "object" && "name" in plugin && /dts/i.test(String(plugin.name))),
    ),
  }),
});
