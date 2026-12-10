import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "../../components/Button";
import { SiteHeader } from "./SiteHeader";

const meta = preview.meta({
  component: SiteHeader,
  parameters: { fullPage: true },
  args: {
    links: (
      <>
        <a href="#quem-somos">Quem somos</a>
        <a href="#ofertas" aria-current="page">Ofertas</a>
        <a href="#cases">Cases</a>
        <a href="#carreira">Carreira</a>
      </>
    ),
    action: <Button href="#contato">Fale conosco</Button>,
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("navigation", { name: "Principal" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Ofertas" })).toHaveAttribute("aria-current", "page");
  },
});

export const Light = meta.story({ name: "Superfície clara", args: { surface: "light" } });

/** No mobile, a navegação fica atrás de um botão de menu. */
export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("button", { name: "Abrir menu" });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);
    await expect(canvas.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
  },
});
