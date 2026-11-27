import * as autorService from '../services/autorService.js';

export async function listar(req, res) {
  res.json(await autorService.listar());
}

export async function obter(req, res) {
  res.json(await autorService.obter(req.params.id));
}

export async function criar(req, res) {
  try{
    res.status(201).json(await autorService.criar(req.body ?? {}));
  } catch (erro) {
    return erro
  }
}

export async function atualizar(req, res) {
  res.json(await autorService.atualizar(req.params.id, req.body ?? {}));
}

export async function remover(req, res) {
  await autorService.remover(req.params.id);
  res.status(204).send();
}