import { ObjectId } from 'mongodb';
import { obterBanco } from '../config/database.js';

function colecao() {
  return obterBanco().collection('comentarios');
}

export async function buscarTodas() {
  return colecao().find().toArray();
}

export async function inserir(comentario) {
  const resultado = await colecao().insertOne(comentario);
  return resultado.insertedId;
}

export async function remover(id) {
  if (!ObjectId.isValid(id)) return false;
  const resultado = await colecao().deleteOne({ _id: new ObjectId(id) });
  return resultado.deletedCount > 0;
}