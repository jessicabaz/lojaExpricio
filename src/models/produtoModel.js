// Importar a conexão com o banco de dados e o tipo de dados SQL
const {sql, getConnection} = require("../config/db");

const produtoModel = {
    buscarTodos: async () => {
        try {
            const pool = await getConnection(); // Obter a conjunto de conexão com o banco de dados

            let querySQL = "SELECT * FROM Produtos"; // (Let variavel) Definir a consulta SQL

            const result = await pool.request().query(querySQL); // Executar a consulta SQL

            return result.recordset; // Retornar os resultados da consulta (retorna a lista de produtos)

        } catch (error) {
            console.error("Erro ao buscar produtos:", error);
            throw error; // Propagar o erro para o chamador
        }
<<<<<<< HEAD
    },

    inserirProduto: async (nomeProduto, precoProduto)=>{
        try {
            const pool = await getConnection();

            let querySQL = 'INSERT INTO Produtos (nomeProduto, precoProduto) VALUES (@nomeProduto, @precoProduto)';

            await pool.request()
                .input('nomeProduto', sql.VarChar(100), nomeProduto)
                .input('precoProduto', sql.Decimal(10,2), precoProduto) //Tem que estar IDENTICO ao banco de dados se não da erro
                .query(querySQL);

        } catch (error) {
            console.error('Erro ao inserir produto:', error);
            throw error;
        }
=======
>>>>>>> 7af518100fa3853b69cdb066c76051eec02405d7
    }
};

/////// para testar o modelo de produto ///////
// (async()=>{
//     const produtos = await produtoModel.buscarTodos();

//     console.log(produtos);
// })();

<<<<<<< HEAD
module.exports = { produtoModel };
=======
module.exports = {produtoModel};
>>>>>>> 7af518100fa3853b69cdb066c76051eec02405d7
