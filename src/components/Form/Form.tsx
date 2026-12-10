import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cx } from "../../utils/cx";
import styles from "./Form.module.css";

interface FieldOwnProps {
  /** Rótulo visível do campo. */
  label: ReactNode;
  /** Texto de ajuda abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. Quando presente, o campo fica inválido e o hint some. */
  error?: ReactNode;
  /** Classe do wrapper (label + campo + mensagens). */
  wrapperClassName?: string;
}

function useFieldIds(id: string | undefined, hint: ReactNode, error: ReactNode) {
  const auto = useId();
  const fieldId = id ?? auto;
  const messageId = error || hint ? `${fieldId}-message` : undefined;
  return { fieldId, messageId };
}

function FieldShell({
  fieldId,
  messageId,
  label,
  required,
  hint,
  error,
  className,
  children,
}: {
  fieldId: string;
  messageId?: string;
  label: ReactNode;
  required?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cx(styles.field, className)}>
      <label htmlFor={fieldId} className={styles.label}>
        {label}
        {required && <span aria-hidden="true">*</span>}
      </label>
      {children}
      {error ? (
        <p id={messageId} className={styles.error}>
          {error}
        </p>
      ) : (
        hint && (
          <p id={messageId} className={styles.hint}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export type TextFieldProps = FieldOwnProps & InputHTMLAttributes<HTMLInputElement>;

/** Campo de texto com rótulo, ajuda e erro. Aceita qualquer `type` de input textual. */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, hint, error, wrapperClassName, id, required, className, type = "text", ...rest },
  ref,
) {
  const { fieldId, messageId } = useFieldIds(id, hint, error);
  return (
    <FieldShell {...{ fieldId, messageId, label, required, hint, error }} className={wrapperClassName}>
      <input
        ref={ref}
        id={fieldId}
        type={type}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={messageId}
        className={cx(styles.control, className)}
        {...rest}
      />
    </FieldShell>
  );
});

/* ------------------------------------------------------------------ */

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export type SelectFieldProps = FieldOwnProps &
  SelectHTMLAttributes<HTMLSelectElement> & {
    /** Opções. Alternativamente, passe <option> como children. */
    options?: SelectOption[];
    /** Primeira opção vazia (ex.: "Selecione"). */
    placeholder?: string;
  };

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(function SelectField(
  { label, hint, error, wrapperClassName, id, required, className, options, placeholder, children, ...rest },
  ref,
) {
  const { fieldId, messageId } = useFieldIds(id, hint, error);
  return (
    <FieldShell {...{ fieldId, messageId, label, required, hint, error }} className={wrapperClassName}>
      <select
        ref={ref}
        id={fieldId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={messageId}
        className={cx(styles.control, styles.select, className)}
        {...rest}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options?.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
        {children}
      </select>
    </FieldShell>
  );
});

/* ------------------------------------------------------------------ */

export type TextareaFieldProps = FieldOwnProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

export const TextareaField = forwardRef<HTMLTextAreaElement, TextareaFieldProps>(
  function TextareaField(
    { label, hint, error, wrapperClassName, id, required, className, rows = 4, ...rest },
    ref,
  ) {
    const { fieldId, messageId } = useFieldIds(id, hint, error);
    return (
      <FieldShell {...{ fieldId, messageId, label, required, hint, error }} className={wrapperClassName}>
        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={messageId}
          className={cx(styles.control, styles.textarea, className)}
          {...rest}
        />
      </FieldShell>
    );
  },
);

/* ------------------------------------------------------------------ */

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Texto ao lado da caixa. */
  label: ReactNode;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, className, ...rest },
  ref,
) {
  return (
    <label className={cx(styles.checkbox, className)}>
      <input ref={ref} type="checkbox" className={styles.checkboxInput} {...rest} />
      <span>{label}</span>
    </label>
  );
});
