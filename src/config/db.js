const sql = require('mssql');

const CONFIG = {
    user: 'sa',
    password: '123456789',
    server: 'localhost',
    database: 'LojaDB',
    options:{
        encrypt: true,
        trustServerCertificate: true // Ignora o erro de certificado autoassinado
    }
}

async function getConnection(){
    try{
        const pool = await sql.connect(CONFIG); // usa a constante CONFIG, pool cria um conjunto de conexões
        return pool;
    }catch(error){
        console.error('Error na conexão SQL Server', error);
    }
}



// (async()=>{
//     try {
//     const pool = await getConnection();
//     console.log("Conexão estabelecida com sucesso!");
//     } catch(error){
//         console.error("Erro ao estabeler conexão:", error);

// }})()

module.exports = {sql, getConnection};