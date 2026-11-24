import * as comentarioService from '../services/comentarioService.js';

export async function listar(req, res) {
  res.json(await comentarioService.listar(req.query));
}

export async function criar(req, res) {
  res.status(201).json(await comentarioService.criar(req.body ?? {}));
}

export async function remover(req, res) {
  await comentarioService.remover(req.params.id);
  res.status(204).send();
}