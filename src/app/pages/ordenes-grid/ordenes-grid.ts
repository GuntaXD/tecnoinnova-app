import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { SupabaseAuthService } from '../../core/services/supabase-auth.service';

type OrdenGridItem = {
  id_orden: number;
  fecha_programada: string;
  estado_instalacion: string;
  id_pedido: number;
  id_tecnico?: number;
};

@Component({
  selector: 'app-ordenes-grid',
  imports: [CommonModule],
  templateUrl: './ordenes-grid.html',
  styleUrl: './ordenes-grid.scss',
})
export class OrdenesGrid implements OnInit {
  private readonly authService = inject(SupabaseAuthService);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly ordenes = signal<OrdenGridItem[]>([]);

  async ngOnInit(): Promise<void> {
    const { data, error } = await this.authService.getOrdenesInstalacion();

    this.loading.set(false);

    if (error) {
      this.errorMessage.set(error.message);
      return;
    }

    this.ordenes.set(data as OrdenGridItem[]);
  }
}
