import express from 'express';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { criarMovimentacao, listarMovimentacoesPorProduto, listarMovimentacoesPorCategoria } from '../controllers/movimentacaoController.js';

const router = express.Router();

// Criar movimentação (Entrada ou Saída)
router.post('/movimentacoes', authMiddleware, criarMovimentacao);
// Listar movimentações de um produto específico
router.get('/movimentacoes/produto/:produto_id', authMiddleware, listarMovimentacoesPorProduto);
// Listar movimentações de todos os produtos de uma categoria
router.get('/movimentacoes/categoria/:categoria_id', authMiddleware, listarMovimentacoesPorCategoria);

export default router;
