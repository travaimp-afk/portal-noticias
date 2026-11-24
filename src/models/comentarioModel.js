import { ObjectId } from 'mongodb';
import { obterBanco } from '../config/database.js';

function colecao() {
  return obterBanco().collection('comentarios');
}

export async function listar() {
  return colecao().find().toArray();
}

export async function listarPorPostagem(postagemId) {
  return colecao().find({ postagemId }).toArray();
}

export async function criar({ postagemId, autor, texto }) {
  const novoComentario = { postagemId, autor, texto, dataCriacao: new Date() };
  const resultado = await colecao().insertOne(novoComentario);
  return { _id: resultado.insertedId, ...novoComentario };
}

export async function remover(id) {
  if (!ObjectId.isValid(id)) return false;
  const resultado = await colecao().deleteOne({ _id: new ObjectId(id) });
  return resultado.deletedCount > 0;
}