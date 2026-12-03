const router = require('express').Router();
const c = require('../controllers/publicoController');
const cat = require('../controllers/CatalogoController');
router.get('/', c.home);
router.get('/catalogo', cat.catalogo);
router.get('/animais', c.catalogo);
router.get('/animais/:id', c.detalhe);
router.get('/locais/:id', cat.localDetalhe);
router.get('/mapa', cat.mapa);

module.exports = router;
