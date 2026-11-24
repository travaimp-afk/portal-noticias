import * as postagemService from '../services/postagemService.js';

export async function listar(req, res) {
  res.json(await postagemService.listar(req.query));
}

export async function obter(req, res) {
  res.json(await postagemService.obter(req.params.id));
}

export async function criar(req, res) {
  res.status(201).json(await postagemService.criar(req.body ?? {}));
}

export async function atualizar(req, res) {
  res.json(await postagemService.atualizar(req.params.id, req.body ?? {}));
}

export async function remover(req, res) {
  await postagemService.remover(req.params.id);
  res.status(204).send();
}