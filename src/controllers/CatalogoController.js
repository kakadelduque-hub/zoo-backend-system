const Animal = require('../models/animalModel');
const Categoria = require('../models/categoriaModel');
const Local = require('../models/localModel');
const TIPOS_LOCAL = require('../utils/tiposLocal');

// Catálogo geral: animais + estruturas/serviços do zoo.
// ?tipo=animais | lanchonete | bebedouro | ...   &busca=texto   &categoria=id (só animais)
exports.catalogo = async (req, res) => {
  const busca = String(req.query.busca || '').trim().slice(0, 100);
  const pedido = String(req.query.tipo || '');
  const tipo = pedido === 'animais' || Object.hasOwn(TIPOS_LOCAL, pedido) ? pedido : '';
  const categoriaId = tipo === 'animais' ? Number.parseInt(req.query.categoria, 10) || null : null;

  const mostraAnimais = !tipo || tipo === 'animais';
  const mostraLocais = !tipo || tipo !== 'animais';

  const [animais, locais, categorias] = await Promise.all([
    mostraAnimais ? Animal.listar(busca, categoriaId) : [],
    mostraLocais ? Local.listar(busca, tipo || null) : [],
    tipo === 'animais' ? Categoria.listar() : []
  ]);

  res.render('catalogo/index', { titulo: 'Catálogo', animais, locais, categorias, busca, tipo, categoriaId });
};

exports.localDetalhe = async (req, res) => {
  const id = Number(req.params.id);
  const local = Number.isInteger(id) && id > 0 ? await Local.buscarPorId(id) : null;
  if (!local) {
    return res.status(404).render('erro', { titulo: 'Local não encontrado', mensagem: 'Não encontramos esse local.' });
  }
  res.render('locais/detalhe', { titulo: local.nome, local });
};

exports.mapa = async (req, res) => {
  res.render('mapa', { titulo: 'Mapa do zoo', locais: await Local.listar() });
};
