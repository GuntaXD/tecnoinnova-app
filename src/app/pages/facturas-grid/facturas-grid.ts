import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { SupabaseAuthService } from '../../core/services/supabase-auth.service';

type FacturaGridItem = {
  id_factura: number;
  id_pedido: number;
  fecha_emision: string;
  monto_total: number;
  ruta_archivo_digital: string | null;
};

@Component({
  selector: 'app-facturas-grid',
  imports: [CommonModule],
  templateUrl: './facturas-grid.html',
  styleUrl: './facturas-grid.scss',
})
export class FacturasGrid implements OnInit {
  private readonly authService = inject(SupabaseAuthService);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly facturas = signal<FacturaGridItem[]>([]);

  async ngOnInit(): Promise<void> {
    const { data, error } = await this.authService.getFacturas();

    this.loading.set(false);

    if (error) {
      this.errorMessage.set(error.message);
      return;
    }

    this.facturas.set(data as FacturaGridItem[]);
  }
}
