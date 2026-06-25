import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { SupabaseAuthService } from '../../core/services/supabase-auth.service';

type SeguimientoPostventaGridItem = {
  id_seguimiento: number;
  id_pedido: number;
  fecha_contacto: string | null;
  nivel_satisfaccion: number | null;
  sugerencias: string | null;
  reclamos: string | null;
};

@Component({
  selector: 'app-seguimiento-grid',
  imports: [CommonModule],
  templateUrl: './seguimiento-grid.html',
  styleUrl: './seguimiento-grid.scss',
})
export class SeguimientoGrid implements OnInit {
  private readonly authService = inject(SupabaseAuthService);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly seguimientos = signal<SeguimientoPostventaGridItem[]>([]);

  async ngOnInit(): Promise<void> {
    const { data, error } = await this.authService.getSeguimientoPostventa();

    this.loading.set(false);

    if (error) {
      this.errorMessage.set(error.message);
      return;
    }

    this.seguimientos.set(data as SeguimientoPostventaGridItem[]);
  }
}
