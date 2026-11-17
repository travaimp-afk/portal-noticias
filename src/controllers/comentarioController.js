import * as comentarioService from '../services/comentarioService.js';

export function listar(req, res) {
  res.json(comentarioService.listar(req.query));
}

export function criar(req, res) {
  res.status(201).json(comentarioService.criar(req.body ?? {}));
}

export function remover(req, res) {
  comentarioService.remover(req.params.id);
  res.status(204).send();
}