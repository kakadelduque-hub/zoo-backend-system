const TIPOS_LOCAL = require('../utils/tiposLocal');

module.exports = (req, res, next) => {
  res.locals.usuario = req.session.usuario || null;
  res.locals.flash = req.session.flash || null;
  res.locals.TIPOS_LOCAL = TIPOS_LOCAL;

  delete req.session.flash;
  next();
};
