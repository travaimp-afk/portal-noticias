import { ObjectId } from 'mongodb';
import { obterBanco } from '../config/database.js';

function colecao() {
  return obterBanco().collection('postagens');
}

function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function listar() {
  return colecao().find().toArray();
}

export async function buscarPorTexto(texto) {
  const regex = new RegExp(escaparRegex(texto), 'i');
  return colecao().find({ $or: [{ titulo: regex }, { conteudo: regex }] }).toArray();
}

export async function buscarPorId(id) {
  if (!ObjectId.isValid(id)) return null;
  return colecao().findOne({ _id: new ObjectId(id) });
}

export async function criar({ titulo, conteudo, categoria, autorId }) {
  const novaPostagem = { titulo, conteudo, categoria, autorId, dataPublicacao: new Date() };
  const resultado = await colecao().insertOne(novaPostagem);
  return { _id: resultado.insertedId, ...novaPostagem };
}

export async function atualizar(id, campos) {
  if (!ObjectId.isValid(id)) return false;
  const resultado = await colecao().updateOne({ _id: new ObjectId(id) }, { $set: campos });
  return resultado.matchedCount > 0;
}

export async function remover(id) {
  if (!ObjectId.isValid(id)) return false;
  const resultado = await colecao().deleteOne({ _id: new ObjectId(id) });
  return resultado.deletedCount > 0;
}