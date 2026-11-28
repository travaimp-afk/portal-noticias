import * as postagemService from '../services/postagemService.js';

export async function listar(req, res, next) {
  try {
    res.json(await postagemService.listar(req.query));
  } catch (erro) {
    next(erro);
  }
}

export async function obter(req, res, next) {
  try {
    res.json(await postagemService.obter(req.params.id));
  } catch (erro) {
    next(erro);
  }
}

export async function criar(req, res, next) {
  try {
    res.status(201).json(await postagemService.criar(req.body ?? {}));
  } catch (erro) {
    next(erro);
  }
}

export async function atualizar(req, res, next) {
  try {
    res.json(await postagemService.atualizar(req.params.id, req.body ?? {}));
  } catch (erro) {
    next(erro);
  }
}

export async function remover(req, res, next) {
  try {
    await postagemService.remover(req.params.id);
    res.status(204).send();
  } catch (erro) {
    next(erro);
  }
}