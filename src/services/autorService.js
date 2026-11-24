import * as autorModel from '../models/autorModel.js';
import { AppError } from '../errors/AppError.js';

function paraFormatoDaApi(documento) {
  return { id: documento._id.toHexString(), nome: documento.nome, email: documento.email };
}

export async function listar() {
  const documentos = await autorModel.buscarTodas();
  return documentos.map(paraFormatoDaApi);
}

export async function obter(id) {
  const autor = await autorModel.buscarPorId(id);
  if (!autor) throw new AppError(404, 'autor nao encontrado');
  return paraFormatoDaApi(autor);
}

export async function criar({ nome, email }) {
  if (!nome || !email) {
    throw new AppError(400, 'nome e email sao necessarios');
  }
  const novoAutor = { nome, email };
  const insertedId = await autorModel.inserir(novoAutor);
  return paraFormatoDaApi({ _id: insertedId, ...novoAutor });
}

export async function atualizar(id, { nome, email }) {
  await obter(id);

  const campos = {};
  if (nome) campos.nome = nome;
  if (email) campos.email = email;

  if (Object.keys(campos).length > 0) {
    await autorModel.atualizar(id, campos);
  }
  return obter(id);
}

export async function remover(id) {
  if (!(await autorModel.remover(id))) {
    throw new AppError(404, 'autor nao encontrado');
  }
}