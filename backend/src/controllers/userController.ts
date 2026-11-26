import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma';
import { CreateUserInput, UpdateUserInput, LoginInput, ForgotPasswordInput, ResetPasswordInput } from '../schemas/userSchema';

const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production';
const JWT_EXPIRES_IN = '24h';
const REFRESH_TOKEN_EXPIRES_IN = '7d';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'dev-refresh-secret-change-in-production';

/**
 * Gera um refresh token aleatório seguro
 */
function generateRefreshToken(): string {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Buffer.from(array).toString('base64url');
}

/**
 * Lista todos os usuários (sem senha)
 */
export const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                active: true,
                createdAt: true,
                updatedAt: true,
            },
            orderBy: { createdAt: 'desc' },
        });
        res.json({ success: true, data: users });
    } catch (error) {
        next(error);
    }
};

/**
 * Busca usuário por ID
 */
export const getUserById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const user = await prisma.user.findUnique({
            where: { id: parseInt(id) },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                active: true,
                createdAt: true,
                updatedAt: true,
            },
        });

        if (!user) {
            return res.status(404).json({ success: false, message: 'Usuário não encontrado' });
        }

        res.json({ success: true, data: user });
    } catch (error) {
        next(error);
    }
};

/**
 * Cria um novo usuário
 */
export const createUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data: CreateUserInput = req.body;

        // Verifica se email já existe
        const existingUser = await prisma.user.findUnique({
            where: { email: data.email },
        });

        if (existingUser) {
            return res.status(400).json({ success: false, message: 'Email já está em uso' });
        }

        // Hash da senha antes de salvar
        const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);

        const user = await prisma.user.create({
            data: {
                ...data,
                password: hashedPassword,
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                active: true,
                createdAt: true,
            },
        });

        res.status(201).json({ success: true, data: user, message: 'Usuário criado com sucesso' });
    } catch (error) {
        next(error);
    }
};

/**
 * Atualiza um usuário
 */
export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const data: UpdateUserInput = req.body;

        const user = await prisma.user.update({
            where: { id: parseInt(id) },
            data,
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                active: true,
                updatedAt: true,
            },
        });

        res.json({ success: true, data: user, message: 'Usuário atualizado com sucesso' });
    } catch (error) {
        next(error);
    }
};

/**
 * Remove um usuário
 */
export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        await prisma.user.delete({
            where: { id: parseInt(id) },
        });

        res.json({ success: true, message: 'Usuário removido com sucesso' });
    } catch (error) {
        next(error);
    }
};

/**
 * Login do usuário
 */
export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data: LoginInput = req.body;

        // Busca usuário com senha
        const user = await prisma.user.findUnique({
            where: { email: data.email },
        });

        if (!user) {
            return res.status(401).json({ success: false, message: 'Credenciais inválidas' });
        }

        if (!user.active) {
            return res.status(401).json({ success: false, message: 'Usuário inativo' });
        }

        // Verifica senha
        const isValidPassword = await bcrypt.compare(data.password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ success: false, message: 'Credenciais inválidas' });
        }

        // Gera Access Token (JWT)
        const accessToken = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        // Gera Refresh Token
        const refreshToken = generateRefreshToken();
        const refreshTokenExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 dias

        // Salva refresh token no banco
        await prisma.user.update({
            where: { id: user.id },
            data: {
                refreshToken,
                refreshTokenExpiry,
            },
        });

        // Retorna usuário (sem senha) + tokens
        const { password: _, refreshToken: __, refreshTokenExpiry: ___, ...userWithoutPassword } = user;
        res.json({
            success: true,
            data: {
                user: userWithoutPassword,
                accessToken,
                refreshToken,
            },
            message: 'Login realizado com sucesso',
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Refresh Access Token usando Refresh Token
 */
export const refreshToken = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(400).json({ success: false, message: 'Refresh token é obrigatório' });
        }

        // Busca usuário pelo refresh token
        const user = await prisma.user.findFirst({
            where: { refreshToken },
        });

        if (!user) {
            return res.status(401).json({ success: false, message: 'Refresh token inválido' });
        }

        if (!user.active) {
            return res.status(401).json({ success: false, message: 'Usuário inativo' });
        }

        // Verifica expiração do refresh token
        if (user.refreshTokenExpiry && new Date() > user.refreshTokenExpiry) {
            // Limpa refresh token expirado
            await prisma.user.update({
                where: { id: user.id },
                data: { refreshToken: null, refreshTokenExpiry: null },
            });
            return res.status(401).json({ success: false, message: 'Refresh token expirado. Faça login novamente.' });
        }

        // Gera novo Access Token
        const newAccessToken = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        // Opcional: Rotaciona refresh token (gera novo)
        const newRefreshToken = generateRefreshToken();
        const newRefreshTokenExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

        await prisma.user.update({
            where: { id: user.id },
            data: {
                refreshToken: newRefreshToken,
                refreshTokenExpiry: newRefreshTokenExpiry,
            },
        });

        res.json({
            success: true,
            data: {
                accessToken: newAccessToken,
                refreshToken: newRefreshToken,
            },
            message: 'Token renovado com sucesso',
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Logout - invalida refresh token
 */
export const logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { refreshToken } = req.body;

        if (refreshToken) {
            // Invalida refresh token específico
            await prisma.user.updateMany({
                where: { refreshToken },
                data: { refreshToken: null, refreshTokenExpiry: null },
            });
        }

        res.json({ success: true, message: 'Logout realizado com sucesso' });
    } catch (error) {
        next(error);
    }
};

/**
 * Esqueci a senha - gera token de reset e envia por email (simulado)
 */
export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data: ForgotPasswordInput = req.body;

        // Busca usuário pelo email
        const user = await prisma.user.findUnique({
            where: { email: data.email },
        });

        // Sempre retorna sucesso para não revelar se email existe
        if (!user) {
            return res.json({
                success: true,
                message: 'Se o email existir, enviaremos instruções de recuperação.',
            });
        }

        if (!user.active) {
            return res.json({
                success: true,
                message: 'Se o email existir, enviaremos instruções de recuperação.',
            });
        }

        // Gera token de reset seguro (32 bytes = 43 chars base64url)
        const resetToken = generateRefreshToken();
        const resetTokenExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hora

        // Salva token no banco
        await prisma.user.update({
            where: { id: user.id },
            data: {
                resetToken,
                resetTokenExpiry,
            },
        });

        // TODO: Enviar email real com o token
        // Por enquanto, logamos no console (desenvolvimento)
        console.log(`🔑 Reset token for ${user.email}: ${resetToken}`);
        console.log(`🔗 Reset URL: ${process.env.FRONTEND_URL || 'http://localhost:4200'}/reset-password?token=${resetToken}`);

        // Em produção, enviar email:
        // await emailService.sendPasswordReset(user.email, resetToken);

        res.json({
            success: true,
            message: 'Se o email existir, enviaremos instruções de recuperação.',
            // Em desenvolvimento, retorna o token para teste
            ...(process.env.NODE_ENV === 'development' && { devToken: resetToken }),
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Reset de senha - valida token e atualiza senha
 */
export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data: ResetPasswordInput = req.body;

        // Busca usuário pelo reset token
        const user = await prisma.user.findFirst({
            where: { resetToken: data.token },
        });

        if (!user) {
            return res.status(400).json({ success: false, message: 'Token de recuperação inválido' });
        }

        // Verifica expiração do token
        if (user.resetTokenExpiry && new Date() > user.resetTokenExpiry) {
            // Limpa token expirado
            await prisma.user.update({
                where: { id: user.id },
                data: { resetToken: null, resetTokenExpiry: null },
            });
            return res.status(400).json({ success: false, message: 'Token de recuperação expirado. Solicite novamente.' });
        }

        // Hash da nova senha
        const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);

        // Atualiza senha e limpa token de reset
        await prisma.user.update({
            where: { id: user.id },
            data: {
                password: hashedPassword,
                resetToken: null,
                resetTokenExpiry: null,
                // Invalida refresh tokens atuais por segurança
                refreshToken: null,
                refreshTokenExpiry: null,
            },
        });

        res.json({
            success: true,
            message: 'Senha alterada com sucesso. Faça login com a nova senha.',
        });
    } catch (error) {
        next(error);
    }
};
