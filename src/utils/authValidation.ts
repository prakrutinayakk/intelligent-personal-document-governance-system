/**
 * Document Vault - Authentication Validation Utilities (TypeScript)
 *
 * File Location: src/utils/authValidation.ts
 * Purpose: Reusable, typed client-side validation helpers for authentication forms.
 */

export interface AuthValidationErrors {
  email?: string;
  password?: string;
  fullName?: string;
  mobileNumber?: string;
  confirmPassword?: string;
}

export interface LoginValidationValues {
  email: string;
  password: string;
}

export interface SignupValidationValues extends LoginValidationValues {
  fullName: string;
  mobileNumber: string;
  confirmPassword: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_NUMBER_PATTERN = /^\d{10}$/;
const UPPERCASE_PATTERN = /[A-Z]/;
const LOWERCASE_PATTERN = /[a-z]/;
const NUMBER_PATTERN = /\d/;
const SPECIAL_CHARACTER_PATTERN = /[^A-Za-z0-9\s]/;

const isBlank = (value: string): boolean => !value.trim();

const getMissingPasswordRequirements = (password: string): string[] => {
  const missingRequirements: string[] = [];

  if (!UPPERCASE_PATTERN.test(password)) {
    missingRequirements.push('an uppercase letter');
  }

  if (!LOWERCASE_PATTERN.test(password)) {
    missingRequirements.push('a lowercase letter');
  }

  if (!NUMBER_PATTERN.test(password)) {
    missingRequirements.push('a number');
  }

  if (!SPECIAL_CHARACTER_PATTERN.test(password)) {
    missingRequirements.push('a special character');
  }

  return missingRequirements;
};

/** Validates an email address and returns an error message when invalid. */
export const validateEmail = (email: string): string | undefined => {
  if (isBlank(email)) {
    return 'Email address is required';
  }

  if (!EMAIL_PATTERN.test(email.trim())) {
    return 'Enter a valid email address';
  }

  return undefined;
};

/** Validates password strength requirements and returns an error message when invalid. */
export const validatePassword = (password: string): string | undefined => {
  if (isBlank(password)) {
    return 'Password is required';
  }

  if (password.length < 8) {
    return 'Password must be at least 8 characters long.';
  }

  const missingRequirements = getMissingPasswordRequirements(password);
  if (missingRequirements.length > 0) {
    return `Password must include ${missingRequirements.join(', ')}.`;
  }

  return undefined;
};

/** Validates a ten-digit mobile number and returns an error message when invalid. */
export const validateMobile = (mobileNumber: string): string | undefined => {
  if (isBlank(mobileNumber)) {
    return 'Mobile number is required';
  }

  if (!MOBILE_NUMBER_PATTERN.test(mobileNumber.trim())) {
    return 'Mobile number must contain exactly 10 digits';
  }

  return undefined;
};

/** Validates the login form and returns field-specific validation errors. */
export const validateLogin = ({ email, password }: LoginValidationValues): AuthValidationErrors => {
  const errors: AuthValidationErrors = {};
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);

  if (emailError) {
    errors.email = emailError;
  }

  if (passwordError) {
    errors.password = passwordError;
  }

  return errors;
};

/** Validates the signup form and returns field-specific validation errors. */
export const validateSignup = ({
  fullName,
  email,
  mobileNumber,
  password,
  confirmPassword,
}: SignupValidationValues): AuthValidationErrors => {
  const errors: AuthValidationErrors = validateLogin({ email, password });

  if (isBlank(fullName)) {
    errors.fullName = 'Full name is required';
  } else if (fullName.trim().length < 3) {
    errors.fullName = 'Full name must be at least 3 characters';
  }

  const mobileNumberError = validateMobile(mobileNumber);
  if (mobileNumberError) {
    errors.mobileNumber = mobileNumberError;
  }

  if (isBlank(confirmPassword)) {
    errors.confirmPassword = 'Confirm password is required';
  } else if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
};
