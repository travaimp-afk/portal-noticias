import { AppError } from '../errors/AppError.js';

export function tratarErros(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.status).json({ erro: err.message });
  }

  if (err.status && err.status < 500) {
    return res.status(err.status).json({ erro: 'requisicao invalida' });
  }

  console.error(err);
  res.status(500).json({ erro: 'erro interno do servidor' });
}