const express = require('express');
const app = express();
const {produtoRoutes} = require('./src/routes/produtoRoutes');
<<<<<<< HEAD
const {clienteRoutes} = require('./src/routes/clienteRoutes');

const PORT = 8081;

app.use(express.json()); //midway

//Rotas da aplicação
app.use('/', produtoRoutes); // Adiciona as rotas de produto
app.use('/', clienteRoutes); // Adiciona as rotas de cliente
=======

const PORT = 8081;

app.use(express.json());

//Rotas da aplicação
app.use('/', produtoRoutes);
>>>>>>> 7af518100fa3853b69cdb066c76051eec02405d7

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});