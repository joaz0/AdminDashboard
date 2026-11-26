import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, switchMap, filter, take, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

/**
 * Endpoints que NÃO devem disparar refresh token automático
 */
const NO_REFRESH_ENDPOINTS = ['/users/login', '/users/refresh', '/users/logout'];

/**
 * Interceptor para renovação automática de access token
 * Quando recebe 401, tenta usar refresh token para obter novo access token
 * e repete a requisição original
 */
export const tokenRefreshInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
    const authService = inject(AuthService);

    // Não tenta refresh para endpoints de auth
    const isAuthEndpoint = NO_REFRESH_ENDPOINTS.some((ep) => req.url.includes(ep));

    return next(req).pipe(
        catchError((error: HttpErrorResponse) => {
            // Só trata 401 (Unauthorized) em endpoints não-auth
            if (error.status !== 401 || isAuthEndpoint) {
                return throwError(() => error);
            }

            // Se não tem refresh token, faz logout
            const refreshToken = authService.getRefreshToken();
            if (!refreshToken) {
                authService.logout();
                return throwError(() => error);
            }

            // Se já está tentando refresh, espera o resultado
            if (authService['isRefreshing']) {
                return authService['refreshTokenSubject'].pipe(
                    filter((token) => token !== null),
                    take(1),
                    switchMap((newAccessToken) => {
                        const retryReq = req.clone({
                            setHeaders: { Authorization: `Bearer ${newAccessToken}` },
                        });
                        return next(retryReq);
                    })
                );
            }

            // Inicia processo de refresh
            authService['isRefreshing'] = true;
            authService['refreshTokenSubject'].next(null);

            return authService.refreshAccessToken().pipe(
                switchMap((newAccessToken) => {
                    authService['isRefreshing'] = false;
                    const retryReq = req.clone({
                        setHeaders: { Authorization: `Bearer ${newAccessToken}` },
                    });
                    return next(retryReq);
                }),
                catchError((err) => {
                    authService['isRefreshing'] = false;
                    authService.logout();
                    return throwError(() => err);
                })
            );
        })
    );
};