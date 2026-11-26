import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { AUTH_ROUTES } from './auth/auth.routes';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

    ...AUTH_ROUTES,

    {
        path: '',
        component: Layout,
        canActivate: [authGuard],
        children: [
            // {
            //     path: 'dashboard',
            //     loadComponent: () =>
            //         import('./dashboard/dashboard.component')
            //             .then(m => m.DashboardComponent)
            // },
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            }
        ]
    },

    {
        path: '**',
        redirectTo: 'dashboard'
    }

];
