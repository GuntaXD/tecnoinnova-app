import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { SupabaseAuthService } from '../../core/services/supabase-auth.service';

type ReporteTrabajoGridItem = {
  id_reporte: number;
  id_orden: number;
  fecha_ejecucion: string | null;
  firma_cliente: string | null;
  observaciones: string | null;
};

@Component({
  selector: 'app-reportes-grid',
  imports: [CommonModule],
  templateUrl: './reportes-grid.html',
  styleUrl: './reportes-grid.scss',
})
export class ReportesGrid implements OnInit {
  private readonly authService = inject(SupabaseAuthService);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly reportes = signal<ReporteTrabajoGridItem[]>([]);

  async ngOnInit(): Promise<void> {
    const { data, error } = await this.authService.getReportesTrabajo();

    this.loading.set(false);

    if (error) {
      this.errorMessage.set(error.message);
      return;
    }

    this.reportes.set(data as ReporteTrabajoGridItem[]);
  }
}
