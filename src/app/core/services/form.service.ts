import { Injectable, signal, effect, WritableSignal } from '@angular/core';
import { FormGroup } from '@angular/forms';
import {
  validationMessages,
  ValidationMessagesType,
} from '../../shared/utils/validation-messages';

type ErrorMessages = Record<ValidationMessagesType, string>;

@Injectable()
export class FormService {
  form!: FormGroup;
  errorMessages = signal<ErrorMessages>({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
  });

  private updateErrorMessages() {
    const newErrorMessages: ErrorMessages = {
      email: '',
      password: '',
      confirmPassword: '',
      name: '',
    };
    for (const controlName in this.form.controls) {
      const control = this.form.get(controlName);
      if (control && control.errors) {
        console.log(controlName, control.errors);
        const firstErrorKey = Object.keys(control.errors)[0];
        const messages =
          validationMessages[controlName as ValidationMessagesType];
        if (messages && messages[firstErrorKey as keyof typeof messages]) {
          newErrorMessages[controlName as ValidationMessagesType] =
            messages[firstErrorKey as keyof typeof messages];
        }
      }
    }
    this.errorMessages.set(newErrorMessages);
  }

  isFormInvalid(): boolean {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.updateErrorMessages();
      return true;
    }
    return false;
  }
}
