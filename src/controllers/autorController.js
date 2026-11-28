import * as autorService from '../services/autorService.js';

export async function listar(req, res, next) {
  try {
    res.json(await autorService.listar());
  } catch (erro) {
    next(erro);
  }
}

export async function obter(req, res, next) {
  try {
    res.json(await autorService.obter(req.params.id));
  } catch (erro) {
    next(erro);
  }
}

export async function criar(req, res, next) {
  try {
    res.status(201).json(await autorService.criar(req.body ?? {}));
  } catch (erro) {
    next(erro);
  }
}

export async function atualizar(req, res, next) {
  try {
    res.json(await autorService.atualizar(req.params.id, req.body ?? {}));
  } catch (erro) {
    next(erro);
  }
}

export async function remover(req, res, next) {
  try {
    await autorService.remover(req.params.id);
    res.status(204).send();
  } catch (erro) {
    next(erro);
  }
}