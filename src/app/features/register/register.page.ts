import {
  validationMessages,
  ValidationMessagesType,
} from './../../shared/utils/validation-messages';
import {
  ChangeDetectionStrategy,
  Component,
  signal,
  effect,
} from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  Validators,
  FormControl,
} from '@angular/forms';
import { ButtonComponent } from '../../shared/components/button/button';
import { HeadingComponent } from '../../shared/components/heading/heading.component';
import { InputComponent } from '../../shared/components/input/input.component';
import { MatIconModule } from '@angular/material/icon';
import { passwordMatchValidator } from '../../core/validators/password-match.validator';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    HeadingComponent,
    InputComponent,
    MatIconModule,
    ReactiveFormsModule,
  ],
})
export class RegisterPage {
  validationMessages = validationMessages;

  errorMessages = signal<Record<ValidationMessagesType, string>>({
    confirmPassword: '',
    email: '',
    name: '',
    password: '',
  });

  registerForm = new FormGroup(
    {
      name: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(6),
      ]),
      confirmPassword: new FormControl('', [
        Validators.required,
        Validators.minLength(6),
      ]),
    },
    { validators: passwordMatchValidator }
  );

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.getErrorMessages();
      return;
    }
  }

  getErrorMessages() {
    for (const controlName in this.validationMessages) {
      const control = this.registerForm.get(controlName);
      if (control && control.touched) {
        const errors = control.errors;
        let message = '';
        console.log(controlName, errors);
        if (errors) {
          const firstErrorKey = Object.keys(errors)[0];
          const messages =
            validationMessages[controlName as ValidationMessagesType];
          type MessagesType = keyof typeof messages;
          message = messages[firstErrorKey as MessagesType];
        }
        this.errorMessages.update((value) => ({
          ...value,
          [controlName]: message,
        }));
      }
    }
  }

  get f() {
    return this.registerForm.controls;
  }
}
