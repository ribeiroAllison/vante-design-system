import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { SiteFooter } from "./SiteFooter";

const meta = preview.meta({
  component: SiteFooter,
  parameters: { fullPage: true },
  args: {
    columns: [
      {
        label: "Rodapé",
        links: (
          <>
            <a href="#quem-somos">Quem somos</a>
            <a href="#ofertas">Ofertas</a>
            <a href="#cases">Cases</a>
          </>
        ),
      },
      {
        label: "Contato",
        links: (
          <>
            <a href="#carreira">Carreira</a>
            <a href="#contato">Fale conosco</a>
            <a href="https://www.linkedin.com">LinkedIn</a>
          </>
        ),
      },
    ],
    legal: "© 2026 Vante · Uma empresa do Peers Group · Política de privacidade",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("navigation", { name: "Contato" })).toBeVisible();
  },
});

export const WithoutLegal = meta.story({ name: "Sem linha legal", args: { legal: undefined } });
