import { expect, fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "./Button";

const meta = preview.meta({
  component: Button,
  args: {
    children: "Fale conosco",
    onClick: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "solid", "outline", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
});

export const Primary = meta.story({
  args: { variant: "primary" },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Fale conosco" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

export const Solid = meta.story({
  args: { variant: "solid", children: "Enviar", type: "submit" },
});

export const Outline = meta.story({
  args: { variant: "outline", children: "Conheça as ofertas" },
});

export const Ghost = meta.story({
  args: { variant: "ghost", children: "Cancelar" },
});

export const WithArrow = meta.story({
  name: "Com seta",
  args: { withArrow: true, children: "Conheça a Vante" },
});

export const AsLink = meta.story({
  name: "Como link",
  args: { href: "#contato", withArrow: true, children: "Ver todos os cases" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /Ver todos os cases/ })).toHaveAttribute(
      "href",
      "#contato",
    );
  },
});

export const Sizes = meta.story({
  name: "Tamanhos",
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Button {...args} size="sm">Pequeno</Button>
      <Button {...args} size="md">Médio</Button>
      <Button {...args} size="lg">Grande</Button>
    </div>
  ),
});

export const Loading = meta.story({
  args: { loading: true, children: "Enviando" },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Enviando" });
    await expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Fale conosco" })).toBeDisabled();
  },
});

export const FullWidth = meta.story({
  args: { fullWidth: true },
});

/** As cores se ajustam à superfície: sobre Teal, o sólido fica branco e o contorno, claro. */
export const AllVariantsOnTeal = meta.story({
  name: "Todas as variantes sobre Teal",
  render: (args) => (
    <div data-vante-surface="teal" style={{ padding: 32, display: "flex", gap: 16, flexWrap: "wrap" }}>
      <Button {...args} variant="primary">Fale conosco</Button>
      <Button {...args} variant="solid">Sólido</Button>
      <Button {...args} variant="outline">Conheça as ofertas</Button>
      <Button {...args} variant="ghost">Ghost</Button>
    </div>
  ),
});
