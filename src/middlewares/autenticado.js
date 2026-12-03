module.exports = (req, res, next) => {
  if (req.session.usuario) return next();
  req.session.flash = { tipo: 'erro', texto: 'Faça login para continuar.' };
  res.redirect('/login');
};