const express = require('express');
const app = express();
require("dotenv").config();
const {produtoRoutes} = require('./src/routes/produtoRoutes');
const {clienteRoutes} = require('./src/routes/clienteRoutes');

const PORT = 8081;

app.use(express.json()); //midway

//Rotas da aplicação
app.use('/', produtoRoutes); // Adiciona as rotas de produto
app.use('/', clienteRoutes); // Adiciona as rotas de cliente

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});