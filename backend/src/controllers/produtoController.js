import pool from '../config/database.js';

// Criar produto (ADMIN) [POST] 
export async function criarProduto(req, res) {
  try {
    const { nome, categoria_id } = req.body;
    if (!nome || !categoria_id) {
      return res.status(400).json({ mensagem: 'Nome e categoria são obrigatórios' });
    }

    const result = await pool.query(
      'INSERT INTO produtos (nome, descricao,categoria_id) VALUES ($1, $2) RETURNING *',
      [nome, categoria_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao criar produto');
  }
}

// Listar produtos ativos [GET]
export async function listarProdutos(req, res) {
  try {
    const result = await pool.query(
      `SELECT p.id, p.nome, p.quantidade, p.ativo, c.nome as categoria, p.created_at
       FROM produtos p
       JOIN categorias c ON p.categoria_id = c.id
       WHERE p.ativo = true
       ORDER BY p.id`
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao listar produtos');
  }
}

// Atualizar produto (ADMIN) [PUT]
export async function atualizarProduto(req, res) {
  try {
    const { id } = req.params;
    const { nome, descricao, categoria_id } = req.body;

    if (!nome || !categoria_id) {
      return res.status(400).json({ mensagem: 'Nome e categoria são obrigatórios' });
    }

    const result = await pool.query(
      `UPDATE produtos
       SET nome = $1,
           descricao = $2,
           categoria_id = $3
       WHERE id = $4 AND ativo = true
       RETURNING *`,
      [nome, descricao, categoria_id, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ mensagem: 'Produto não encontrado' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao atualizar produto');
  }
}


// Desativar produto (soft delete) (ADMIN) [PATCH]
export async function desativarProduto(req, res) {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `UPDATE produtos
       SET ativo = false
       WHERE id = $1
       RETURNING id, nome`,
      [id]
    );

    if (result.rows.length === 0) return res.status(404).json({ mensagem: 'Produto não encontrado' });

    res.json({ mensagem: 'Produto desativado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao desativar produto');
  }
}

// Reativar produto (ADMIN) [PATCH]
export async function reativarProduto(req, res) {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `UPDATE produtos
       SET ativo = true
       WHERE id = $1
       RETURNING id, nome`,
      [id]
    );

    if (result.rows.length === 0) return res.status(404).json({ mensagem: 'Produto não encontrado' });

    res.json({ mensagem: 'Produto reativado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao reativar produto');
  }
}
