import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { SupabaseAuthService } from '../../core/services/supabase-auth.service';

type ServicioProductoRow = {
  id_producto: number;
  nombre_producto: string;
  tipo: string | null;
  precio_unitario: number;
  stock_actual: number;
  stock_minimo: number;
  id_proveedor: number | null;
};

@Component({
  selector: 'app-servicios-grid',
  imports: [CommonModule],
  templateUrl: './servicios-grid.html',
  styleUrl: './servicios-grid.scss',
})
export class ServiciosGrid implements OnInit {
  private readonly authService = inject(SupabaseAuthService);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly items = signal<ServicioProductoRow[]>([]);

  async ngOnInit(): Promise<void> {
    const { data, error } = await this.authService.getProductosServicios();

    this.loading.set(false);

    if (error) {
      this.errorMessage.set(error.message);
      return;
    }

    this.items.set(data as ServicioProductoRow[]);
  }
}
