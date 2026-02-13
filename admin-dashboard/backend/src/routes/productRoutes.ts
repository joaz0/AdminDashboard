import { Router } from 'express';
import {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} from '../controllers/productController';
import { validateRequest } from '../middlewares/validateRequest';
import { createProductSchema, updateProductSchema } from '../schemas/productSchema';

const router = Router();

// GET /api/products - Lista todos
router.get('/', getAllProducts);

// GET /api/products/:id - Busca por ID
router.get('/:id', getProductById);

// POST /api/products - Cria novo (com validação Zod)
router.post('/', validateRequest(createProductSchema), createProduct);

// PUT /api/products/:id - Atualiza (com validação Zod)
router.put('/:id', validateRequest(updateProductSchema), updateProduct);

// DELETE /api/products/:id - Remove
router.delete('/:id', deleteProduct);

export default router;
