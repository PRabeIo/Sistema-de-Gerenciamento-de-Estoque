import pool from '../config/database.js';

// Função Criar categoria (ADMIN) [POST]
export async function criarCategoria(req, res) {
  try {
    const { nome } = req.body;

    if (!nome) return res.status(400).json({ mensagem: 'Nome da categoria é obrigatório' });

    const result = await pool.query(
      'INSERT INTO categorias (nome) VALUES ($1) RETURNING id, nome, created_at',
      [nome]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao criar categoria');
  }
}

// Função Listar todas as categorias [GET]
export async function listarCategorias(req, res) {
  try {
    const result = await pool.query(
      'SELECT id, nome, created_at FROM categorias ORDER BY nome ASC'
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao listar categorias');
  }
}

// Função Atualizar categoria (ADMIN) [PUT]
export async function atualizarCategoria(req, res) {
  try {
    const { id } = req.params;
    const { nome } = req.body;

    if (!nome) return res.status(400).json({ mensagem: 'Nome da categoria é obrigatório' });

    const result = await pool.query(
      'UPDATE categorias SET nome = $1 WHERE id = $2 RETURNING id, nome, created_at',
      [nome, id]
    );

    if (result.rows.length === 0) return res.status(404).json({ mensagem: 'Categoria não encontrada' });

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao atualizar categoria');
  }
}
