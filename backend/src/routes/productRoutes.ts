import { Router } from 'express';
import {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} from '../controllers/productController';
import { validateRequest } from '../middlewares/validateRequest';
import { authMiddleware, requireRole } from '../middlewares/auth';
import { createProductSchema, updateProductSchema } from '../schemas/productSchema';

const router = Router();

// Todas as rotas requerem autenticação
router.use(authMiddleware);

// GET /api/products - Lista todos (todos usuários autenticados)
router.get('/', getAllProducts);

// GET /api/products/:id - Busca por ID
router.get('/:id', getProductById);

// POST /api/products - Cria novo (admin, manager)
router.post('/', requireRole('admin', 'manager'), validateRequest(createProductSchema), createProduct);

// PUT /api/products/:id - Atualiza (admin, manager)
router.put('/:id', requireRole('admin', 'manager'), validateRequest(updateProductSchema), updateProduct);

// DELETE /api/products/:id - Remove (apenas admin)
router.delete('/:id', requireRole('admin'), deleteProduct);

export default router;
