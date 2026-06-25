import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { SupabaseAuthService } from '../services/supabase-auth.service';

export const adminGuard: CanActivateFn = async () => {
  const authService = inject(SupabaseAuthService);
  const router = inject(Router);

  const isAdmin = await authService.isCurrentUserAdmin();
  if (isAdmin) {
    return true;
  }

  return router.createUrlTree(['/']);
};

export const adminMatchGuard: CanMatchFn = async () => {
  const authService = inject(SupabaseAuthService);
  const router = inject(Router);

  const isAdmin = await authService.isCurrentUserAdmin();
  if (isAdmin) {
    return true;
  }

  return router.createUrlTree(['/']);
};
