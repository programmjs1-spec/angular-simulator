import { Routes } from '@angular/router';

import { authGuard } from './features/auth/guards/auth.guard';
import { adminGuard } from './features/auth/guards/admin.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/components/login/login.component')
        .then(m => m.LoginComponent)
  },
  {
    path: '',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./pages/home-page/home-page.component')
            .then(m => m.HomePageComponent)
      },
      {
        path: 'users',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./pages/users-page/users-page.component')
            .then(m => m.UsersPageComponent)
      },
      {
        path: 'posts',
        canActivate: [adminGuard],
        loadChildren: () =>
          import('./features/posts/posts.routes')
            .then(m => m.postsRoutes)
      },
      {
        path: '404',
        loadComponent: () =>
          import('./pages/not-found-page/not-found-page.component')
            .then(m => m.NotFoundPageComponent)
      },
      {
        path: '**',
        redirectTo: '404'
      }
    ]
  }
];