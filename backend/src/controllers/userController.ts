import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma';
import { CreateUserInput, UpdateUserInput, LoginInput } from '../schemas/userSchema';

const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production';
const JWT_EXPIRES_IN = '24h';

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

        // Gera JWT
        const token = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        // Retorna usuário (sem senha) + token
        const { password: _, ...userWithoutPassword } = user;
        res.json({
            success: true,
            data: {
                user: userWithoutPassword,
                token,
            },
            message: 'Login realizado com sucesso',
        });
    } catch (error) {
        next(error);
    }
};
