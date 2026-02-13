import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import pool from './config/database.js';
import usuarioRoutes from './routes/usuarioRoutes.js';
import categoriaRoutes from './routes/categoriaRoutes.js';
import produtoRoutes from './routes/produtoRoutes.js';
import movimentacaoRoutes from './routes/movimentacaoRoutes.js';

const app = express();

// Middlewares globais
app.use(cors());
app.use(express.json());

// Rota de teste da API + banco
app.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.send(`Banco conectado! Hora do banco: ${result.rows[0].now}`);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao conectar no banco');
  }
});

// Rotas da aplicação
app.use('/api', usuarioRoutes);
app.use('/api', categoriaRoutes);
app.use('/api', produtoRoutes);
app.use('/api', movimentacaoRoutes);

export default app;
