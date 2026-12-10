import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { OfferCard } from "./OfferCard";

const meta = preview.meta({
  component: OfferCard,
  args: {
    href: "#ofertas",
    image: {
      src: "/mock/oferta-digital.webp",
      alt: "Profissional de costas usando um notebook, diante de uma janela ampla para o mar.",
      position: "center 55%",
    },
    eyebrow: "Quando falta solução",
    title: "Digital & AI Products",
    description: "Do problema de negócio à solução funcionando, com dados e IA.",
    details:
      "Discovery & Business Design · AI-Driven Legacy Modernization · AI-Powered Solutions · Digital Products & Custom Applications",
  },
  decorators: [(Story) => <div style={{ maxWidth: 560 }}><Story /></div>],
});

export const Teal = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link")).toHaveAttribute("href", "#ofertas");
    await expect(canvas.getByRole("heading", { level: 3 })).toHaveTextContent("Digital & AI");
  },
});

export const TealDark = meta.story({
  args: {
    variant: "teal-dark",
    image: { src: "/mock/oferta-solutions.webp", alt: "Duas pessoas subindo uma escadaria de concreto.", position: "center 60%" },
    eyebrow: "Quando falta capacidade",
    title: "Solutions",
    description: "Capacidade para executar, com pessoas, processos e tecnologia.",
    details: "Squads as a Service · AI-Augmented Development · Managed Services · Support N1/N2",
  },
});

export const WithoutImage = meta.story({ name: "Sem imagem", args: { image: undefined } });
