import {
  validationMessages,
  ValidationMessagesType,
} from '../../../shared/utils/validation-messages';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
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
    this.formService.isFormInvalid();
  }

  get f() {
    return this.loginForm.controls;
  }
}
