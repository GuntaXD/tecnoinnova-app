import { Routes } from '@angular/router';
import { Layout } from './layout/layout/layout';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
{
    path: 'auth',
    canActivate: [guestGuard],
    loadChildren: () => import('./auth/auth-module').then(m => m.AuthModule)
  },
{
    path: 'login',
    pathMatch: 'full',
    redirectTo: 'auth/login'
  },
{
    path: 'register',
    pathMatch: 'full',
    redirectTo: 'auth/register'
  },
{
    path: 'forgot-password',
    pathMatch: 'full',
    redirectTo: 'auth/forgot-password'
  },
{
    path: '',
    canActivate: [authGuard],
    component: Layout,
    loadChildren: () => import('./layout/layout-module').then(m => m.LayoutModule)
  },
];
