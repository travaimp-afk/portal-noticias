import * as postagemModel from '../models/postagemModel.js';
import { AppError } from '../errors/AppError.js';

const PRAZO_EDICAO_MINUTOS = 30;

function paraFormatoDaApi(documento) {
  return {
    id: documento._id.toHexString(),
    titulo: documento.titulo,
    conteudo: documento.conteudo,
    categoria: documento.categoria,
    autorId: documento.autorId,
    dataPublicacao: documento.dataPublicacao,
  };
}

export async function listar({ busca } = {}) {
  let documentos = await postagemModel.buscarTodas();

  // busca por texto feita aqui no service, para o model ter só as 5 funções básicas
  if (busca) {
    const termo = String(busca).toLowerCase();
    documentos = documentos.filter(p =>
      p.titulo.toLowerCase().includes(termo) ||
      p.conteudo.toLowerCase().includes(termo)
    );
  }

  return documentos.map(paraFormatoDaApi);
}

export async function obter(id) {
  const postagem = await postagemModel.buscarPorId(id);
  if (!postagem) throw new AppError(404, 'postagem nao encontrada');
  return paraFormatoDaApi(postagem);
}

export async function criar({ titulo, conteudo, categoria, autorId }) {
  if (!titulo || !conteudo || !categoria || !autorId) {
    throw new AppError(400, 'titulo, conteudo, categoria e autorId é necessario');
  }

  // regra de negócio: uma única categoria
  if (Array.isArray(categoria)) {
    throw new AppError(400, 'uma postagem deve ter so uma categoria');
  }

  const novaPostagem = {
    titulo,
    conteudo,
    categoria,
    autorId: String(autorId),
    dataPublicacao: new Date(),
  };
  const insertedId = await postagemModel.inserir(novaPostagem);
  return paraFormatoDaApi({ _id: insertedId, ...novaPostagem });
}

export async function atualizar(id, { titulo, conteudo, categoria }) {
  const postagem = await obter(id);

  // regra de negócio: edição só até 30 minutos após publicar
  const minutos = (Date.now() - new Date(postagem.dataPublicacao)) / 1000 / 60;
  if (minutos > PRAZO_EDICAO_MINUTOS) {
    throw new AppError(403, '30 minutos para edicao, ja expirou');
  }

  if (categoria && Array.isArray(categoria)) {
    throw new AppError(400, 'a postagem só pode pertencer a uma categoria');
  }

  const campos = {};
  if (titulo) campos.titulo = titulo;
  if (conteudo) campos.conteudo = conteudo;
  if (categoria) campos.categoria = categoria;

  if (Object.keys(campos).length > 0) {
    await postagemModel.atualizar(id, campos);
  }
  return obter(id);
}

export async function remover(id) {
  if (!(await postagemModel.remover(id))) {
    throw new AppError(404, 'Postagem não encontrada');
  }
}