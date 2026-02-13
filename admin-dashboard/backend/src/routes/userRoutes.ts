import { Router } from 'express';
import {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
} from '../controllers/userController';
import { validateRequest } from '../middlewares/validateRequest';
import { createUserSchema, updateUserSchema } from '../schemas/userSchema';

const router = Router();

// GET /api/users - Lista todos
router.get('/', getAllUsers);

// GET /api/users/:id - Busca por ID
router.get('/:id', getUserById);

// POST /api/users - Cria novo (com validação Zod)
router.post('/', validateRequest(createUserSchema), createUser);

// PUT /api/users/:id - Atualiza (com validação Zod)
router.put('/:id', validateRequest(updateUserSchema), updateUser);

// DELETE /api/users/:id - Remove
router.delete('/:id', deleteUser);

export default router;
