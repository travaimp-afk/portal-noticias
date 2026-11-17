import * as autorModel from '../models/autorModel.js';
import { AppError } from '../errors/AppError.js';

export function listar() {
  return autorModel.listar();
}

export function obter(id) {
  const autor = autorModel.buscarPorId(Number(id));
  if (!autor) throw new AppError(404, 'autor nao encontrado');
  return autor;
}

export function criar({ nome, email }) {
  if (!nome || !email) {
    throw new AppError(400, 'nome e email sao necessarios');
  }
  return autorModel.criar({ nome, email });
}

export function atualizar(id, { nome, email }) {
  obter(id);

  const campos = {};
  if (nome) campos.nome = nome;
  if (email) campos.email = email;

  return autorModel.atualizar(Number(id), campos);
}

export function remover(id) {
  if (!autorModel.remover(Number(id))) {
    throw new AppError(404, 'autor nao encontrado');
  }
}