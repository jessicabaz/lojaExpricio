const {clienteModel} = require("../models/clienteModel");

const clienteController = {
    /*
    ------------------------
    LISTAR TODOS OS CLIENTES
    GET /clientes
    ------------------------
    */

    listarClientes: async (req, res) => {
        try {
            
            const clientes = await clienteModel.buscarTodosClientes(); // Chamar o modelo para buscar todos os clientes
            
            res.status(200).json(clientes); // Retornar a lista de clientes como resposta JSON 
        
        } catch (error) {
            console.error('Erro ao listar clientes:', error);
            res.status(500).json({error: 'Erro ao buscar clientes'}); // Retornar erro 500 em caso de falha
        } 
    },

    /*
    ------------------------
    CRIA UM NOVO CLIENTE
    POST / produtos
    BODY
    {
        "nomePorduto": "nome",
        "precoProduto": 0.00
    }
    ------------------------
    */
    criarCliente: async (req, res)=>{
        try {
            const {nomeCliente, cpfCliente} = req.body;

            if (nomeCliente == undefined || cpfCliente == undefined || isNaN(cpfCliente)) {
                return res.status(400).json({erro: 'Campos Obrigatorios não preenchidos!'});
            }

            await clienteModel.inserirCliente(nomeCliente, cpfCliente);

            res.status(201).json({message: 'Cliente cadastrado com sucesso!'});

        } catch (error) {
            console.error('Erro ao cadastrar cliente:', error);
            res.status(500).json({error: 'Erro ao cadastrar cliente.'});
        }
    }
};

module.exports = {clienteController};