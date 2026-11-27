import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { AuthService } from '../services/auth.service';

/**
 * Endpoints que NÃO devem receber o token de autenticação
 */
const PUBLIC_ENDPOINTS = ['/users/login'];

/**
 * Interceptor para adicionar token JWT nas requisições autenticadas
 */
export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
    const authService = inject(AuthService);

    // Verifica se é endpoint público
    const isPublic = PUBLIC_ENDPOINTS.some((ep) => req.url.includes(ep));

    // Se é público ou não tem token, passa direto
    if (isPublic) {
        return next(req);
    }

    const token = authService.getAccessToken();

    if (!token) {
        return next(req);
    }

    // Clona a requisição adicionando o header Authorization
    const authReq = req.clone({
        setHeaders: {
            Authorization: `Bearer ${token}`,
        },
    });

    return next(authReq);
};