import { Router } from 'express';
import {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    login,
    refreshToken,
    logout,
    forgotPassword,
    resetPassword,
} from '../controllers/userController';
import { validateRequest } from '../middlewares/validateRequest';
import { authMiddleware, requireRole } from '../middlewares/auth';
import { createUserSchema, updateUserSchema, loginSchema, refreshTokenSchema, logoutSchema, forgotPasswordSchema, resetPasswordSchema } from '../schemas/userSchema';

const router = Router();

// POST /api/users/login - Login (público)
router.post('/login', validateRequest(loginSchema), login);

// POST /api/users/refresh - Refresh token (público, mas valida refresh token)
router.post('/refresh', validateRequest(refreshTokenSchema), refreshToken);

// POST /api/users/logout - Logout (público, mas valida refresh token se enviado)
router.post('/logout', validateRequest(logoutSchema), logout);

// POST /api/users/forgot-password - Solicita reset de senha (público)
router.post('/forgot-password', validateRequest(forgotPasswordSchema), forgotPassword);

// POST /api/users/reset-password - Reseta senha com token (público)
router.post('/reset-password', validateRequest(resetPasswordSchema), resetPassword);

// Todas as rotas abaixo requerem autenticação (access token)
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
