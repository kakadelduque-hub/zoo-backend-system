exports.animal = (b) => {
  const d = {
    nome: (b.nome || '').trim(),
    especie: (b.especie || '').trim(),
    categoria_id: Number(b.categoria_id),
    habitat: (b.habitat || '').trim(),
    dieta: (b.dieta || '').trim(),
    descricao: (b.descricao || '').trim(),
    imagem: (b.imagem || '').trim() || null
  };
  const erros = [];
  if (d.nome.length < 2 || d.nome.length > 100) erros.push('Nome deve ter de 2 a 100 caracteres.');
  if (d.especie.length < 2 || d.especie.length > 150) erros.push('Espécie deve ter de 2 a 150 caracteres.');
  if (!Number.isInteger(d.categoria_id) || d.categoria_id < 1) erros.push('Escolha uma categoria.');
  if (!d.habitat) erros.push('Informe o habitat.');
  if (!d.dieta) erros.push('Informe a dieta.');
  if (d.descricao.length < 10) erros.push('A descrição precisa de pelo menos 10 caracteres.');
  if (d.imagem && !/^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/.test(d.imagem)) {
    erros.push('Imagem deve ser um nome de arquivo como leao.jpg.');
  }
  return { d, erros };
};

exports.cadastro = (b) => {
  const d = {
    nome: (b.nome || '').trim(),
    email: (b.email || '').trim().toLowerCase(),
    senha: b.senha || ''
  };
  const erros = [];
  if (d.nome.length < 2) erros.push('Informe seu nome.');
  if (!/^[^@ ]+@[^@ ]+\.[^@ ]+$/.test(d.email)) erros.push('E-mail inválido.');
  if (d.senha.length < 8) erros.push('A senha precisa ter pelo menos 8 caracteres.');
  return { d, erros };
};
// ---------- Funcionários ----------
const EMAIL = /^[^@ ]+@[^@ ]+\.[^@ ]+$/;
const IMAGEM = /^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/;

// Confere se a string é uma data real (AAAA-MM-DD) que não está no futuro.
function dataValida(texto) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto);
  if (!m) return false;
  const [ano, mes, dia] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(ano, mes - 1, dia));
  const real = dt.getUTCFullYear() === ano && dt.getUTCMonth() === mes - 1 && dt.getUTCDate() === dia;
  return real && ano >= 1990 && dt.getTime() <= Date.now();
}

exports.funcionario = (b) => {
  const d = {
    nome: (b.nome || '').trim(),
    cargo: (b.cargo || '').trim(),
    email: (b.email || '').trim().toLowerCase() || null,
    telefone: (b.telefone || '').trim() || null,
    data_admissao: (b.data_admissao || '').trim()
  };
  const erros = [];
  if (d.nome.length < 2 || d.nome.length > 100) erros.push('Nome deve ter de 2 a 100 caracteres.');
  if (d.cargo.length < 2 || d.cargo.length > 80) erros.push('Cargo deve ter de 2 a 80 caracteres.');
  if (d.email && (d.email.length > 150 || !EMAIL.test(d.email))) erros.push('E-mail inválido.');
  if (d.telefone && !/^[0-9()+\-\s]{8,20}$/.test(d.telefone)) {
    erros.push('Telefone inválido (use só números, espaços, parênteses, + e hífen).');
  }
  if (!dataValida(d.data_admissao)) erros.push('Informe uma data de admissão válida (que não seja futura).');
  return { d, erros };
};

// ---------- Locais (lanchonete, bebedouro, etc.) ----------
const TIPOS_LOCAL = require('./tiposLocal');

function numeroOuNulo(v) {
  const s = String(v ?? '').trim().replace(',', '.');
  return s === '' ? null : Number(s);
}

exports.local = (b) => {
  const d = {
    nome: (b.nome || '').trim(),
    tipo: (b.tipo || '').trim(),
    descricao: (b.descricao || '').trim(),
    localizacao: (b.localizacao || '').trim(),
    horario: (b.horario || '').trim() || null,
    imagem: (b.imagem || '').trim() || null,
    mapa_x: numeroOuNulo(b.mapa_x),
    mapa_y: numeroOuNulo(b.mapa_y)
  };
  const erros = [];
  if (d.nome.length < 2 || d.nome.length > 100) erros.push('Nome deve ter de 2 a 100 caracteres.');
  if (!Object.hasOwn(TIPOS_LOCAL, d.tipo)) erros.push('Escolha um tipo válido.');
  if (d.descricao.length < 10 || d.descricao.length > 2000) erros.push('A descrição precisa ter de 10 a 2000 caracteres.');
  if (d.localizacao.length < 3 || d.localizacao.length > 150) erros.push('Informe onde fica (de 3 a 150 caracteres).');
  if (d.horario && d.horario.length > 60) erros.push('O horário pode ter até 60 caracteres.');
  if (d.imagem && !IMAGEM.test(d.imagem)) erros.push('Imagem deve ser um nome de arquivo como lanchonete.jpg.');

  const temX = d.mapa_x !== null;
  const temY = d.mapa_y !== null;
  if (temX !== temY) {
    erros.push('Informe X e Y da posição no mapa (ou deixe os dois em branco).');
  } else if (temX) {
    const ok = [d.mapa_x, d.mapa_y].every((n) => Number.isFinite(n) && n >= 0 && n <= 100);
    if (!ok) erros.push('A posição no mapa deve ficar entre 0 e 100.');
    else { d.mapa_x = Math.round(d.mapa_x * 100) / 100; d.mapa_y = Math.round(d.mapa_y * 100) / 100; }
  }
  return { d, erros };
};
