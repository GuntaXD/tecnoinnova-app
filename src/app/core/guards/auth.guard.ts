import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SupabaseAuthService } from '../services/supabase-auth.service';

export const authGuard: CanActivateFn = async () => {
  const authService = inject(SupabaseAuthService);
  const router = inject(Router);

  const session = await authService.getSession();

  if (session) {
    return true;
  }

  return router.createUrlTree(['/auth/login']);
};
