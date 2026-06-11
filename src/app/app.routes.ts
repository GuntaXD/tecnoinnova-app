import { Routes } from '@angular/router';
import { Layout } from './layout/layout/layout';

export const routes: Routes = [
{
    path: '',
    component: Layout,
    loadChildren: () => import('./layout/layout-module').then(m => m.LayoutModule)
  },
];
