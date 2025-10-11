const express = require("express");
const router = express.Router(); 
const {clienteController} = require("../controllers/clienteController");

// GET /clientes -> Listar todos os clientes
router.get('/clientes', clienteController.listarClientes);

// POST  /clientes -> Cria um novo produto
router.post('/clientes', clienteController.criarCliente);

module.exports = {clienteRoutes: router};