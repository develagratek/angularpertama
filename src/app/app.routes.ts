// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { authGuard } from './auth/auth-guard';
import { NotFoundComponent } from './pages/not-found/not-found';
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
    import('./pages/dashboard/dashboard').then(m => m.Dashboard),
  },
  {
    path: '**', // <== ini penting
    component: NotFoundComponent, // tampilkan komponen untuk 404
  },
];
