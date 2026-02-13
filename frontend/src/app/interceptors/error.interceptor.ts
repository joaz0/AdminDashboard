import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '../services/toast.service';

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
 * Interceptor funcional para capturar erros HTTP globalmente
 * Identifica erros de validação (Zod) e erros de conexão
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
    const toast = inject(ToastService);

    return next(req).pipe(
        catchError((error: HttpErrorResponse) => {
            // Erro de conexão (servidor offline)
            if (error.status === 0) {
                toast.error(
                    'Não foi possível conectar ao servidor. Verifique sua conexão.',
                    'Servidor Offline'
                );
                return throwError(() => error);
            }

            // Erro de validação (400 com lista de erros Zod)
            if (error.status === 400) {
                const apiError = error.error as ApiErrorResponse;

                if (apiError.errors && Array.isArray(apiError.errors)) {
                    // Formata os erros de validação
                    toast.validationErrors(apiError.errors);
                } else {
                    toast.error(apiError.message || 'Dados inválidos');
                }
                return throwError(() => error);
            }

            // Erro de autenticação
            if (error.status === 401) {
                toast.error('Sessão expirada. Faça login novamente.', 'Não Autorizado');
                return throwError(() => error);
            }

            // Erro de permissão
            if (error.status === 403) {
                toast.error('Você não tem permissão para esta ação.', 'Acesso Negado');
                return throwError(() => error);
            }

            // Recurso não encontrado
            if (error.status === 404) {
                toast.error('O recurso solicitado não foi encontrado.', 'Não Encontrado');
                return throwError(() => error);
            }

            // Erro interno do servidor
            if (error.status >= 500) {
                toast.error(
                    'Ocorreu um erro no servidor. Tente novamente mais tarde.',
                    'Erro do Servidor'
                );
                return throwError(() => error);
            }

            // Outros erros
            const apiError = error.error as ApiErrorResponse;
            toast.error(apiError?.message || 'Ocorreu um erro inesperado.');

            return throwError(() => error);
        })
    );
};
