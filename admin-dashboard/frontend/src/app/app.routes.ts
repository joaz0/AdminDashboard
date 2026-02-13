import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/dashboard/dashboard.component')
            .then(m => m.DashboardComponent),
    },
    {
        path: 'products',
        loadComponent: () => import('./pages/products/products.component')
            .then(m => m.ProductsComponent),
    },
    {
        path: 'users',
        loadComponent: () => import('./pages/users/users.component')
            .then(m => m.UsersComponent),
    },
    {
        path: '**',
        redirectTo: '',
    },
];
