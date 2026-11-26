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
 * Schema de refresh token
 */
export const refreshTokenSchema = z.object({
    refreshToken: z.string().min(1, 'Refresh token é obrigatório'),
});

/**
 * Schema de logout
 */
export const logoutSchema = z.object({
    refreshToken: z.string().optional(),
});

/**
 * Schema de esqueci a senha (solicita reset)
 */
export const forgotPasswordSchema = z.object({
    email: z.string().email('Email inválido'),
});

/**
 * Schema de reset de senha
 */
export const resetPasswordSchema = z.object({
    token: z.string().min(1, 'Token é obrigatório'),
    password: z
        .string({ required_error: 'Nova senha é obrigatória' })
        .min(6, 'Senha deve ter pelo menos 6 caracteres')
        .max(50, 'Senha deve ter no máximo 50 caracteres'),
    confirmPassword: z.string().min(1, 'Confirmação de senha é obrigatória'),
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Senhas não conferem',
    path: ['confirmPassword'],
});

/**
 * Tipos inferidos
 */
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>;
export type LogoutInput = z.infer<typeof logoutSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
