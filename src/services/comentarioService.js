import * as comentarioModel from '../models/comentarioModel.js';
import * as postagemModel from '../models/postagemModel.js';
import { AppError } from '../errors/AppError.js';

export function listar({ postagemId } = {}) {
  if (postagemId) return comentarioModel.listarPorPostagem(Number(postagemId));
  return comentarioModel.listar();
}

export function criar({ postagemId, autor, texto }) {
  if (!postagemId || !autor || !texto) {
    throw new AppError(400, 'postagemId, autor e texto sao necessarios');
  }

  if (!postagemModel.buscarPorId(Number(postagemId))) {
    throw new AppError(404, 'postagem nao encontrada');
  }

  return comentarioModel.criar({ postagemId: Number(postagemId), autor, texto });
}

export function remover(id) {
  if (!comentarioModel.remover(Number(id))) {
    throw new AppError(404, 'comentario nao encontrado');
  }
}