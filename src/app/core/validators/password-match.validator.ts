import { AbstractControl } from '@angular/forms';

export function passwordMatchValidator(
  group: AbstractControl
): { [key: string]: boolean } | null {
  const password = group.get('password')?.value;
  const confirmPassword = group.get('confirmPassword');
  if (confirmPassword?.value !== password) {
    confirmPassword?.setErrors({ passwordMismatch: true });
    return { passwordMismatch: true };
  } else {
    if (confirmPassword?.hasError('passwordMismatch')) {
      console.log('eliminando error');
      const errors = confirmPassword.errors;
      if (errors) {
        confirmPassword.setErrors(
          Object.keys(errors).length > 0
            ? { ...errors, passwordMismatch: null }
            : null
        );
      }
    }
    return null;
  }
}
