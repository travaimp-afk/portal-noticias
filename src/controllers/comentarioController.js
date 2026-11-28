import * as comentarioService from '../services/comentarioService.js';

export async function listar(req, res, next) {
  try {
    res.json(await comentarioService.listar(req.query));
  } catch (erro) {
    next(erro);
  }
}

export async function criar(req, res, next) {
  try {
    res.status(201).json(await comentarioService.criar(req.body ?? {}));
  } catch (erro) {
    next(erro);
  }
}

export async function remover(req, res, next) {
  try {
    await comentarioService.remover(req.params.id);
    res.status(204).send();
  } catch (erro) {
    next(erro);
  }
}