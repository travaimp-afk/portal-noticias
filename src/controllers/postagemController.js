import * as postagemService from '../services/postagemService.js';

export function listar(req, res) {
  res.json(postagemService.listar(req.query));
}

export function obter(req, res) {
  res.json(postagemService.obter(req.params.id));
}

export function criar(req, res) {
  res.status(201).json(postagemService.criar(req.body ?? {}));
}

export function atualizar(req, res) {
  res.json(postagemService.atualizar(req.params.id, req.body ?? {}));
}

export function remover(req, res) {
  postagemService.remover(req.params.id);
  res.status(204).send();
}