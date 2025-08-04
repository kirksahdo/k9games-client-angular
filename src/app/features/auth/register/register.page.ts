import { validationMessages } from '../../../shared/utils/validation-messages';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  Validators,
  FormControl,
} from '@angular/forms';
import { ButtonComponent } from '../../../shared/components/button/button';
import { HeadingComponent } from '../../../shared/components/heading/heading.component';
import { InputComponent } from '../../../shared/components/input/input.component';
import { MatIconModule } from '@angular/material/icon';
import { passwordMatchValidator } from '../../../core/validators/password-match.validator';
import { RouterLink } from '@angular/router';
import { FormService } from '../../../core/services/form.service';
import { AuthService } from '../../../core/services/auth.service';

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
    RouterLink,
  ],
  providers: [FormService],
})
export class RegisterPage {
  private formService = inject(FormService);
  private authService = inject(AuthService);

  validationMessages = validationMessages;

  errorMessages = this.formService.errorMessages;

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

  constructor() {
    this.formService.form = this.registerForm;
  }

  onSubmit() {
    if (!this.formService.isFormInvalid()) {
      this.authService.register({
        email: this.f['email'].value!,
        password: this.f['password'].value!,
        username: this.f['name'].value!,
      });
    }
  }

  get f() {
    return this.registerForm.controls;
  }
}
