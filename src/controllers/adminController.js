
const Animal = require('../models/animalModel');
const Categoria = require('../models/categoriaModel');
const validar = require('../utils/validar');

const idDe = (req) => Number(req.params.id);

const naoEncontrado = (res) => {
    return res.status(404).render('erro', {
        titulo: 'Animal não encontrado',
        mensagem: 'O animal solicitado não foi encontrado.'
    });
};

// Exibe o painel administrativo
exports.painel = async (req, res) => {
    const animais = await Animal.listar();

    res.render('admin/painel', {
        titulo: 'Painel administrativo',
        animais
    });
};

// Exibe o formulário de cadastro
exports.formNovo = async (req, res) => {
    const categorias = await Categoria.listar();

    res.render('admin/form', {
        titulo: 'Cadastrar animal',
        animal: {},
        categorias,
        erros: [],
        acao: '/admin/animais/novo'
    });
};

// Cadastra um novo animal
exports.criar = async (req, res) => {
    const { d, erros } = validar.animal(req.body);
    const categorias = await Categoria.listar();

    if (erros.length) {
        return res.status(400).render('admin/form', {
            titulo: 'Cadastrar animal',
            animal: d,
            categorias,
            erros,
            acao: '/admin/animais/novo'
        });
    }

    await Animal.criar(d);

    req.session.flash = {
        tipo: 'ok',
        texto: 'Animal cadastrado com sucesso!'
    };

    res.redirect('/admin');
};

// Exibe o formulário de edição
exports.formEditar = async (req, res) => {
    const id = idDe(req);

    const animal = Number.isInteger(id) && id > 0
        ? await Animal.buscarPorId(id)
        : null;

    if (!animal) {
        return naoEncontrado(res);
    }

    const categorias = await Categoria.listar();

    res.render('admin/form', {
        titulo: 'Editar animal',
        animal,
        categorias,
        erros: [],
        acao: `/admin/animais/${id}/editar`
    });
};

// Atualiza um animal
exports.atualizar = async (req, res) => {
    const id = idDe(req);

    if (!Number.isInteger(id) || id <= 0) {
        return naoEncontrado(res);
    }

    const animalExistente = await Animal.buscarPorId(id);

    if (!animalExistente) {
        return naoEncontrado(res);
    }

    const { d, erros } = validar.animal(req.body);
    const categorias = await Categoria.listar();

    if (erros.length) {
        return res.status(400).render('admin/form', {
            titulo: 'Editar animal',
            animal: { ...d, id },
            categorias,
            erros,
            acao: `/admin/animais/${id}/editar`
        });
    }

    await Animal.atualizar(id, d);

    req.session.flash = {
        tipo: 'ok',
        texto: 'Animal atualizado com sucesso!'
    };

    res.redirect('/admin');
};

// Exclui um animal
exports.excluir = async (req, res) => {
    const id = idDe(req);

    if (!Number.isInteger(id) || id <= 0) {
        return naoEncontrado(res);
    }

    const animal = await Animal.buscarPorId(id);

    if (!animal) {
        return naoEncontrado(res);
    }

    await Animal.excluir(id);

    req.session.flash = {
        tipo: 'ok',
        texto: 'Animal excluído com sucesso!'
    };

    res.redirect('/admin');
};
