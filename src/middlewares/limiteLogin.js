const tentativas = new Map();
const MAX = 5;
const JANELA_MS = 15 * 60 * 1000;

function registro(ip) {
  const agora = Date.now();
  const r = tentativas.get(ip);
  if (!r || r.expira < agora) {
    const novo = { falhas: 0, expira: agora + JANELA_MS };
    tentativas.set(ip, novo);
    return novo;
  }
  return r;
}

exports.limitar = (req, res, next) => {
  if (registro(req.ip).falhas >= MAX) {
    return res.status(429).render('erro', {
      titulo: 'Muitas tentativas',
      mensagem: 'Aguarde 15 minutos e tente de novo.',
    });
  }
  next();
};

exports.registrarFalha = (req) => { registro(req.ip).falhas += 1; };

exports.limpar = (req) => { tentativas.delete(req.ip); };

setInterval(() => {
  const agora = Date.now();
  for (const [ip, r] of tentativas) if (r.expira < agora)
    tentativas.delete(ip);
}, 10 * 60 * 1000).unref();