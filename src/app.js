require('dotenv').config({
    path: require('path').resolve(__dirname, '../../.env')
});
const path = require('path');
const express = require('express');
const session = require('express-session');

const app = express();
const producao = process.env.NODE_ENV === 'production';

// Configurações do Express
if (producao) {
    app.set('trust proxy', 1);
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// Leitura de formulários e arquivos públicos
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public')));

// Configuração de sessão
app.use(session({
    secret: process.env.SESSION_SECRET || 'chave-temporaria-desenvolvimento',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: producao,
        maxAge: 1000 * 60 * 60 * 2
    }
}));

// Cabeçalhos de segurança
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'same-origin');
    next();
});

// Middlewares
app.use(require('./middlewares/locals'));
app.use(require('./middlewares/csrf'));

// Rotas
app.use('/', require('./routes/publico'));
app.use('/', require('./routes/auth'));
app.use('/admin', require('./routes/admin'));

// Página não encontrada (404)
app.use((req, res) => {
    res.status(404).render('erro', {
        titulo: 'Página não encontrada',
        mensagem: 'A página que você está procurando não existe.'
    });
});

// Tratamento de erros (500)
app.use((err, req, res, next) => {
    console.error('Erro no servidor:', err);

    res.status(500).render('erro', {
        titulo: 'Erro interno',
        mensagem: 'Ocorreu um erro inesperado no servidor.'
    });
});

// Inicialização do servidor
const porta = process.env.PORT || 3000;

app.listen(porta, () => {
    console.log(`Servidor em http://localhost:${porta}`);
});
