import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { SupabaseAuthService } from '../../core/services/supabase-auth.service';

type SolicitudReposicionGridItem = {
  id_solicitud: number;
  id_producto: number | null;
  id_proveedor: number | null;
  cantidad_solicitada: number;
  fecha_solicitud: string;
  estado_solicitud: string | null;
};

@Component({
  selector: 'app-solicitudes-reposicion-grid',
  imports: [CommonModule],
  templateUrl: './solicitudes-reposicion-grid.html',
  styleUrl: './solicitudes-reposicion-grid.scss',
})
export class SolicitudesReposicionGrid implements OnInit {
  private readonly authService = inject(SupabaseAuthService);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly solicitudes = signal<SolicitudReposicionGridItem[]>([]);

  async ngOnInit(): Promise<void> {
    const { data, error } = await this.authService.getSolicitudesReposicion();

    this.loading.set(false);

    if (error) {
      this.errorMessage.set(error.message);
      return;
    }

    this.solicitudes.set(data as SolicitudReposicionGridItem[]);
  }
}
