import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../api/auth.service';

export const loginGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  const token = authService.getAuthToken();

  if (token) {
    // User is already logged in, redirect to dashboard
    console.log('User already authenticated, redirecting to dashboard...');
    return router.createUrlTree(['/dashboard']);
  }

  // User is not authenticated, allow access to login page
  return true;
};