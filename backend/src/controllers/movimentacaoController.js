import pool from '../config/database.js';


// Criar movimentação [POST]

export async function criarMovimentacao(req, res) {
  try {
    const { produto_id, tipo, quantidade } = req.body;
    const usuario_id = req.usuario.id; // vem do authMiddleware

    // Valida campos obrigatórios
    if (!produto_id || !tipo || !quantidade) {
      return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios' });
    }

    // Verifica se o produto existe (ativo)
    const produto = await pool.query(
      'SELECT id FROM produtos WHERE id = $1 AND ativo = true',
      [produto_id]
    );

    if (produto.rows.length === 0) {
      return res.status(404).json({ mensagem: 'Produto não encontrado ou inativo' });
    }

    // Insere movimentação (O trigger do banco vai atualizar a quantidade automaticamente)
    const result = await pool.query(
      `INSERT INTO movimentacoes (produto_id, usuario_id, tipo, quantidade)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [produto_id, usuario_id, tipo, quantidade]
    );
    res.status(201).json(result.rows[0]);

  } catch (err) {
  if (err.code === 'P0001') { // exceção do RAISE EXCEPTION do trigger
    return res.status(400).json({ mensagem: err.message });
  }
  console.error(err);
  res.status(500).send('Erro ao criar movimentação');
}
}

// Listar movimentações de um produto [GET]
export async function listarMovimentacoesPorProduto(req, res) {
  try {
    const { produto_id } = req.params;

    const result = await pool.query(
      `SELECT 
          m.id,
          m.tipo,
          m.quantidade,
          m.data,
          u.nome AS usuario,
          p.nome AS produto,
          c.nome AS categoria
       FROM movimentacoes m
       JOIN usuarios u ON m.usuario_id = u.id
       JOIN produtos p ON m.produto_id = p.id
       JOIN categorias c ON p.categoria_id = c.id
       WHERE m.produto_id = $1
       ORDER BY m.data DESC`,
      [produto_id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao listar movimentações do produto');
  }
}

// Listar movimentações de uma categoria [GET]

export async function listarMovimentacoesPorCategoria(req, res) {
  try {
    const { categoria_id } = req.params;

    const result = await pool.query(
      `SELECT 
          m.id,
          m.tipo,
          m.quantidade,
          m.data,
          u.nome AS usuario,
          p.nome AS produto
       FROM movimentacoes m
       JOIN usuarios u ON m.usuario_id = u.id
       JOIN produtos p ON m.produto_id = p.id
       WHERE p.categoria_id = $1
       ORDER BY m.data DESC`,
      [categoria_id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao listar movimentações da categoria');
  }
}
