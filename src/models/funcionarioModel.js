const pool = require('../config/db');

// DATE_FORMAT devolve texto AAAA-MM-DD, que é o formato do <input type="date">.
const CAMPOS = "id, nome, cargo, email, telefone, DATE_FORMAT(data_admissao, '%Y-%m-%d') AS data_admissao";

exports.listar = async () => {
  const [linhas] = await pool.query(`SELECT ${CAMPOS} FROM funcionarios ORDER BY nome`);
  return linhas;
};

exports.buscarPorId = async (id) => {
  const [linhas] = await pool.query(`SELECT ${CAMPOS} FROM funcionarios WHERE id = ?`, [id]);
  return linhas[0] || null;
};

exports.criar = async (d) => {
  const [r] = await pool.query(
    'INSERT INTO funcionarios (nome, cargo, email, telefone, data_admissao) VALUES (?, ?, ?, ?, ?)',
    [d.nome, d.cargo, d.email, d.telefone, d.data_admissao]
  );
  return r.insertId;
};

exports.atualizar = async (id, d) => {
  await pool.query(
    'UPDATE funcionarios SET nome=?, cargo=?, email=?, telefone=?, data_admissao=? WHERE id=?',
    [d.nome, d.cargo, d.email, d.telefone, d.data_admissao, id]
  );
};

exports.excluir = async (id) => {
  await pool.query('DELETE FROM funcionarios WHERE id = ?', [id]);
};
