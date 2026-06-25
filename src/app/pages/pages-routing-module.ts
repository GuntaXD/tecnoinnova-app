import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { adminGuard, adminMatchGuard } from '../core/guards/admin.guard';
import { OrdenesGrid } from './ordenes-grid/ordenes-grid';
import { ServiciosGrid } from './servicios-grid/servicios-grid';
import { PedidosGrid } from './pedidos-grid/pedidos-grid';
import { ProveedoresGrid } from './proveedores-grid/proveedores-grid';
import { ReportesGrid } from './reportes-grid/reportes-grid';
import { FacturasGrid } from './facturas-grid/facturas-grid';
import { SolicitudesReposicionGrid } from './solicitudes-reposicion-grid/solicitudes-reposicion-grid';
import { SeguimientoGrid } from './seguimiento-grid/seguimiento-grid';
import { DetallesPedidosGrid } from './detalles-pedidos-grid/detalles-pedidos-grid';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: Home,
  },
  {
    path: 'admin',
    canMatch: [adminMatchGuard],
    canActivate: [adminGuard],
    loadChildren: () => import('./admin/admin-module').then(m => m.AdminModule),
  },
  {
    path: 'ordenes',
    canMatch: [adminMatchGuard],
    canActivate: [adminGuard],
    component: OrdenesGrid,
  },
  {
    path: 'servicios',
    canMatch: [adminMatchGuard],
    canActivate: [adminGuard],
    component: ServiciosGrid,
  },
  {
    path: 'pedidos',
    canMatch: [adminMatchGuard],
    canActivate: [adminGuard],
    component: PedidosGrid,
  },
  {
    path: 'proveedores',
    canMatch: [adminMatchGuard],
    canActivate: [adminGuard],
    component: ProveedoresGrid,
  },
  {
    path: 'reportes',
    canMatch: [adminMatchGuard],
    canActivate: [adminGuard],
    component: ReportesGrid,
  },
  {
    path: 'facturas',
    canMatch: [adminMatchGuard],
    canActivate: [adminGuard],
    component: FacturasGrid,
  },
  {
    path: 'solicitudes-rep',
    canMatch: [adminMatchGuard],
    canActivate: [adminGuard],
    component: SolicitudesReposicionGrid,
  },
  {
    path: 'seguimiento',
    canMatch: [adminMatchGuard],
    canActivate: [adminGuard],
    component: SeguimientoGrid,
  },
  {
    path: 'detalles-pedidos',
    canMatch: [adminMatchGuard],
    canActivate: [adminGuard],
    component: DetallesPedidosGrid,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {}
