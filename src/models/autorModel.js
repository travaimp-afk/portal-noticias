const autores = [];
let proximoId = 1;

export function listar() {
  return autores;
}

export function buscarPorId(id) {
  return autores.find(a => a.id === id);
}

export function criar({ nome, email }) {
  const novoAutor = { id: proximoId++, nome, email };
  autores.push(novoAutor);
  return novoAutor;
}

export function atualizar(id, campos) {
  const autor = buscarPorId(id);
  if (!autor) return null;
  Object.assign(autor, campos);
  return autor;
}

export function remover(id) {
  const index = autores.findIndex(a => a.id === id);
  if (index === -1) return false;
  autores.splice(index, 1);
  return true;
}