import { Routes } from '@angular/router';
import { authGuard, redirectIfAuthenticatedGuard } from './guards/auth.guard';
import { MainLayoutComponent } from './layout/main-layout.component';

export const routes: Routes = [
    // ── Telas públicas: tela cheia, SEM o shell do app ──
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

    // ── Shell do aplicativo: rotas protegidas (requerem autenticação) ──
    {
        path: '',
        component: MainLayoutComponent,
        canActivate: [authGuard],
        children: [
            // Home / Dashboard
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
        ],
    },

    // Fallback
    {
        path: '**',
        redirectTo: '',
    },
];
