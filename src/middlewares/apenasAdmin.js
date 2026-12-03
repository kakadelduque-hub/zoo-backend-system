module.exports = (req, res, next) => {
  if (req.session.usuario?.perfil === 'admin') return next();
  res.status(403).render('erro', {
    titulo: 'Acesso negado',
    mensagem: 'Esta área é só para administradores.',
  });
};