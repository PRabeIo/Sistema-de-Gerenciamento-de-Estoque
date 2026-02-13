import express from 'express';
import { criarUsuario, listarUsuarios, atualizarUsuario, desativarUsuario, reativarUsuario, login } from '../controllers/usuarioController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { roleMiddleware } from '../middlewares/roleMiddleware.js';

const router = express.Router();

// Login
router.post('/login', login);

// CRUD Usuário
router.post('/usuarios', authMiddleware, roleMiddleware(['ADMIN']), criarUsuario);
router.get('/usuarios', authMiddleware, listarUsuarios);
router.put('/usuarios/:id', authMiddleware, roleMiddleware(['ADMIN']), atualizarUsuario);
router.patch('/usuarios/:id/desativar', authMiddleware, roleMiddleware(['ADMIN']), desativarUsuario);
router.patch('/usuarios/:id/reativar', authMiddleware, roleMiddleware(['ADMIN']), reativarUsuario);


export default router;