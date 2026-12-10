import type { CSSProperties } from "react";
import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import {
  Button,
  Callout,
  Card,
  Checkbox,
  DescriptionList,
  Eyebrow,
  Heading,
  IconList,
  Section,
  SectionHeader,
  SelectField,
  StepList,
  Text,
  TextareaField,
  TextField,
} from "../index";
import {
  CaseCard,
  FeatureCard,
  Hero,
  LogoGrid,
  OfferCard,
  Panel,
  SiteFooter,
  SiteHeader,
  Tagline,
} from "../marketing";
import {
  IconAgro,
  IconEducation,
  IconFinance,
  IconGauge,
  IconHealth,
  IconIdea,
  IconIndustry,
  IconNaturalResources,
  IconPrivateEquity,
  IconProcess,
  IconRetail,
} from "../icons";
import { Trajectories } from "../graphics";

/*
 * Reconstrução da "01 · Home" usando só componentes da biblioteca.
 * O único CSS local é de layout (grids e colunas da página).
 */

const row: CSSProperties = { display: "flex", flexWrap: "wrap", gap: 72, alignItems: "flex-start" };
const grid = (min: number, gap = 24): CSSProperties => ({
  display: "grid",
  gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))`,
  gap,
});

function HomePage() {
  return (
    <>
      <SiteHeader
        links={
          <>
            <a href="#quem-somos">Quem somos</a>
            <a href="#ofertas">Ofertas</a>
            <a href="#cases">Cases</a>
            <a href="#carreira">Carreira</a>
          </>
        }
        action={<Button href="#fale-conosco">Fale conosco</Button>}
      />

      <main>
        <Hero
          title="A Vante existe para que o plano chegue ao&nbsp;destino."
          description="Resolvemos problemas de negócio com tecnologia aplicada de forma pragmática: do entendimento do problema à solução funcionando e gerando valor."
          backgroundImage="/mock/hero-mar.webp"
          actions={
            <>
              <Button href="#fale-conosco">Fale conosco</Button>
              <Button href="#ofertas" variant="outline">Conheça as ofertas</Button>
            </>
          }
        />

        <Section id="quem-somos" aria-labelledby="quem-somos-titulo">
          <div style={row}>
            <div style={{ flex: "1.3 1 460px", display: "flex", flexDirection: "column", gap: 24 }}>
              <Eyebrow>Quem somos</Eyebrow>
              <Heading id="quem-somos-titulo">
                Tecnologia aplicada
                <br />
                <Heading.Light>
                  à dor do
                  <br />
                  negócio.
                </Heading.Light>
              </Heading>
            </div>
            <div style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", gap: 28 }}>
              <div style={{ display: "grid", gap: 18 }}>
                <Text size="lg">
                  A Vante faz parte do Peers Group e combina conhecimento de negócio, competência
                  tecnológica e capacidade de execução para transformar desafios de negócio em soluções
                  que funcionam e geram resultado e valor real para o negócio.
                </Text>
                <Text size="lg">
                  Somos conduzidos pela mesma gestão executiva da Peers e trazemos o conhecimento do
                  grupo em múltiplas indústrias. Por isso, partimos sempre da dor do negócio e, a partir
                  dela, definimos e implementamos a tecnologia mais adequada.
                </Text>
              </div>
              <div>
                <Button href="#quem-somos" withArrow>Conheça a Vante</Button>
              </div>
            </div>
          </div>
        </Section>

        <Section surface="teal" spacing="sm" aria-labelledby="parceiros-titulo">
          <div style={{ ...row, gap: 40, alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ flex: "1 1 320px", maxWidth: 420, display: "grid", gap: 16 }}>
              <Eyebrow>Nossos parceiros</Eyebrow>
              <Heading id="parceiros-titulo" size="md">
                Parcerias <Heading.Light>de&nbsp;tecnologia</Heading.Light>
              </Heading>
              <Text size="lg" tone="muted">Para nuvem, dados e&nbsp;IA.</Text>
            </div>
            <LogoGrid
              style={{ flex: "1.4 1 520px" }}
              logos={[
                { src: "/mock/parceiro-google-cloud.png", alt: "Google Cloud" },
                { src: "/mock/parceiro-databricks.png", alt: "Databricks" },
              ]}
            />
          </div>
        </Section>

        <Section id="ofertas" surface="subtle">
          <SectionHeader
            eyebrow="O que fazemos"
            title={
              <>
                Dois pilares.
                <br />
                <Heading.Light>Uma proposta integrada.</Heading.Light>
              </>
            }
            description="Cada negócio está em um momento. Às vezes falta a solução tecnológica; às vezes, um time especializado e disponível para executar. A Vante atua nos dois."
          />
          <div style={grid(420)}>
            <OfferCard
              href="#ofertas"
              image={{
                src: "/mock/oferta-digital.webp",
                alt: "Profissional de costas usando um notebook com um painel de produto digital, diante de uma janela ampla para o mar.",
                position: "center 55%",
              }}
              eyebrow="Quando falta solução"
              title="Digital & AI&nbsp;Products"
              description="Do problema de negócio à solução funcionando, com dados e IA."
              details="Discovery & Business Design · AI-Driven Legacy Modernization · AI-Powered Solutions · Digital Products & Custom Applications · Hyperautomation & Intelligent Processes · Intelligent Operations & Computer Vision · Market Expertise & Capabilities"
            />
            <OfferCard
              href="#ofertas"
              variant="teal-dark"
              image={{
                src: "/mock/oferta-solutions.webp",
                alt: "Duas pessoas subindo juntas uma escadaria de concreto sob céu azul.",
                position: "center 60%",
              }}
              eyebrow="Quando falta capacidade"
              title="Solutions"
              description="Capacidade para executar, com pessoas, processos e tecnologia, da estratégia à operação."
              details="Squads as a Service · AI-Augmented Development · Managed Services · Support N1/N2 · Agile Coaching & PMO · Professional Services"
            />
          </div>
        </Section>

        <Section surface="teal">
          <SectionHeader
            eyebrow="Por que a Vante"
            title={
              <>
                Da dor do negócio
                <br />
                <Heading.Light>à entrega, sem&nbsp;desvios.</Heading.Light>
              </>
            }
          />
          <div style={grid(240, 20)}>
            <FeatureCard icon={<IconIndustry size={56} />} title="Expertise de mercado">
              <p>Com o know-how de indústria do Peers Group em cada projeto, entendemos contexto, processos e indicadores antes de&nbsp;propor a&nbsp;solução.</p>
            </FeatureCard>
            <FeatureCard icon={<IconProcess size={56} />} title="Metodologia própria">
              <p>O cliente navega o protótipo e valida os indicadores antes do&nbsp;contrato.</p>
              <Text weight="bold" style={{ color: "var(--vante-color-text-heading)", marginTop: 14 }}>
                Entender › Acelerar › Co-construir ›&nbsp;Entregar
              </Text>
            </FeatureCard>
            <FeatureCard icon={<IconGauge size={56} />} title="Ferramentas aceleradoras">
              <p>Code.ai e Backstage encurtam o caminho entre o problema e a solução, sem abrir mão da&nbsp;qualidade.</p>
            </FeatureCard>
            <FeatureCard icon={<IconIdea size={56} />} title="Inovação no DNA">
              <p>IA generativa e agentes embarcados em todas as ofertas, do discovery à operação. IA como meio, sempre dentro de uma&nbsp;solução.</p>
            </FeatureCard>
          </div>
        </Section>

        <Tagline />

        <Section aria-label="Know-how Peers + Agentes de IA">
          <SectionHeader
            titleSize="lg"
            title={
              <>
                Know-how Peers + agentes de&nbsp;IA:
                <br />
                <Heading.Light>do problema à&nbsp;solução.</Heading.Light>
              </>
            }
          />
          <div style={grid(460, 32)}>
            <Panel
              illustration={{ src: "/mock/ilustra-peers.png", alt: "Ilustração: três pessoas diante de um painel de vidro com um organograma." }}
              eyebrow="Know-how"
              title="Peers Group"
            >
              <DescriptionList
                items={[
                  { term: "Dor de negócio", description: "O que impede o cliente de atingir suas metas." },
                  { term: "Causas e processos", description: "Onde a dor nasce: processos, sistemas e decisões." },
                  { term: "Dados disponíveis", description: "Quais dados existem, onde estão e com que qualidade." },
                  { term: "Oportunidades de valor", description: "Ganhos em receita, custo, risco e experiência." },
                  { term: "Hipóteses de solução", description: "Tecnologia, dados e IA priorizados por valor." },
                ]}
              />
            </Panel>
            <Panel
              variant="outlined"
              illustration={{ src: "/mock/ilustra-codeai.png", alt: "Ilustração: esteira com blocos Lime e dois balões de agentes de IA.", width: 180 }}
              eyebrow="Planejamento acelerado"
              title="Code.ai"
            >
              <div style={{ borderTop: "1px solid var(--vante-color-divider)", paddingTop: 18 }}>
                <StepList
                  steps={[
                    "Estrutura as entrevistas e sintetiza os insights do negócio.",
                    "Define rapidamente a necessidade e o mapa de dores.",
                    "Gera o protótipo: o cliente vê a dor sendo resolvida.",
                    "Propõe uma arquitetura pragmática, sem superdimensionar.",
                    "Produz a primeira versão da proposta e do roadmap.",
                  ]}
                />
              </div>
            </Panel>
          </div>
          <Callout label="IA com propósito" style={{ marginTop: 32 }}>
            IA para acelerar o projeto e, principalmente, para o usuário: sempre dentro de uma solução,
            nunca IA pela&nbsp;IA.
          </Callout>
        </Section>

        <Section surface="teal" aria-labelledby="industrias-titulo">
          <div style={row}>
            <div style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: 24 }}>
              <Eyebrow>Indústrias</Eyebrow>
              <Heading id="industrias-titulo">7 setores.</Heading>
              <Heading as="p" size="sm">
                <Heading.Light>Conhecimento que atravessa&nbsp;indústrias.</Heading.Light>
              </Heading>
            </div>
            <IconList
              ordered
              columns={2}
              style={{ flex: "1.3 1 520px" }}
              items={[
                { icon: <IconFinance size={20} />, label: "Serviços Financeiros" },
                { icon: <IconHealth size={20} />, label: "Saúde" },
                { icon: <IconPrivateEquity size={20} />, label: "Private Equity" },
                { icon: <IconRetail size={20} />, label: "Varejo" },
                { icon: <IconEducation size={20} />, label: "Educação" },
                { icon: <IconAgro size={20} />, label: "Agro, F&B e Consumo" },
                { icon: <IconNaturalResources size={20} />, label: "Recursos Naturais e Utilities" },
              ]}
            />
          </div>
        </Section>

        <Section id="cases" surface="subtle">
          <SectionHeader
            eyebrow="Cases"
            title={<>Do problema <Heading.Light>ao&nbsp;resultado.</Heading.Light></>}
            description="Situações reais de clientes, da dor do negócio à solução em operação. Veja como aplicamos a tecnologia certa para gerar resultado concreto."
            action={<Button href="#cases" withArrow>Ver todos os cases</Button>}
          />
          <div style={grid(300)}>
            <CaseCard
              href="#case"
              image={{ src: "/mock/case-pricing.webp", alt: "" }}
              meta="Serviços Financeiros · Legacy&nbsp;Modernization"
              title="Pricing modernizado"
              description="Entregas incrementais, com valor gerado a cada entrega."
            />
            <CaseCard
              href="#case"
              image={{ src: "/mock/case-reputacao.webp", alt: "" }}
              meta="Saneamento · Digital Products"
              title="Painel executivo de reputação"
              description="Uma leitura única da reputação da empresa, para apoiar as decisões do Conselho."
            />
            <CaseCard
              href="#case"
              image={{ src: "/mock/case-comercial.webp", alt: "" }}
              meta="Serviços · Digital Products"
              title="Plataforma de inteligência comercial"
              description="Decisões comerciais guiadas por dados, da prospecção à força de vendas."
            />
          </div>
        </Section>

        <Section id="fale-conosco" surface="teal" style={{ overflow: "hidden" }} aria-labelledby="contato-titulo">
          <Trajectories />
          <div style={{ ...row, gap: 64, position: "relative" }}>
            <div style={{ flex: "1 1 380px", display: "grid", gap: 24, alignContent: "start" }}>
              <Eyebrow>Fale conosco</Eyebrow>
              <Heading id="contato-titulo">
                Conte o desafio <Heading.Light>do seu&nbsp;negócio.</Heading.Light>
              </Heading>
              <Text size="xl" style={{ maxWidth: "24em" }}>
                Primeiro entendemos o problema. Depois, aplicamos a tecnologia certa para&nbsp;resolvê-lo.
              </Text>
            </div>
            <Card variant="plain" padding="none" style={{ flex: "1.2 1 460px" }}>
              <form
                onSubmit={(event) => event.preventDefault()}
                style={{ padding: 40, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: 18 }}
              >
                <TextField label="Nome" name="nome" autoComplete="name" required />
                <TextField label="Empresa" name="empresa" autoComplete="organization" required />
                <TextField label="E-mail corporativo" name="email" type="email" autoComplete="email" required />
                <TextField label="Telefone" name="tel" type="tel" autoComplete="tel" />
                <TextField label="Cargo" name="cargo" autoComplete="organization-title" />
                <SelectField
                  label="Como nos conheceu?"
                  name="origem"
                  required
                  placeholder="Selecione"
                  options={["Anúncios em redes sociais", "Buscas no Google", "Eventos", "Indicação", "Peers Group", "Outros"].map(
                    (label) => ({ value: label, label }),
                  )}
                />
                <div style={{ gridColumn: "1 / -1" }}>
                  <TextareaField label="Conte o seu desafio" name="msg" required />
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <Checkbox
                    name="lgpd"
                    required
                    label="Ao informar meus dados, concordo em receber comunicações da Vante e com a Política de Privacidade."
                  />
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <Button type="submit" variant="solid">Enviar</Button>
                </div>
              </form>
            </Card>
          </div>
        </Section>
      </main>

      <SiteFooter
        columns={[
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
                <a href="#fale-conosco">Fale conosco</a>
                <a href="https://www.linkedin.com">LinkedIn</a>
                <a href="https://www.instagram.com">Instagram</a>
                <a href="https://www.youtube.com">YouTube</a>
              </>
            ),
          },
        ]}
        legal="© 2026 Vante · Uma empresa do Peers Group · Política de privacidade"
      />
    </>
  );
}

const meta = preview.meta({
  component: HomePage,
  parameters: { fullPage: true },
});

export const Home = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Enviar" })).toBeVisible();
  },
});
