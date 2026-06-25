import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { SupabaseAuthService } from '../../../core/services/supabase-auth.service';

type EmpleadoRow = {
  nombre_completo: string;
  email: string;
  rol: string;
  zona_geografica: string;
  disponibilidad: boolean;
  user_id: string;
};

@Component({
  selector: 'app-empleados-grid',
  imports: [CommonModule],
  templateUrl: './empleados-grid.html',
  styleUrl: './empleados-grid.scss',
})
export class EmpleadosGrid implements OnInit {
  private readonly authService = inject(SupabaseAuthService);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly empleados = signal<EmpleadoRow[]>([]);

  async ngOnInit(): Promise<void> {
    const { data, error } = await this.authService.getEmpleados();

    this.loading.set(false);

    if (error) {
      this.errorMessage.set(error.message);
      return;
    }

    this.empleados.set(data);
  }
}
