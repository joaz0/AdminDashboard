import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production';

/**
 * Interface para o payload do JWT
 */
interface JwtPayload {
    userId: number;
    email: string;
    role: string;
}

/**
 * Estende o Request do Express para incluir user
 */
declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload;
        }
    }
}

/**
 * Middleware de autenticação - valida JWT e anexa user ao request
 */
export const authMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Token de autenticação não fornecido',
            });
        }

        const token = authHeader.split(' ')[1];

        // Verifica e decodifica o token
        const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

        // Busca usuário no banco para verificar se ainda existe e está ativo
        const user = await prisma.user.findUnique({
            where: { id: decoded.userId },
            select: { id: true, email: true, role: true, active: true },
        });

        if (!user || !user.active) {
            return res.status(401).json({
                success: false,
                message: 'Usuário não encontrado ou inativo',
            });
        }

        // Anexa usuário ao request
        req.user = {
            userId: user.id,
            email: user.email,
            role: user.role,
        };

        next();
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            return res.status(401).json({
                success: false,
                message: 'Token expirado',
            });
        }

        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({
                success: false,
                message: 'Token inválido',
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Erro na autenticação',
        });
    }
};

/**
 * Middleware para verificar roles específicas
 */
export const requireRole = (...allowedRoles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Não autenticado',
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Permissão insuficiente',
            });
        }

        next();
    };
};

/**
 * Middleware opcional - não falha se não tiver token, apenas anexa se tiver
 */
export const optionalAuth = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return next();
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

        const user = await prisma.user.findUnique({
            where: { id: decoded.userId },
            select: { id: true, email: true, role: true, active: true },
        });

        if (user && user.active) {
            req.user = {
                userId: user.id,
                email: user.email,
                role: user.role,
            };
        }

        next();
    } catch {
        // Ignora erros de token em middleware opcional
        next();
    }
};