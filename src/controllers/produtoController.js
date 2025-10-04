const {produtoModel} = require("../models/produtoModel");

const produtoController = {
    /*
    ------------------------
    LISTAR TODOS OS PRODUTOS
    GET /produtos
    ------------------------
    */

    listarProdutos: async (req, res) => {
        try {
            
            const produtos = await produtoModel.buscarTodos(); // Chamar o modelo para buscar todos os produtos
            
            res.status(200).json(produtos); // Retornar a lista de produtos como resposta JSON 
        
        } catch (error) {
            console.error('Erro ao listar produtos:', error);
            res.status(500).json({error: 'Erro ao buscar produtos'}); // Retornar erro 500 em caso de falha
        } 
    }
};

module.exports = {produtoController};