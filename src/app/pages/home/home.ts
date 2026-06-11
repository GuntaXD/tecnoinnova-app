import { Component, signal } from '@angular/core';
import { DataViewModule } from 'primeng/dataview';

type Producto = {
  id: number;
  nombre: string;
  categoria: string;
  precio: string;
};

type Servicio = {
  id: number;
  nombre: string;
  modalidad: string;
  tarifa: string;
};

@Component({
  selector: 'app-home',
  imports: [DataViewModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly activeTab = signal<'productos' | 'servicios'>('productos');
  protected readonly productos: Producto[] = [
    { id: 1, nombre: 'Laptop Pro 14', categoria: 'Computo', precio: '$1,250' },
    { id: 2, nombre: 'Mouse Inalambrico X', categoria: 'Accesorios', precio: '$35' },
    { id: 3, nombre: 'Monitor 27 4K', categoria: 'Perifericos', precio: '$420' },
  ];

  protected readonly servicios: Servicio[] = [
    { id: 1, nombre: 'Mantenimiento Preventivo', modalidad: 'En sitio', tarifa: '$80' },
    { id: 2, nombre: 'Soporte Remoto', modalidad: 'Virtual', tarifa: '$45' },
    { id: 3, nombre: 'Implementacion de Red', modalidad: 'Proyecto', tarifa: '$350' },
  ];

  protected setTab(tab: 'productos' | 'servicios'): void {
    this.activeTab.set(tab);
  }
}
