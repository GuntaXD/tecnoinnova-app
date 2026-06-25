import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateEmpleado } from './create-empleado/create-empleado';
import { adminGuard } from '../../core/guards/admin.guard';
import { EmpleadosGrid } from './empleados-grid/empleados-grid';
import { ClientesGrid } from './clientes-grid/clientes-grid';

const routes: Routes = [
  {
    path: '',
    canActivate: [adminGuard],
    component: CreateEmpleado,
  },
  {
    path: 'empleados',
    canActivate: [adminGuard],
    component: EmpleadosGrid,
  },
  {
    path: 'clientes',
    canActivate: [adminGuard],
    component: ClientesGrid,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
