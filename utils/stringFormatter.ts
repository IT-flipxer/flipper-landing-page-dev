export const truncate = (str: string, maxlength: number) => {
  return str?.length > maxlength ? str?.slice(0, maxlength - 1) + "…" : str;
};

export function isValidNumberInput(input: string) {
  return /^\d+$/.test(input);
}

export function sanitizeToNumbers(input: string) {
  return input.replace(/\D/g, "");
}

export function isValidAlphaNumeric(input: string) {
  return /^[a-zA-Z0-9]+$/.test(input);
}

export function sanitizeToAlphaNumeric(input: string) {
  return input.replace(/[^a-zA-Z0-9 ]/g, ""); // Note the space after 9
}

export function isValidEmail(input: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(input);
}
