import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../services/user.service';

/** Route guard: only logged-in users may open protected routes (e.g. Admin). */
export const authGuard: CanActivateFn = (_route, state) => {
  const user = inject(UserService);
  const router = inject(Router);
  if (user.isAuthenticated()) return true;
  return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};
