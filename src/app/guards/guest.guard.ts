import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const guestGuard: CanActivateFn = (route, state) => {

    const router = inject(Router);

    // Temporary authentication check
    const isAuthenticated = false;

    if (isAuthenticated) {
        return router.createUrlTree(['/dashboard']);
    }

    return true;
};