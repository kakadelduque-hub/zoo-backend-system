
const bcrypt = require('bcrypt');
const Usuario = require('../models/usuarioModel');
const validar = require('../utils/validar');
const { registrarFalha, limpar } = require('../middlewares/limiteLogin');

// Exibe a página de cadastro
exports.formCadastro = (req, res) => {
  res.render('auth/cadastro', {
    erros: [],
    dados: {}
  });
};

// Realiza o cadastro de um usuário
exports.cadastrar = async (req, res) => {
  const { d, erros } = validar.cadastro(req.body);

  if (!erros.length && await Usuario.buscarPorEmail(d.email)) {
    erros.push('E-mail já cadastrado.');
  }

  if (erros.length) {
    return res.status(400).render('auth/cadastro', {
      erros,
      dados: d
    });
  }

  const hash = await bcrypt.hash(d.senha, 12);

  await Usuario.criar(d.nome, d.email, hash);

  req.session.flash = {
    tipo: 'ok',
    texto: 'Conta criada! Faça login.'
  };

  res.redirect('/login');
};

// Exibe a página de login
exports.formLogin = (req, res) => {
  res.render('auth/login', {
    erros: [],
    email: ''
  });
};

// Realiza o login do usuário
exports.login = async (req, res, next) => {
  const email = (req.body.email || '').trim().toLowerCase();
  const senha = req.body.senha || '';

  const u = await Usuario.buscarPorEmail(email);
  const ok = u && await bcrypt.compare(senha, u.senha_hash);

  if (!ok) {
    registrarFalha(req);

    return res.status(401).render('auth/login', {
      erros: ['E-mail ou senha incorretos.'],
      email
    });
  }

  // Limpa as tentativas após o login correto
  limpar(req);

  // Gera uma nova sessão para evitar fixação de sessão
  req.session.regenerate((err) => {
    if (err) return next(err);

    req.session.usuario = {
      id: u.id,
      nome: u.nome,
      perfil: u.perfil
    };

    res.redirect(u.perfil === 'admin' ? '/admin' : '/catalogo');
  });
};

// Encerra a sessão do usuário
exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
};
