const db = require('../config/db');

exports.buscarPorEmail = async (email) => {
  const [linhas] = await db.execute(
    'SELECT id, nome, email, senha_hash, perfil FROM usuarios WHERE email = ?',
    [email]
  );
  return linhas[0] || null;
};

exports.criar = async ({ nome, email, senhaHash }) => {
  const [r] = await db.execute(
    'INSERT INTO usuarios (nome, email, senha_hash) VALUES (?, ?, ?)',
    [nome, email, senhaHash]
  );
  return r.insertId;
};