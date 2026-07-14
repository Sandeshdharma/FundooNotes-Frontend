import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('email'); // Using email as the indicator of login for now

  if (token) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};
