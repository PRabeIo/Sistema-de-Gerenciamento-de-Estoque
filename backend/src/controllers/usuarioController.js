import pool from '../config/database.js';
import { hashSenha } from '../utils/hashSenha.js';
import jwt from 'jsonwebtoken';
import { compareSenha } from '../utils/hashSenha.js'; // função para comparar hash

// Função Criar novo usuário (ADMIN) [POST]
export async function criarUsuario(req, res) {
  try {
    const { nome, email, senha, telefone, role } = req.body;
    const senhaHash = await hashSenha(senha);
    await pool.query(
      `INSERT INTO usuarios (nome, email, senha, telefone, role)
       VALUES ($1, $2, $3, $4, $5)`,
      [nome, email, senhaHash, telefone, role]
    );
    res.status(201).send('Usuário criado com sucesso');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao criar usuário');
  }
}

// Função Listar Usuários Ativos [GET]
export async function listarUsuarios(req, res) {
  try {
    const result = await pool.query('SELECT id, nome, email, telefone, role, created_at FROM usuarios WHERE ativo = true ORDER BY nome ASC');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao listar usuários');
  }
}

// Função Atualizar Usuário (ADMIN) [PUT]
export async function atualizarUsuario(req, res) {
  try {
    const { id } = req.params;
    const { nome, telefone, role } = req.body;

    const result = await pool.query(
      `UPDATE usuarios
       SET nome = COALESCE($1, nome),
           telefone = COALESCE($2, telefone),
           role = COALESCE($3, role)
       WHERE id = $4 AND ativo = true
       RETURNING id, nome, email, telefone, role, created_at`,
      [nome, telefone, role, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ mensagem: 'Usuário não encontrado' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao atualizar usuário');
  }
}


// Função Desativar Usuário (Soft Delete) (ADMIN) [PATCH]
export async function desativarUsuario(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `UPDATE usuarios
       SET ativo = false
       WHERE id = $1
       RETURNING id, nome, email`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ mensagem: 'Usuário não encontrado' });
    }
    res.json({ mensagem: 'Usuário desativado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao desativar usuário');
  }
}

// Função Reativar Usuário (ADMIN) [PATCH]
export async function reativarUsuario(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `UPDATE usuarios
       SET ativo = true
       WHERE id = $1
       RETURNING id, nome, email`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ mensagem: 'Usuário não encontrado' });
    }
    res.json({ mensagem: 'Usuário reativado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao reativar usuário');
  }
}

// Função Login [POST]

export async function login(req, res) {
  try {
    const { email, senha } = req.body;

    // Verifica se usuário existe e está ativo
    const result = await pool.query(
      `SELECT id, nome, email, senha, role FROM usuarios
       WHERE email = $1 AND ativo = true`,
      [email]
    );
    if (result.rows.length === 0) {
      return res.status(401).json({ mensagem: 'Email ou senha incorretos' });
    }
    const usuario = result.rows[0];

    // Verifica a senha
    const senhaValida = await compareSenha(senha, usuario.senha);
    if (!senhaValida) {
      return res.status(401).json({ mensagem: 'Email ou senha incorretos' });
    }

    // Gera o JWT
    const token = jwt.sign(
      {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        role: usuario.role
      },
      process.env.JWT_SECRET, // você vai colocar no .env
      { expiresIn: '8h' }     // expira em 8 horas
    );

    // Retorna token
    res.json({ token, usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, role: usuario.role } });

  } catch (err) {
    console.error(err);
    res.status(500).send('Erro no login');
  }
}