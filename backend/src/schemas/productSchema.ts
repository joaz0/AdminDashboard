import { z } from 'zod';

/**
 * Categorias permitidas para produtos
 */
export const ProductCategories = [
    'electronics',
    'clothing',
    'food',
    'furniture',
    'toys',
    'other',
] as const;

/**
 * Schema de criação de Produto
 * Define regras estritas de validação
 */
export const createProductSchema = z.object({
    name: z
        .string({ required_error: 'Nome é obrigatório' })
        .min(3, 'Nome deve ter pelo menos 3 caracteres')
        .max(100, 'Nome deve ter no máximo 100 caracteres'),

    description: z
        .string()
        .max(500, 'Descrição deve ter no máximo 500 caracteres')
        .optional(),

    price: z
        .number({ required_error: 'Preço é obrigatório' })
        .positive('Preço deve ser um valor positivo')
        .max(999999.99, 'Preço máximo é 999.999,99'),

    category: z.enum(ProductCategories, {
        errorMap: () => ({
            message: `Categoria deve ser uma das seguintes: ${ProductCategories.join(', ')}`,
        }),
    }),

    stock: z
        .number()
        .int('Estoque deve ser um número inteiro')
        .min(0, 'Estoque não pode ser negativo')
        .default(0),

    active: z.boolean().default(true),
});

/**
 * Schema de atualização de Produto (todos os campos opcionais)
 */
export const updateProductSchema = createProductSchema.partial();

/**
 * Tipos inferidos dos schemas
 */
export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
