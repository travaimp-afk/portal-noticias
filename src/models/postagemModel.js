const postagens = [];
let proximoId = 1;

export function listar() {
  return postagens;
}

export function buscarPorTexto(texto) {
  const termo = texto.toLowerCase();
  return postagens.filter(p =>
    p.titulo.toLowerCase().includes(termo) ||
    p.conteudo.toLowerCase().includes(termo)
  );
}

export function buscarPorId(id) {
  return postagens.find(p => p.id === id);
}

export function criar({ titulo, conteudo, categoria, autorId }) {
  const novaPostagem = {
    id: proximoId++,
    titulo,
    conteudo,
    categoria,
    autorId,
    dataPublicacao: new Date()
  };
  postagens.push(novaPostagem);
  return novaPostagem;
}

export function atualizar(id, campos) {
  const postagem = buscarPorId(id);
  if (!postagem) return null;
  Object.assign(postagem, campos);
  return postagem;
}

export function remover(id) {
  const index = postagens.findIndex(p => p.id === id);
  if (index === -1) return false;
  postagens.splice(index, 1);
  return true;
}