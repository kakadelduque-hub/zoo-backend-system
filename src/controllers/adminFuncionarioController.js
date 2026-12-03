
const Local = require('../models/localModel');
const validar = require('../utils/validar');

// Converte o ID recebido pela URL em número
const idDe = (req) => Number(req.params.id);

// Exibe uma página de erro quando o local não existe
const naoEncontrado = (res) => {
    return res.status(404).render('erro', {
        titulo: 'Local não encontrado',
        mensagem: 'O local solicitado não foi encontrado.'
    });
};

// Função para exibir o formulário de cadastro ou edição
function mostrarForm(res, { local, erros, acao, titulo, status = 200 }) {
    return res.status(status).render('admin/local-form', {
        local,
        erros,
        acao,
        titulo
    });
}

// LISTAR LOCAIS
exports.listar = async (req, res) => {
    const locais = await Local.listar();

    res.render('admin/locais', {
        titulo: 'Locais do zoológico',
        locais
    });
};

// FORMULÁRIO DE NOVO LOCAL
exports.formNovo = (req, res) => {
    mostrarForm(res, {
        local: {},
        erros: [],
        acao: '/admin/locais/novo',
        titulo: 'Cadastrar local'
    });
};

// CADASTRAR LOCAL
exports.criar = async (req, res) => {
    const { d, erros } = validar.local(req.body);

    if (erros.length > 0) {
        return mostrarForm(res, {
            local: d,
            erros,
            acao: '/admin/locais/novo',
            titulo: 'Cadastrar local',
            status: 400
        });
    }

    await Local.criar(d);

    req.session.flash = {
        tipo: 'ok',
        texto: 'Local cadastrado com sucesso!'
    };

    res.redirect('/admin/locais');
};

// FORMULÁRIO DE EDIÇÃO
exports.formEditar = async (req, res) => {
    const id = idDe(req);

    const local = Number.isInteger(id) && id > 0
        ? await Local.buscarPorId(id)
        : null;

    if (!local) {
        return naoEncontrado(res);
    }

    mostrarForm(res, {
        local,
        erros: [],
        acao: `/admin/locais/${id}/editar`,
        titulo: 'Editar local'
    });
};

// ATUALIZAR LOCAL
exports.atualizar = async (req, res) => {
    const id = idDe(req);

    if (!Number.isInteger(id) || id <= 0) {
        return naoEncontrado(res);
    }

    const localExistente = await Local.buscarPorId(id);

    if (!localExistente) {
        return naoEncontrado(res);
    }

    const { d, erros } = validar.local(req.body);

    if (erros.length > 0) {
        return mostrarForm(res, {
            local: { ...d, id },
            erros,
            acao: `/admin/locais/${id}/editar`,
            titulo: 'Editar local',
            status: 400
        });
    }

    await Local.atualizar(id, d);

    req.session.flash = {
        tipo: 'ok',
        texto: 'Local atualizado com sucesso!'
    };

    res.redirect('/admin/locais');
};

// EXCLUIR LOCAL
exports.excluir = async (req, res) => {
    const id = idDe(req);

    if (!Number.isInteger(id) || id <= 0) {
        return naoEncontrado(res);
    }

    const local = await Local.buscarPorId(id);

    if (!local) {
        return naoEncontrado(res);
    }

    await Local.excluir(id);

    req.session.flash = {
        tipo: 'ok',
        texto: 'Local excluído com sucesso!'
    };

    res.redirect('/admin/locais');
};
