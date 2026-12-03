require('dotenv').config({
    path: require('path').resolve(__dirname, '../../.env')
});

const db = require('./config/db');

async function testarConexao() {
    try {
        const conexao = await db.getConnection();

        console.log('MySQL conectado com sucesso!');
        console.log('Banco:', process.env.DB_NAME);

        conexao.release();
    } catch (erro) {
        console.error('Erro ao conectar:', erro.message);
    } finally {
        await db.end();
    }
}

testarConexao();