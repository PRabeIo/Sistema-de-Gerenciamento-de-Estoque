import express from 'express';
import { criarCategoria, listarCategorias, atualizarCategoria } from '../controllers/categoriaController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { roleMiddleware } from '../middlewares/roleMiddleware.js';

const router = express.Router();

// Criar categoria → apenas ADMIN
router.post('/categorias', authMiddleware, roleMiddleware(['ADMIN']), criarCategoria);
// Atualizar categoria → apenas ADMIN
router.put('/categorias/:id', authMiddleware, roleMiddleware(['ADMIN']), atualizarCategoria);
// Listar categorias → todos usuários podem ver
router.get('/categorias', authMiddleware, listarCategorias);


export default router;
