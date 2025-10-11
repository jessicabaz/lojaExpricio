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
<<<<<<< HEAD
    },

    /*
    ------------------------
    CRIA UM NOVO PRODUTO
    POST / produtos
    BODY
    {
        "nomePorduto": "nome",
        "precoProduto": 0.00
    }
    ------------------------
    */
    criarProduto: async (req, res)=>{
        try {
            const {nomeProduto, precoProduto} = req.body;

            if (nomeProduto == undefined || precoProduto == undefined || isNaN(precoProduto)) {
                return res.status(400).json({erro: 'Campos Obrigatorios não preenchidos!'});
            }

            await produtoModel.inserirProduto(nomeProduto, precoProduto);

            res.status(201).json({message: 'Produto cadastrado com sucesso!'});

        } catch (error) {
            console.error('Erro ao cadastrar produto:', error);
            res.status(500).json({error: 'Erro ao cadastrar produto.'});
        }
=======
>>>>>>> 7af518100fa3853b69cdb066c76051eec02405d7
    }
};

module.exports = {produtoController};