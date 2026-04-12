import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** Reactive-forms validator: uppercase, digit, special character. */
export function passwordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const v = control.value as string | null | undefined;
    if (!v) return null;

    const hasUpper = /[A-Z]/.test(v);
    const hasNumber = /\d/.test(v);
    const hasSpecial = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(v);

    if (hasUpper && hasNumber && hasSpecial) return null;

    return {
      passwordStrength: {
        hasUpper,
        hasNumber,
        hasSpecial,
      },
    };
  };
}
