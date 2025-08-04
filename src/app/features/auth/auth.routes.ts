import { Routes } from '@angular/router';
import { AuthLayout } from './components/auth-layout/auth-layout';
import { RegisterPage } from './register/register.page';
import { LoginPage } from './login/login.page';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: AuthLayout,
    children: [
      {
        path: 'register',
        component: RegisterPage,
      },
      {
        path: 'login',
        component: LoginPage,
      },
    ],
  },
];
