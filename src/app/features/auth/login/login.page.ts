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
import { RouterLink } from '@angular/router';
import { FormService } from '../../../core/services/form.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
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
export class LoginPage {
  private formService = inject(FormService);
  private authService = inject(AuthService);

  validationMessages = validationMessages;

  errorMessages = this.formService.errorMessages;

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  });

  constructor() {
    this.formService.form = this.loginForm;
  }

  onSubmit() {
    if (this.formService.isFormInvalid()) {
      return;
    }

    const { email, password } = this.loginForm.value;
    if (email && password) this.authService.login(email!, password!);
  }

  get f() {
    return this.loginForm.controls;
  }
}
