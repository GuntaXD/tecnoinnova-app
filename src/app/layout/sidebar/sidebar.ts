import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SupabaseAuthService } from '../../core/services/supabase-auth.service';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar implements OnInit {
  private readonly authService = inject(SupabaseAuthService);

  protected readonly canViewAdmin = signal(false);

  async ngOnInit(): Promise<void> {
    const isAdmin = await this.authService.isCurrentUserAdmin();
    this.canViewAdmin.set(isAdmin);
  }
}
