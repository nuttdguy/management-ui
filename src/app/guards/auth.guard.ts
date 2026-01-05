import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../api/auth.service';

export const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  const token = authService.getAuthToken();

  if (token) {
    // User is authenticated
    return true;
  }

  // User is not authenticated, redirect to login
  console.log('User not authenticated, redirecting to login...');
  return router.createUrlTree(['/']);
};