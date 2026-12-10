const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.status(200).send('<h1>Hola Mundo - Práctica Final DevOps CI/CD</h1>');
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'App funcionando' });
});

module.exports = app;
