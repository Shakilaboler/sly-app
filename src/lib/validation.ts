// Input rules shared by the form and the API, so both always agree.

export const MAX_NAME_LENGTH = 80;
export const MAX_EMAIL_LENGTH = 254;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  const email = value.trim();
  return email.length <= MAX_EMAIL_LENGTH && EMAIL_PATTERN.test(email);
}

export function cleanName(value: string): string {
  return value.replace(/\s+/g, ' ').trim().slice(0, MAX_NAME_LENGTH);
}

export interface EarlyAccessErrors {
  name?: string;
  email?: string;
}

export function validateEarlyAccess(input: { name: string; email: string }): EarlyAccessErrors {
  const errors: EarlyAccessErrors = {};
  if (!cleanName(input.name)) errors.name = 'Please enter your name.';
  if (!isValidEmail(input.email)) errors.email = 'Please enter a valid email address.';
  return errors;
}
