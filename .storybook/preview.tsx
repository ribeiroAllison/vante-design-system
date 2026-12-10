import { definePreview } from "@storybook/react-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "../src/styles/index.css";

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  globalTypes: {
    surface: {
      description: "Superfície da marca",
      toolbar: {
        title: "Superfície",
        icon: "paintbrush",
        items: [
          { value: "light", title: "Branco" },
          { value: "subtle", title: "Cinza" },
          { value: "teal", title: "Deep Teal" },
          { value: "teal-dark", title: "Deep Teal Dark" },
          { value: "lime", title: "Lime" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { surface: "light" },
  decorators: [
    (Story, { globals, parameters }) =>
      parameters.fullPage ? (
        <Story />
      ) : (
        <div
          data-vante-surface={globals.surface}
          style={{ padding: 24, minHeight: "100vh", boxSizing: "border-box" }}
        >
          <Story />
        </div>
      ),
  ],
  parameters: {
    layout: "fullscreen",
    a11y: { test: "error" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
