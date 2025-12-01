import { Font } from "../typography";

interface ISelectOption {
  label: string;
  value: string;
}

interface IFormSelect {
  name?: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  isRequired?: boolean;
  value: string | null;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  options: ISelectOption[];
}

export const FormSelect: React.FC<IFormSelect> = ({
  name,
  label,
  placeholder,
  disabled,
  error,
  value,
  onChange,
  isRequired,
  onFocus,
  onBlur,
  options,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (onChange) {
      onChange(e.target.value);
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
        <select
          name={name}
          value={value ?? ""}
          disabled={disabled}
          onChange={handleChange}
          onFocus={onFocus}
          onBlur={onBlur}
          className="text-grey450 font-satoshi400 disabled:bg-grey300 flex-1 text-sm outline-none bg-transparent md:text-base"
        >
          {placeholder && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}

          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="text-grey450">
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <Font fontType="satoshi400" color="error" size="xxs" className="mt-0">
          {error}
        </Font>
      )}
    </div>
  );
};
