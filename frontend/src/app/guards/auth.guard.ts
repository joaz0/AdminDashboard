import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Guard para proteger rotas que requerem autenticação
 * Redireciona para login se não autenticado
 */
export const authGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.isAuthenticated()) {
        return true;
    }

    // Salva a URL tentativa para redirecionar após login
    localStorage.setItem('redirectUrl', state.url);
    router.navigate(['/login']);
    return false;
};

/**
 * Guard para rotas que só admins podem acessar
 */
export const adminGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.isAuthenticated() && authService.isAdmin()) {
        return true;
    }

    if (!authService.isAuthenticated()) {
        localStorage.setItem('redirectUrl', state.url);
        router.navigate(['/login']);
    } else {
        router.navigate(['/']);
    }
    return false;
};

/**
 * Guard para redirecionar usuários autenticados para longe do login
 * (ex: se já logado e tenta acessar /login, vai para dashboard)
 */
export const redirectIfAuthenticatedGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.isAuthenticated()) {
        router.navigate(['/']);
        return false;
    }

    return true;
};