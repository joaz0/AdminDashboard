import { z } from 'zod';

/**
 * Roles permitidas para usuários
 */
export const UserRoles = ['admin', 'manager', 'user'] as const;

/**
 * Schema de criação de Usuário
 */
export const createUserSchema = z.object({
    name: z
        .string({ required_error: 'Nome é obrigatório' })
        .min(2, 'Nome deve ter pelo menos 2 caracteres')
        .max(100, 'Nome deve ter no máximo 100 caracteres'),

    email: z
        .string({ required_error: 'Email é obrigatório' })
        .email('Email inválido')
        .max(150, 'Email deve ter no máximo 150 caracteres'),

    password: z
        .string({ required_error: 'Senha é obrigatória' })
        .min(6, 'Senha deve ter pelo menos 6 caracteres')
        .max(50, 'Senha deve ter no máximo 50 caracteres'),

    role: z.enum(UserRoles).default('user'),

    active: z.boolean().default(true),
});

/**
 * Schema de atualização de Usuário (senha opcional)
 */
export const updateUserSchema = createUserSchema.partial().omit({ password: true });

/**
 * Schema de login
 */
export const loginSchema = z.object({
    email: z.string().email('Email inválido'),
    password: z.string().min(1, 'Senha é obrigatória'),
});

/**
 * Tipos inferidos
 */
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
