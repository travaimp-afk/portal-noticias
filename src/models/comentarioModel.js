const comentarios = [];
let proximoId = 1;

export function listar() {
  return comentarios;
}

export function listarPorPostagem(postagemId) {
  return comentarios.filter(c => c.postagemId === postagemId);
}

export function criar({ postagemId, autor, texto }) {
  const novoComentario = {
    id: proximoId++,
    postagemId,
    autor,
    texto,
    dataCriacao: new Date()
  };
  comentarios.push(novoComentario);
  return novoComentario;
}

export function remover(id) {
  const index = comentarios.findIndex(c => c.id === id);
  if (index === -1) return false;
  comentarios.splice(index, 1);
  return true;
}