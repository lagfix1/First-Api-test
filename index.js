// Importa modulo express, que é um framework para criar servidores web em Node.js
const express = require('express')
// Cria uma instância do aplicativo express para configurar nossa API
const app = express()
// Define a porta do servidor local para 3000
const port = 3000
// Define um endpoint em '/' que responde com 'Hello World!' quando acessado via GET
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/ping', (req, res) => {
  res.send('Pong!')
})
// Inicia o servidor na porta 3000
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})