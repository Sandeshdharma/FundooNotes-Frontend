import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const passwordMatchValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {

  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  if (!password || !confirmPassword) {
    return null;
  }

  // If confirm password already has another error
  if (
    confirmPassword.errors &&
    !confirmPassword.errors['passwordMismatch']
  ) {
    return null;
  }

  if (password.value !== confirmPassword.value) {

    confirmPassword.setErrors({
      passwordMismatch: true
    });

  } else {

    confirmPassword.setErrors(null);

  }

  return null;
};