import { expect, fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "../Button";
import { Card } from "../Card";
import { Checkbox, SelectField, TextareaField, TextField } from "./Form";

const meta = preview.meta({
  component: TextField,
  args: { label: "Nome", name: "nome", onChange: fn() },
});

export const Text = meta.story({
  name: "TextField",
  args: { required: true, autoComplete: "name" },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("textbox", { name: /Nome/ });
    await userEvent.type(input, "Ana");
    await expect(input).toHaveValue("Ana");
    await expect(args.onChange).toHaveBeenCalled();
  },
});

export const WithHint = meta.story({
  name: "Com ajuda",
  args: { label: "E-mail corporativo", type: "email", hint: "Usamos só para responder o seu contato." },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: /E-mail/ })).toHaveAccessibleDescription(
      "Usamos só para responder o seu contato.",
    );
  },
});

export const ErrorState = meta.story({
  name: "Erro",
  args: {
    label: "E-mail corporativo",
    type: "email",
    defaultValue: "ana@",
    error: "Informe um e-mail válido.",
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: /E-mail/ });
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAccessibleDescription("Informe um e-mail válido.");
  },
});

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: "Vante" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: /Nome/ })).toBeDisabled();
  },
});

export const Select = meta.story({
  name: "SelectField",
  render: () => (
    <SelectField
      label="Como nos conheceu?"
      required
      placeholder="Selecione"
      options={[
        { value: "redes", label: "Anúncios em redes sociais" },
        { value: "google", label: "Buscas no Google" },
        { value: "eventos", label: "Eventos" },
        { value: "indicacao", label: "Indicação" },
      ]}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: /Como nos conheceu/ });
    await userEvent.selectOptions(select, "eventos");
    await expect(select).toHaveValue("eventos");
  },
});

export const Textarea = meta.story({
  name: "TextareaField",
  render: () => <TextareaField label="Conte o seu desafio" required />,
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole("textbox", { name: /Conte o seu desafio/ });
    await userEvent.type(textarea, "Modernizar o pricing");
    await expect(textarea).toHaveValue("Modernizar o pricing");
  },
});

export const CheckboxField = meta.story({
  name: "Checkbox",
  render: () => (
    <Checkbox
      name="lgpd"
      required
      label="Ao informar meus dados, concordo em receber comunicações da Vante e com a Política de Privacidade."
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox");
    await expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
  },
});

/** Formulário de contato da Home, montado só com componentes da biblioteca. */
export const ContactForm = meta.story({
  name: "Exemplo: formulário de contato",
  render: () => (
    <div data-vante-surface="teal" style={{ padding: 40 }}>
      <Card variant="plain" padding="none" style={{ maxWidth: 640 }}>
        <form
          onSubmit={(event) => event.preventDefault()}
          style={{ padding: 40, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 18 }}
        >
          <TextField label="Nome" name="nome" autoComplete="name" required />
          <TextField label="Empresa" name="empresa" autoComplete="organization" required />
          <TextField label="E-mail corporativo" name="email" type="email" autoComplete="email" required />
          <TextField label="Telefone" name="tel" type="tel" autoComplete="tel" />
          <div style={{ gridColumn: "1 / -1" }}>
            <TextareaField label="Conte o seu desafio" name="msg" required />
          </div>
          <div style={{ gridColumn: "1 / -1" }}>
            <Checkbox name="lgpd" required label="Concordo com a Política de Privacidade." />
          </div>
          <div style={{ gridColumn: "1 / -1" }}>
            <Button type="submit" variant="solid">Enviar</Button>
          </div>
        </form>
      </Card>
    </div>
  ),
});
