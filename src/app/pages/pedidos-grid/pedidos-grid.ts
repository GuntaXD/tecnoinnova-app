import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { SupabaseAuthService } from '../../core/services/supabase-auth.service';

type PedidoGridItem = {
  id_pedido: number;
  id_cliente: number | null;
  id_empleado_ventas: number | null;
  fecha_solicitud: string;
  validacion_tecnica: string | null;
  validacion_financiera: string | null;
  estado_pedido: string | null;
};

@Component({
  selector: 'app-pedidos-grid',
  imports: [CommonModule],
  templateUrl: './pedidos-grid.html',
  styleUrl: './pedidos-grid.scss',
})
export class PedidosGrid implements OnInit {
  private readonly authService = inject(SupabaseAuthService);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly pedidos = signal<PedidoGridItem[]>([]);

  async ngOnInit(): Promise<void> {
    const { data, error } = await this.authService.getPedidos();

    this.loading.set(false);

    if (error) {
      this.errorMessage.set(error.message);
      return;
    }

    this.pedidos.set(data as PedidoGridItem[]);
  }
}
