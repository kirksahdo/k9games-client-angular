import { Routes } from '@angular/router';

import { LayoutComponent } from './features/layout/layout.component';
import { authGuard } from './core/guards/auth-guard';
import { publicGuard } from './core/guards/public-guard';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'explore',
        loadComponent: () =>
          import('./features/explore/explore.page').then((m) => m.ExplorePage),
      },
      {
        path: 'game/:id',
        loadComponent: () =>
          import('./features/game-details/game-details.page').then(
            (m) => m.GameDetailsPage
          ),
      },
      {
        path: 'wishlist',
        loadComponent: () =>
          import('./features/wishlist/wishlist.page').then(
            (m) => m.WishlistPage
          ),
      },
      {
        path: 'cart',
        loadComponent: () =>
          import('./features/cart/cart.page').then((m) => m.CartPage),
      },
      {
        path: 'account',
        loadComponent: () =>
          import('./features/account/account.page').then((m) => m.AccountPage),
      },
    ],
  },
  {
    path: '',
    loadChildren: () =>
      import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
    canActivate: [publicGuard],
  },
];
