import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '../services/toast.service';
import { AuthService } from '../services/auth.service';

/**
 * Interface para erros de validação do Zod
 */
interface ValidationError {
    field: string;
    message: string;
    code?: string;
}

/**
 * Interface para resposta de erro da API
 */
interface ApiErrorResponse {
    success: boolean;
    message: string;
    errors?: ValidationError[];
}

/**
 * Endpoints que não devem mostrar toast de erro (tratados localmente)
 */
const SILENT_ENDPOINTS = ['/users/login', '/users/refresh', '/users/logout', '/users/forgot-password', '/users/reset-password'];

/**
 * Interceptor funcional para capturar erros HTTP globalmente
 * Identifica erros de validação (Zod), autenticação, conexão, etc.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
    const toast = inject(ToastService);
    const authService = inject(AuthService);

    // Verifica se deve silenciar erros para este endpoint
    const isSilent = SILENT_ENDPOINTS.some((ep) => req.url.includes(ep));

    return next(req).pipe(
        catchError((error: HttpErrorResponse) => {
            // Erro de conexão (servidor offline)
            if (error.status === 0) {
                if (!isSilent) {
                    toast.error(
                        'Não foi possível conectar ao servidor. Verifique sua conexão.',
                        'Servidor Offline'
                    );
                }
                return throwError(() => error);
            }

            // Erro de validação (400 com lista de erros Zod)
            if (error.status === 400) {
                const apiError = error.error as ApiErrorResponse;

                if (apiError.errors && Array.isArray(apiError.errors)) {
                    if (!isSilent) {
                        toast.validationErrors(apiError.errors);
                    }
                } else if (!isSilent) {
                    toast.error(apiError.message || 'Dados inválidos');
                }
                return throwError(() => error);
            }

            // Erro de autenticação (401) - token expirado ou inválido
            if (error.status === 401) {
                // Faz logout automático e redireciona para login
                authService.logout();
                if (!isSilent) {
                    toast.warning('Sua sessão expirou. Faça login novamente.', 'Sessão Expirada');
                }
                return throwError(() => error);
            }

            // Erro de permissão (403)
            if (error.status === 403) {
                if (!isSilent) {
                    toast.error('Você não tem permissão para esta ação.', 'Acesso Negado');
                }
                return throwError(() => error);
            }

            // Recurso não encontrado (404)
            if (error.status === 404) {
                if (!isSilent) {
                    toast.error('O recurso solicitado não foi encontrado.', 'Não Encontrado');
                }
                return throwError(() => error);
            }

            // Erro interno do servidor (5xx)
            if (error.status >= 500) {
                if (!isSilent) {
                    toast.error(
                        'Ocorreu um erro no servidor. Tente novamente mais tarde.',
                        'Erro do Servidor'
                    );
                }
                return throwError(() => error);
            }

            // Outros erros
            const apiError = error.error as ApiErrorResponse;
            if (!isSilent) {
                toast.error(apiError?.message || 'Ocorreu um erro inesperado.');
            }

            return throwError(() => error);
        })
    );
};
