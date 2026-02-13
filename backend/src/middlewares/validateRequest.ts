import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';

/**
 * Middleware de validação de requisições usando Zod
 * @param schema - Schema Zod para validar req.body
 */
export const validateRequest = (schema: ZodSchema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            // Valida o body da requisição
            schema.parse(req.body);
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                // Formata os erros de validação
                const formattedErrors = error.errors.map((err) => ({
                    field: err.path.join('.'),
                    message: err.message,
                    code: err.code,
                }));

                return res.status(400).json({
                    success: false,
                    message: 'Dados inválidos. Verifique os campos abaixo.',
                    errors: formattedErrors,
                });
            }

            // Repassa outros erros para o errorHandler
            next(error);
        }
    };
};
