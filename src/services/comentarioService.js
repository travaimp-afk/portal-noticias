import * as comentarioModel from '../models/comentarioModel.js';
import * as postagemModel from '../models/postagemModel.js';
import { AppError } from '../errors/AppError.js';

function paraFormatoDaApi(documento) {
  return {
    id: documento._id.toHexString(),
    postagemId: documento.postagemId,
    autor: documento.autor,
    texto: documento.texto,
    dataCriacao: documento.dataCriacao,
  };
}

export async function listar({ postagemId } = {}) {
  let documentos = await comentarioModel.buscarTodas();

  // filtro por postagem feito aqui no service, para o model ter só as 5 funções básicas
  if (postagemId) {
    documentos = documentos.filter(c => c.postagemId === String(postagemId));
  }

  return documentos.map(paraFormatoDaApi);
}

export async function criar({ postagemId, autor, texto }) {
  if (!postagemId || !autor || !texto) {
    throw new AppError(400, 'postagemId, autor e texto sao necessarios');
  }

  if (!(await postagemModel.buscarPorId(String(postagemId)))) {
    throw new AppError(404, 'postagem nao encontrada');
  }

  const novoComentario = {
    postagemId: String(postagemId),
    autor,
    texto,
    dataCriacao: new Date(),
  };
  const insertedId = await comentarioModel.inserir(novoComentario);
  return paraFormatoDaApi({ _id: insertedId, ...novoComentario });
}

export async function remover(id) {
  if (!(await comentarioModel.remover(id))) {
    throw new AppError(404, 'comentario nao encontrado');
  }
}