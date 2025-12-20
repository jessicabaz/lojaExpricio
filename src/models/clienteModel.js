// Importar a conexão com o banco de dados e o tipo de dados SQL
const {sql, getConnection} = require("../config/db");

const clienteModel = {
    buscarTodosClientes: async () => {
        try {
            const pool = await getConnection(); // Obter a conjunto de conexão com o banco de dados

            let querySQL = "SELECT * FROM clientes"; // (Let variavel) Definir a consulta SQL

            const result = await pool.request().query(querySQL); // Executar a consulta SQL

            return result.recordset; // Retornar os resultados da consulta (retorna a lista de produtos)
            
        } catch (error) {
            console.error("Erro ao buscar cliente:", error);
            throw error; // Propagar o erro para o chamador
        }
    },

    inserirCliente: async (nomeCliente, cpfCliente)=>{
        try {
            const pool = await getConnection();

            // Verifica se o CPF já existe
            const cpfExiste = await pool.request()
                .input('cpfCliente', sql.VarChar, cpfCliente)
                .query('SELECT * FROM clientes WHERE cpfCliente = @cpfCliente');

            if (cpfExiste.recordset.length > 0) {
                return res.status(409).json({erro: 'CPF já cadastrado!'});
            }

            let querySQL = 'INSERT INTO clientes (nomeCliente, cpfCliente) VALUES (@nomeCliente, @cpfCliente)';

            await pool.request()
                .input('nomeCliente', sql.VarChar(100), nomeCliente)
                .input('cpfCliente', sql.VarChar(14), cpfCliente)
                .query(querySQL);

            return res.status(201).json({mensagam: 'Cliente criado com sucesso!'});

        } catch (error) {
            console.error('Erro ao criar cliente ou CPF:', error);
            throw error;
        }
    }
}

module.exports = { clienteModel };