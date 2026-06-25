import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { SupabaseAuthService } from '../../core/services/supabase-auth.service';

type DetallePedidoGridItem = {
  id_detalle: number;
  id_pedido: number | null;
  id_producto: number | null;
  cantidad: number;
  precio_total: number;
};

@Component({
  selector: 'app-detalles-pedidos-grid',
  imports: [CommonModule],
  templateUrl: './detalles-pedidos-grid.html',
  styleUrl: './detalles-pedidos-grid.scss',
})
export class DetallesPedidosGrid implements OnInit {
  private readonly authService = inject(SupabaseAuthService);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly detalles = signal<DetallePedidoGridItem[]>([]);

  async ngOnInit(): Promise<void> {
    const { data, error } = await this.authService.getDetallePedidos();

    this.loading.set(false);

    if (error) {
      this.errorMessage.set(error.message);
      return;
    }

    this.detalles.set(data as DetallePedidoGridItem[]);
  }
}
