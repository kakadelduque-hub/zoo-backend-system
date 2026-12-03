
const Animal = require('../models/animalModel');
const Categoria = require('../models/categoriaModel');

const naoEncontrado = (res) => {
    return res.status(404).render('erro', {
        titulo: 'Animal não encontrado',
        mensagem: 'O animal solicitado não foi encontrado.'
    });
};

// Página inicial
exports.home = async (req, res) => {
    try {
        const destaques = (await Animal.listar()).slice(0, 3);

        res.render('index', {
            titulo: 'Início',
            destaques
        });
    } catch (erro) {
        console.error('Erro ao carregar página inicial:', erro);

        res.status(500).render('erro', {
            titulo: 'Erro interno',
            mensagem: 'Não foi possível carregar os animais em destaque.'
        });
    }
};

// Catálogo de animais
exports.catalogo = async (req, res) => {
    try {
        const busca = String(req.query.busca || '').trim().slice(0, 100);
        const categoriaId = Number.parseInt(req.query.categoria, 10) || null;

        const [animais, categorias] = await Promise.all([
            Animal.listar(busca, categoriaId),
            Categoria.listar()
        ]);

        res.render('animais/catalogo', {
            titulo: 'Catálogo de animais',
            animais,
            categorias,
            busca,
            categoriaId
        });
    } catch (erro) {
        console.error('Erro ao carregar catálogo:', erro);

        res.status(500).render('erro', {
            titulo: 'Erro interno',
            mensagem: 'Não foi possível carregar o catálogo de animais.'
        });
    }
};

// Detalhes do animal
exports.detalhe = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return naoEncontrado(res);
        }

        const animal = await Animal.buscarPorId(id);

        if (!animal) {
            return naoEncontrado(res);
        }

        res.render('animais/detalhe', {
            titulo: animal.nome,
            animal
        });
    } catch (erro) {
        console.error('Erro ao buscar animal:', erro);

        res.status(500).render('erro', {
            titulo: 'Erro interno',
            mensagem: 'Não foi possível carregar os detalhes do animal.'
        });
    }
};
