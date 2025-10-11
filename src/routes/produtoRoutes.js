const express = require("express");
const router = express.Router(); 
const {produtoController} = require("../controllers/produtoController");

// GET /produtos -> Listar todos os produtos
router.get('/produtos', produtoController.listarProdutos);

<<<<<<< HEAD
// POST  /produtos -> Cria um novo produto
router.post('/produtos', produtoController.criarProduto);

=======
>>>>>>> 7af518100fa3853b69cdb066c76051eec02405d7
module.exports = {produtoRoutes: router};
