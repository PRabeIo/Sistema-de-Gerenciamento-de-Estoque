import express from 'express';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { roleMiddleware } from '../middlewares/roleMiddleware.js';
import { criarProduto, listarProdutos, atualizarProduto, desativarProduto, reativarProduto } from '../controllers/produtoController.js';

const router = express.Router();

// CRUD Produto
router.post('/produtos', authMiddleware, roleMiddleware(['ADMIN']), criarProduto);
router.get('/produtos', authMiddleware, listarProdutos);
router.put('/produtos/:id', authMiddleware, roleMiddleware(['ADMIN']), atualizarProduto);
router.patch('/produtos/:id/desativar', authMiddleware, roleMiddleware(['ADMIN']), desativarProduto);
router.patch('/produtos/:id/reativar', authMiddleware, roleMiddleware(['ADMIN']), reativarProduto);

export default router;
