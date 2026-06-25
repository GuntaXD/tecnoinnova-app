import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { SupabaseAuthService } from '../../../core/services/supabase-auth.service';

type ClienteRow = {
  nombre_completo: string;
  email: string;
  direccion: string;
  zona_geografica: string;
  telefono: string;
  estado_financiero: boolean;
};

@Component({
  selector: 'app-clientes-grid',
  imports: [CommonModule],
  templateUrl: './clientes-grid.html',
  styleUrl: './clientes-grid.scss',
})
export class ClientesGrid implements OnInit {
  private readonly authService = inject(SupabaseAuthService);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly clientes = signal<ClienteRow[]>([]);

  async ngOnInit(): Promise<void> {
    const { data, error } = await this.authService.getClientes();

    this.loading.set(false);

    if (error) {
      this.errorMessage.set(error.message);
      return;
    }

    this.clientes.set(data);
  }
}
