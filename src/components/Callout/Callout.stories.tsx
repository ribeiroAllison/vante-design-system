import preview from "../../../.storybook/preview";
import { Callout } from "./Callout";

const meta = preview.meta({
  component: Callout,
  args: {
    label: "IA com propósito",
    children:
      "IA para acelerar o projeto e, principalmente, para o usuário: sempre dentro de uma solução, nunca IA pela IA.",
  },
  argTypes: {
    surface: { control: "inline-radio", options: ["lime", "teal", "teal-dark", "subtle"] },
  },
});

export const Lime = meta.story({ args: { surface: "lime" } });
export const Teal = meta.story({ args: { surface: "teal" } });
export const Subtle = meta.story({ args: { surface: "subtle" } });
export const WithoutLabel = meta.story({ name: "Sem rótulo", args: { label: undefined } });
