import * as autorService from '../services/autorService.js';

export function listar(req, res) {
  res.json(autorService.listar());
}

export function obter(req, res) {
  res.json(autorService.obter(req.params.id));
}

export function criar(req, res) {
  res.status(201).json(autorService.criar(req.body ?? {}));
}

export function atualizar(req, res) {
  res.json(autorService.atualizar(req.params.id, req.body ?? {}));
}

export function remover(req, res) {
  autorService.remover(req.params.id);
  res.status(204).send();
}