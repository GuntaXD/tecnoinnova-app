import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { SupabaseAuthService } from '../../core/services/supabase-auth.service';

type ProveedorGridItem = {
  id_proveedor: number;
  nombre_empresa: string;
  contacto_principal: string | null;
  email: string | null;
};

@Component({
  selector: 'app-proveedores-grid',
  imports: [CommonModule],
  templateUrl: './proveedores-grid.html',
  styleUrl: './proveedores-grid.scss',
})
export class ProveedoresGrid implements OnInit {
  private readonly authService = inject(SupabaseAuthService);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly proveedores = signal<ProveedorGridItem[]>([]);

  async ngOnInit(): Promise<void> {
    const { data, error } = await this.authService.getProveedores();

    this.loading.set(false);

    if (error) {
      this.errorMessage.set(error.message);
      return;
    }

    this.proveedores.set(data as ProveedorGridItem[]);
  }
}
