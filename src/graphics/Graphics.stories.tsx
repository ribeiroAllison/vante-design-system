import preview from "../../.storybook/preview";
import { ConvergencePoint } from "./ConvergencePoint";
import { Trajectories } from "./Trajectories";

const frame = { position: "relative", height: 480, overflow: "hidden" } as const;

const meta = preview.meta({
  component: ConvergencePoint,
  parameters: { fullPage: true },
});

export const PointOnTeal = meta.story({
  name: "Ponto de Convergência · Teal",
  render: (args) => (
    <div data-vante-surface="teal" style={frame}>
      <ConvergencePoint {...args} />
    </div>
  ),
});

export const PointWithCoordinates = meta.story({
  name: "Ponto de Convergência · coordenadas",
  args: { coordinates: "00.0000° S · 00.0000° W" },
  render: (args) => (
    <div data-vante-surface="teal-dark" style={frame}>
      <ConvergencePoint {...args} />
    </div>
  ),
});

/** Sobre branco, o grafismo vira Deep Teal (Lime é proibido no claro). */
export const PointOnLight = meta.story({
  name: "Ponto de Convergência · branco",
  render: (args) => (
    <div data-vante-surface="light" style={frame}>
      <ConvergencePoint {...args} />
    </div>
  ),
});

export const TrajectoriesThree = meta.story({
  name: "Trajetórias · 3 linhas",
  render: () => (
    <div data-vante-surface="teal" style={frame}>
      <Trajectories />
    </div>
  ),
});

export const TrajectoriesFive = meta.story({
  name: "Trajetórias · 5 linhas",
  render: () => (
    <div data-vante-surface="teal-dark" style={frame}>
      <Trajectories lines={5} />
    </div>
  ),
});
