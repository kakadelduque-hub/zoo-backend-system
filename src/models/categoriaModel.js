const db = require('../config/db');

exports.listar = async () => {
    const [linhas] = await db.execute('SELECT id, nome FROM categorias ORDER BY nome');
return linhas;

};