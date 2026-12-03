const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ARQUIVO_IMAGEM = /^[\w-]+\.(jpg|jpeg|png|webp)$/i;

exports.validarCadastro = ({ nome, email, senha, confirmar }) => {
  const erros = [];
  if (!nome || nome.length < 2 || nome.length > 100) erros.push('Informe um nome de 2 a 100 caracteres.');
  if (!email || email.length > 150 || !EMAIL.test(email)) erros.push('Informe um e-mail válido.');
  if (!senha || senha.length < 8 || senha.length > 72) erros.push('A senha deve ter de 8 a 72 caracteres.');
  if (senha !== confirmar) erros.push('As senhas não conferem.');
  return erros;
};

exports.validarAnimal = (d, idsCategorias) => {
  const erros = [];
  if (!d.nome || d.nome.length > 100) erros.push('Nome obrigatório (até 100 caracteres).');
  if (!d.especie || d.especie.length > 150) erros.push('Espécie obrigatória (até 150 caracteres).');
  if (!d.habitat || d.habitat.length > 150) erros.push('Habitat obrigatório (até 150 caracteres).');
  if (!d.dieta || d.dieta.length > 100) erros.push('Dieta obrigatória (até 100 caracteres).');
  if (!d.descricao || d.descricao.length > 2000) erros.push('Descrição obrigatória (até 2000 caracteres).');
  if (!idsCategorias.includes(Number(d.categoria_id))) erros.push('Escolha uma categoria válida.');
  if (d.imagem && !ARQUIVO_IMAGEM.test(d.imagem)) erros.push('Imagem deve ser um nome de arquivo como leao.jpg.');
  return erros;
};