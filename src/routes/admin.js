
const router = require('express').Router();
const c = require('../controllers/adminController');
const l = require('../controllers/adminFuncionarioController');
const { apenasAdmin } = require('../middlewares/auth');

router.use(apenasAdmin);

// Animais
router.get('/', c.painel);
router.get('/animais/novo', c.formNovo);
router.post('/animais/novo', c.criar);
router.get('/animais/:id/editar', c.formEditar);
router.post('/animais/:id/editar', c.atualizar);
router.post('/animais/:id/excluir', c.excluir);

// Locais do zoológico
router.get('/locais', l.listar);
router.get('/locais/novo', l.formNovo);
router.post('/locais/novo', l.criar);
router.get('/locais/:id/editar', l.formEditar);
router.post('/locais/:id/editar', l.atualizar);
router.post('/locais/:id/excluir', l.excluir);

module.exports = router;
