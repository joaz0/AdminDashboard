import { Routes } from '@angular/router';
import { authGuard, redirectIfAuthenticatedGuard } from './guards/auth.guard';

export const routes: Routes = [
    // Login page - redireciona se já autenticado
    {
        path: 'login',
        canActivate: [redirectIfAuthenticatedGuard],
        loadComponent: () => import('./pages/login/login.component')
            .then(m => m.LoginComponent),
    },

    // Forgot password - público
    {
        path: 'forgot-password',
        canActivate: [redirectIfAuthenticatedGuard],
        loadComponent: () => import('./pages/forgot-password/forgot-password.component')
            .then(m => m.ForgotPasswordComponent),
    },

    // Reset password - público (com token na query string)
    {
        path: 'reset-password',
        canActivate: [redirectIfAuthenticatedGuard],
        loadComponent: () => import('./pages/reset-password/reset-password.component')
            .then(m => m.ResetPasswordComponent),
    },

    // Rotas protegidas - requerem autenticação
    {
        path: '',
        canActivate: [authGuard],
        loadComponent: () => import('./pages/dashboard/dashboard.component')
            .then(m => m.DashboardComponent),
    },
    {
        path: 'products',
        canActivate: [authGuard],
        loadComponent: () => import('./pages/products/products.component')
            .then(m => m.ProductsComponent),
    },
    {
        path: 'users',
        canActivate: [authGuard],
        loadComponent: () => import('./pages/users/users.component')
            .then(m => m.UsersComponent),
    },

    // Fallback
    {
        path: '**',
        redirectTo: '',
    },
];
