import { Request, Response, NextFunction } from 'express';
import prisma from '../lib/prisma';
import { CreateProductInput, UpdateProductInput } from '../schemas/productSchema';

/**
 * Lista todos os produtos
 */
export const getAllProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const products = await prisma.product.findMany({
            orderBy: { createdAt: 'desc' },
        });
        res.json({ success: true, data: products });
    } catch (error) {
        next(error);
    }
};

/**
 * Busca produto por ID
 */
export const getProductById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const product = await prisma.product.findUnique({
            where: { id: parseInt(id) },
        });

        if (!product) {
            return res.status(404).json({ success: false, message: 'Produto não encontrado' });
        }

        res.json({ success: true, data: product });
    } catch (error) {
        next(error);
    }
};

/**
 * Cria um novo produto
 */
export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data: CreateProductInput = req.body;
        const product = await prisma.product.create({ data });
        res.status(201).json({ success: true, data: product, message: 'Produto criado com sucesso' });
    } catch (error) {
        next(error);
    }
};

/**
 * Atualiza um produto
 */
export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const data: UpdateProductInput = req.body;

        const product = await prisma.product.update({
            where: { id: parseInt(id) },
            data,
        });

        res.json({ success: true, data: product, message: 'Produto atualizado com sucesso' });
    } catch (error) {
        next(error);
    }
};

/**
 * Remove um produto
 */
export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        await prisma.product.delete({
            where: { id: parseInt(id) },
        });

        res.json({ success: true, message: 'Produto removido com sucesso' });
    } catch (error) {
        next(error);
    }
};
