import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

interface ApiError extends Error {
    statusCode?: number;
    errors?: unknown;
}

/**
 * Middleware global de tratamento de erros
 * Captura e formata erros antes de enviar resposta
 */
export const errorHandler = (
    err: ApiError,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error('❌ Error:', err.message);

    // Erros de validação Zod
    if (err instanceof ZodError) {
        return res.status(400).json({
            success: false,
            message: 'Erro de validação',
            errors: err.errors.map((e) => ({
                field: e.path.join('.'),
                message: e.message,
            })),
        });
    }

    // Erros com status code definido
    if (err.statusCode) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            errors: err.errors,
        });
    }

    // Erros internos do servidor
    return res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
};
