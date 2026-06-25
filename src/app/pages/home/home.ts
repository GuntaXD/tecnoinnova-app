import { Component, OnInit, inject, signal } from '@angular/core';
import { DataViewModule } from 'primeng/dataview';
import { SupabaseAuthService } from '../../core/services/supabase-auth.service';

type Producto = {
  id_producto: number;
  nombre_producto: string;
  tipo: string | null;
  precio_unitario: number;
  stock_actual: number;
  stock_minimo: number;
  id_proveedor: number | null;
};

type Servicio = Producto;

@Component({
  selector: 'app-home',
  imports: [DataViewModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly authService = inject(SupabaseAuthService);
  private readonly currencyFormatter = new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  });

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly activeTab = signal<'productos' | 'servicios'>('productos');
  protected readonly productos = signal<Producto[]>([]);
  protected readonly servicios = signal<Servicio[]>([]);

  protected setTab(tab: 'productos' | 'servicios'): void {
    this.activeTab.set(tab);
  }

  async ngOnInit(): Promise<void> {
    const { data, error } = await this.authService.getProductosServicios();

    if (error) {
      this.errorMessage.set(error.message);
      this.loading.set(false);
      return;
    }

    const items = data ?? [];
    const productos = items.filter(item => !this.isServicio(item.tipo));
    const servicios = items.filter(item => this.isServicio(item.tipo));

    this.productos.set(productos);
    this.servicios.set(servicios);
    this.loading.set(false);
  }

  protected formatPrice(value: number): string {
    return this.currencyFormatter.format(value);
  }

  private isServicio(tipo: string | null): boolean {
    return (tipo ?? '').trim().toLowerCase() === 'servicio';
  }
}
