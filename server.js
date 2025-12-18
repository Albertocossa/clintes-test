
/**
 * BACKEND API - NODE.JS + EXPRESS + MYSQL
 * Para rodar: 
 * 1. Instale as dependências: npm install express mysql2 cors body-parser
 * 2. Configure suas credenciais do MySQL abaixo.
 * 3. Execute: node server.js
 */

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// CONFIGURAÇÃO DO BANCO DE DADOS
const db = mysql.createConnection({
  host: 'mysql-albertocossa.alwaysdata.net',
  user: '430726',      // Altere para seu usuário
  password: 'Acossa@824018',      // Altere para sua senha
  database: 'albertocossa_nexus_crm'
});

// CRIAÇÃO DA TABELA (Rode este SQL no seu MySQL primeiro)
/*
CREATE DATABASE nexus_crm;
USE nexus_crm;
CREATE TABLE clients (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  company VARCHAR(255),
  status VARCHAR(50),
  notes TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
*/

db.connect((err) => {
  if (err) {
    console.error('Erro ao conectar ao MySQL:', err.message);
    return;
  }
  console.log('Conectado ao banco de dados MySQL.');
});

// ENDPOINTS
app.get('/api/clients', (req, res) => {
  db.query('SELECT * FROM clients ORDER BY createdAt DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post('/api/clients', (req, res) => {
  const { id, name, email, phone, company, status, notes, createdAt } = req.body;
  const sql = 'INSERT INTO clients (id, name, email, phone, company, status, notes, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
  db.query(sql, [id, name, email, phone, company, status, notes, createdAt], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Cliente criado com sucesso!' });
  });
});

app.put('/api/clients/:id', (req, res) => {
  const { name, email, phone, company, status, notes } = req.body;
  const sql = 'UPDATE clients SET name=?, email=?, phone=?, company=?, status=?, notes=? WHERE id=?';
  db.query(sql, [name, email, phone, company, status, notes, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Cliente atualizado!' });
  });
});

app.delete('/api/clients/:id', (req, res) => {
  db.query('DELETE FROM clients WHERE id=?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Cliente removido!' });
  });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
