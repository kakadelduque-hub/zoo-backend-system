require('dotenv').config();
const bcrypt = require('bcrypt');
const db = require('../src/config/db');

(async () => {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const senha = process.env.ADMIN_SENHA || '';

  if (!email || senha.length < 8) {
    console.error('Defina ADMIN_EMAIL e ADMIN_SENHA (mínimo 8 caracteres).');
    process.exit(1);
  }

  try {
    const hash = await bcrypt.hash(senha, 12);
    await db.execute(
      `INSERT INTO usuarios (nome, email, senha_hash, perfil)
       VALUES ('Administrador', ?, ?, 'admin')
       ON DUPLICATE KEY UPDATE perfil = 'admin', senha_hash = ?`,
      [email, hash, hash]
    );
    console.log(`Administrador pronto: ${email}`);
  } catch (e) {
    console.error('Erro:', e.message);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
})();