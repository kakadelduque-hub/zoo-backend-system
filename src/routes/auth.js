
const router = require('express').Router();
const c = require('../controllers/authController');
const { limitar } = require('../middlewares/limiteLogin');

router.get('/cadastro', c.formCadastro);
router.post('/cadastro', c.cadastrar);
router.get('/login', c.formLogin);
router.post('/login', limitar, c.login);
router.post('/logout', c.logout);

module.exports = router;
