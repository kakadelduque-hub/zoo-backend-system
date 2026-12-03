const pool = require('../config/db');

exports.listar = async (busca, tipo) => {
  let sql = 'SELECT * FROM locais';
  const where = [];
  const params = [];
  if (busca) {
    where.push('(nome LIKE ? OR localizacao LIKE ?)');
    params.push('%' + busca + '%', '%' + busca + '%');
  }
  if (tipo) {
    where.push('tipo = ?');
    params.push(tipo);
  }
  if (where.length) sql += ' WHERE ' + where.join(' AND ');
  sql += ' ORDER BY nome';
  const [linhas] = await pool.query(sql, params);
  return linhas;
};

exports.buscarPorId = async (id) => {
  const [linhas] = await pool.query('SELECT * FROM locais WHERE id = ?', [id]);
  return linhas[0] || null;
};

exports.criar = async (d) => {
  const [r] = await pool.query(
    `INSERT INTO locais (nome, tipo, descricao, localizacao, horario, imagem, mapa_x, mapa_y)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [d.nome, d.tipo, d.descricao, d.localizacao, d.horario, d.imagem, d.mapa_x, d.mapa_y]
  );
  return r.insertId;
};

exports.atualizar = async (id, d) => {
  await pool.query(
    `UPDATE locais SET nome=?, tipo=?, descricao=?, localizacao=?, horario=?, imagem=?, mapa_x=?, mapa_y=?
     WHERE id=?`,
    [d.nome, d.tipo, d.descricao, d.localizacao, d.horario, d.imagem, d.mapa_x, d.mapa_y, id]
  );
};

exports.excluir = async (id) => {
  await pool.query('DELETE FROM locais WHERE id = ?', [id]);
};
