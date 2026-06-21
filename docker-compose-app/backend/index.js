const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || 'banco',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'produtos_db',
});

// Cria a tabela se não existir
async function iniciarBanco() {
  let tentativas = 10;
  while (tentativas > 0) {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS produtos (
          id SERIAL PRIMARY KEY,
          nome VARCHAR(100) NOT NULL,
          preco NUMERIC(10,2) NOT NULL,
          quantidade INTEGER NOT NULL
        )
      `);
      console.log('Banco de dados conectado e tabela criada!');
      break;
    } catch (err) {
      tentativas--;
      console.log(`Aguardando banco... tentativas restantes: ${tentativas}`);
      await new Promise(res => setTimeout(res, 3000));
    }
  }
}

iniciarBanco();

// Listar todos os produtos
app.get('/produtos', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM produtos ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Cadastrar produto
app.post('/produtos', async (req, res) => {
  const { nome, preco, quantidade } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO produtos (nome, preco, quantidade) VALUES ($1, $2, $3) RETURNING *',
      [nome, preco, quantidade]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Deletar produto
app.delete('/produtos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM produtos WHERE id = $1', [id]);
    res.json({ mensagem: 'Produto removido com sucesso!' });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Backend rodando na porta ${PORT}`);
});
