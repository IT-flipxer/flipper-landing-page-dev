import React from "react";
import { Font } from "../typography";
import { sanitizeToAlphaNumeric, sanitizeToNumbers } from "@/utils";

interface IInput {
  name?: string;
  label?: string;
  placeholder?: string;
  type:
    | "email"
    | "text"
    | "password"
    | "number"
    | "search"
    | "textarea"
    | "tel";
  disabled?: boolean;
  error?: string;
  isRequired?: boolean;
  value: string | null;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  maxLength?: number;
}

export const FormInput: React.FC<IInput> = ({
  name,
  type,
  label,
  placeholder,
  disabled,
  error,
  value,
  onChange,
  isRequired,
  onFocus,
  onBlur,
  maxLength,
}) => {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (onChange) {
      const value = e.target.value;
      if (type == "number" || type == "tel") {
        const num = sanitizeToNumbers(value);
        onChange(num);
      } else if (type == "text" || type == "search" || type == "textarea") {
        const text = sanitizeToAlphaNumeric(value);
        onChange(text);
      } else {
        onChange(e.target.value); // Extract the string value
      }
    }
  };

  return (
    <div className="flex flex-col">
      {label && (
        <div className="mb-2">
          <label
            htmlFor={name}
            className="text-grey300 font-satoshi400 flex flex-row gap-x-2 text-base"
          >
            {label}
            {isRequired && (
              <Font size="xxs" color="error">
                *
              </Font>
            )}
          </label>
        </div>
      )}
      <div
        className="border-grey75 disabled:bg-grey300 bg-background focus-within:border-accent100 flex gap-x-2 rounded-lg border px-3 py-3 focus-within:ring-0 focus-within:outline-none"
        aria-disabled={disabled}
      >
        {type == "textarea" && (
          <textarea
            value={value ?? ""}
            onChange={handleChange}
            onFocus={onFocus}
            placeholder={placeholder ?? ""}
            rows={5}
            className="text-grey450 font-satoshi400 disabled:bg-grey200 flex-1 text-sm outline-none md:text-base placeholder:text-grey450"
            disabled={disabled}
            onBlur={onBlur}
            maxLength={maxLength ?? undefined}
          />
        )}
        {type != "textarea" && (
          <input
            value={value ?? ""}
            onChange={handleChange}
            onFocus={onFocus}
            onBlur={onBlur}
            name={name}
            type={type}
            aria-label={label ?? "Form Input"}
            className="text-grey450 font-satoshi400 disabled:bg-grey200 flex-1 text-sm outline-none md:text-base placeholder:text-grey450"
            placeholder={placeholder ?? ""}
            disabled={disabled}
            maxLength={(maxLength ?? type == "tel") ? 11 : undefined}
          />
        )}
      </div>

      {error && (
        <Font fontType="satoshi400" color="error" size="xxs" className="mt-0">
          {error}
        </Font>
      )}
    </div>
  );
};
