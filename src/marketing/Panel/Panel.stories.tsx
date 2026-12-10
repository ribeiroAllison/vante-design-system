import preview from "../../../.storybook/preview";
import { DescriptionList } from "../../components/DescriptionList";
import { StepList } from "../../components/StepList";
import { Panel } from "./Panel";

const meta = preview.meta({
  component: Panel,
  args: { style: { maxWidth: 560 } },
});

export const Teal = meta.story({
  args: {
    illustration: { src: "/mock/ilustra-peers.png", alt: "Ilustração: três pessoas diante de um painel com um organograma." },
    eyebrow: "Know-how",
    title: "Peers Group",
    children: (
      <DescriptionList
        items={[
          { term: "Dor de negócio", description: "O que impede o cliente de atingir suas metas." },
          { term: "Causas e processos", description: "Onde a dor nasce: processos, sistemas e decisões." },
        ]}
      />
    ),
  },
});

export const Outlined = meta.story({
  args: {
    variant: "outlined",
    illustration: { src: "/mock/ilustra-codeai.png", alt: "Ilustração: esteira com blocos Lime e agentes de IA.", width: 180 },
    eyebrow: "Planejamento acelerado",
    title: "Code.ai",
    children: (
      <StepList
        steps={[
          "Estrutura as entrevistas e sintetiza os insights do negócio.",
          "Define rapidamente a necessidade e o mapa de dores.",
          "Gera o protótipo: o cliente vê a dor sendo resolvida.",
        ]}
      />
    ),
  },
});

export const WithoutIllustration = meta.story({
  name: "Sem ilustração",
  args: { eyebrow: "Know-how", title: "Peers Group", children: <p>Conteúdo livre.</p> },
});
