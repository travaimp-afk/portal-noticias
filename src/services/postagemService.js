import * as postagemModel from '../models/postagemModel.js';
import { AppError } from '../errors/AppError.js';

const PRAZO_EDICAO_MINUTOS = 30;

export function listar({ busca } = {}) {
  if (busca) return postagemModel.buscarPorTexto(busca);
  return postagemModel.listar();
}

export function obter(id) {
  const postagem = postagemModel.buscarPorId(Number(id));
  if (!postagem) throw new AppError(404, 'postagem nao encontrada');
  return postagem;
}

export function criar({ titulo, conteudo, categoria, autorId }) {
  if (!titulo || !conteudo || !categoria || !autorId) {
    throw new AppError(400, 'titulo, conteudo, categoria e autorId é necessario');
  }

  // regra de negócio: uma única categoria
  if (Array.isArray(categoria)) {
    throw new AppError(400, 'uma postagem deve ter so uma categoria');
  }

  return postagemModel.criar({ titulo, conteudo, categoria, autorId });
}

export function atualizar(id, { titulo, conteudo, categoria }) {
  const postagem = obter(id);

  // regra de negócio: edição só até 30 minutos após publicar
  const minutos = (Date.now() - new Date(postagem.dataPublicacao)) / 1000 / 60;
  if (minutos > PRAZO_EDICAO_MINUTOS) {
    throw new AppError(403, '30 minutos para edicao, ja expirou');
  }

  if (categoria && Array.isArray(categoria)) {
    throw new AppError(400, 'a postagem só pode pertencer a uma categoria');
  }

  const campos = {};
  if (titulo) campos.titulo = titulo;
  if (conteudo) campos.conteudo = conteudo;
  if (categoria) campos.categoria = categoria;

  return postagemModel.atualizar(postagem.id, campos);
}

export function remover(id) {
  if (!postagemModel.remover(Number(id))) {
    throw new AppError(404, 'Postagem não encontrada');
  }
}