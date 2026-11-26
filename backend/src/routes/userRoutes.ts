import { Router } from 'express';
import {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    login,
} from '../controllers/userController';
import { validateRequest } from '../middlewares/validateRequest';
import { authMiddleware, requireRole } from '../middlewares/auth';
import { createUserSchema, updateUserSchema, loginSchema } from '../schemas/userSchema';

const router = Router();

// POST /api/users/login - Login (público)
router.post('/login', validateRequest(loginSchema), login);

// Todas as rotas abaixo requerem autenticação
router.use(authMiddleware);

// GET /api/users - Lista todos (admin, manager)
router.get('/', requireRole('admin', 'manager'), getAllUsers);

// GET /api/users/:id - Busca por ID (próprio usuário ou admin/manager)
router.get('/:id', getUserById);

// POST /api/users - Cria novo (apenas admin)
router.post('/', requireRole('admin'), validateRequest(createUserSchema), createUser);

// PUT /api/users/:id - Atualiza (próprio usuário ou admin)
router.put('/:id', validateRequest(updateUserSchema), updateUser);

// DELETE /api/users/:id - Remove (apenas admin)
router.delete('/:id', requireRole('admin'), deleteUser);

export default router;
