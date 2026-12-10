import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "../../components/Button";
import { Trajectories } from "../../graphics";
import { Hero } from "./Hero";

const meta = preview.meta({
  component: Hero,
  parameters: { fullPage: true },
  args: {
    title: "A Vante existe para que o plano chegue ao destino.",
    description:
      "Resolvemos problemas de negócio com tecnologia aplicada de forma pragmática: do entendimento do problema à solução funcionando e gerando valor.",
    backgroundImage: "/mock/hero-mar.webp",
    actions: (
      <>
        <Button href="#contato">Fale conosco</Button>
        <Button href="#ofertas" variant="outline">Conheça as ofertas</Button>
      </>
    ),
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toBeVisible();
  },
});

export const WithoutImage = meta.story({ name: "Sem foto", args: { backgroundImage: undefined } });

export const WithTrajectories = meta.story({
  name: "Com Trajetórias",
  args: { graphic: <Trajectories lines={5} /> },
});

export const WithoutGraphic = meta.story({ name: "Sem grafismo", args: { graphic: null } });
