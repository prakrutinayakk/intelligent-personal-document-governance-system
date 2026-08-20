import {
  validateEmail,
  validateLogin,
  validateMobile,
  validatePassword,
  validateSignup,
} from '../src/utils/authValidation';

describe('authentication validation', () => {
  it('accepts valid login credentials', () => {
    expect(
      validateLogin({
        email: 'member@example.com',
        password: 'StrongPass1!',
      }),
    ).toEqual({});
  });

  it('returns field-specific errors for invalid signup values', () => {
    expect(
      validateSignup({
        fullName: 'Al',
        email: 'invalid-email',
        mobileNumber: '12345',
        password: 'password',
        confirmPassword: 'different',
      }),
    ).toEqual({
      fullName: 'Full name must be at least 3 characters',
      email: 'Enter a valid email address',
      mobileNumber: 'Mobile number must contain exactly 10 digits',
      password: 'Password must include an uppercase letter, a number, a special character.',
      confirmPassword: 'Passwords do not match',
    });
  });

  it('enforces individual reusable validation helpers', () => {
    expect(validateEmail('')).toBe('Email address is required');
    expect(validateMobile('1234567890')).toBeUndefined();
    expect(validatePassword('StrongPass1!')).toBeUndefined();
  });
});
