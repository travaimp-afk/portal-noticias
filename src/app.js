import express from 'express';
import postagensRoutes from './routes/postagens.js';
import autoresRoutes from './routes/autores.js';
import comentariosRoutes from './routes/comentarios.js';
import { tratarErros } from './middlewares/tratarErros.js';

const app = express();

app.get('/', (req, res) => {
  res.json({ mensagem: 'Portal de Notícias API', rotas: ['/autores', '/postagens', '/comentarios'] });
});

app.use(express.json());

app.use('/postagens', postagensRoutes);
app.use('/autores', autoresRoutes);
app.use('/comentarios', comentariosRoutes);

app.use(tratarErros);

export default app;