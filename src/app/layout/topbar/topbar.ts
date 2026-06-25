import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SupabaseAuthService } from '../../core/services/supabase-auth.service';

@Component({
  selector: 'app-topbar',
  imports: [],
  templateUrl: './topbar.html',
  styleUrl: './topbar.scss',
})
export class Topbar implements OnInit {
  private readonly authService = inject(SupabaseAuthService);
  private readonly router = inject(Router);
  protected readonly userDisplayName = signal('Perfil');

  async ngOnInit(): Promise<void> {
    const session = await this.authService.getSession();
    const user = session?.user;

    if (!user) {
      return;
    }

    const metadata = user.user_metadata as Record<string, unknown> | undefined;
    const rawName =
      metadata?.['nombre_completo'] ??
      metadata?.['full_name'] ??
      metadata?.['name'] ??
      user.email ??
      'Perfil';

    const normalizedName = String(rawName).trim();
    this.userDisplayName.set(normalizedName || 'Perfil');
  }

  protected async onLogout(): Promise<void> {
    await this.authService.signOut();
    await this.router.navigateByUrl('/auth/login');
  }
}
