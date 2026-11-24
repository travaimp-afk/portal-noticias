# Portal de Notícias

API desenvolvida com Express.js para o trabalho da disciplina de Programação e Técnicas para Aplicações Servidor 3. O projeto consiste em um portal de notícias simples, que permite publicar notícias, editá-las dentro de um prazo, comentá-las e pesquisá-las por texto.

Os dados são armazenados no MongoDB, por meio do driver oficial `mongodb`, e o código segue o padrão MVC em camadas.

Desenvolvido por: Enzo Fuso Paschoalim e Pedro Bumbieris Travaim

## Executando o projeto

Requisitos: Node.js 20.19 ou superior, npm e Docker (ou um MongoDB instalado na máquina).

Instale as dependências:

```bash
npm install
```

Crie o arquivo `.env` a partir do exemplo (no Windows, use `copy .env.example .env`):

```bash
cp .env.example .env
```

Variáveis do `.env`:

- `MONGODB_URI`: endereço de conexão com o MongoDB (exemplo: `mongodb://localhost:27017`)
- `MONGODB_DB_NAME`: nome do banco de dados usado pela API (exemplo: `portal_noticias`)
- `PORT`: porta do servidor, opcional (padrão: `3000`)

Inicie o projeto:

```bash
npm run dev
```

O script `predev` sobe o container do MongoDB automaticamente antes de iniciar o servidor. Se o MongoDB já estiver em execução, também é possível usar `npm start`.

Por padrão, o servidor utiliza a porta 3000. Portanto, as rotas estão disponíveis em http://localhost:3000.

Se o MongoDB não estiver acessível, o servidor exibe uma mensagem de erro e encerra.

### Scripts do npm

- `npm run dev`: sobe o MongoDB no Docker e inicia o servidor com recarga automática
- `npm start`: inicia o servidor (o MongoDB precisa estar em execução)
- `npm run db:up`: inicia o container do MongoDB, criando-o se não existir
- `npm run db:down`: para o container
- `npm run db:logs`: acompanha os logs do container
- `npm run db:reset`: remove o container e o volume (apaga todos os dados do banco)

### Conferindo os dados com o mongosh

```bash
mongosh "mongodb://localhost:27017"
```

```js
use portal_noticias
show collections
db.postagens.find()
```

## Estrutura do projeto

```
src/
├── app.js            # Configura o Express (middlewares e rotas)
├── server.js         # Conecta ao MongoDB e inicia o servidor
├── routes/           # Liga método e caminho a um controller
├── controllers/      # Lê a requisição, chama o service e monta a resposta
├── services/         # Validações, regras de negócio, filtros e formato da resposta
├── models/           # Único acesso ao MongoDB
├── middlewares/      # tratarErros: converte erros em respostas JSON
├── errors/           # AppError: erro com status HTTP
└── config/           # database.js: conexão única com o MongoDB
```

A ordem de funcionamento da API é **routes → controllers → services → models**:

1. **Routes**: mapeia o método e o caminho para um controller.
2. **Controllers**: recebe a requisição, chama o service e devolve a resposta.
3. **Services**: valida os dados, aplica as regras de negócio, faz os filtros (busca por texto nas postagens e comentários por postagem) e converte o `_id` do MongoDB em `id`.
4. **Models**: único lugar que fala com o MongoDB. Cada model tem apenas cinco funções: `inserir`, `buscarTodas`, `buscarPorId`, `atualizar` e `remover`.

## Entidades

- **Autor**: pessoa responsável por escrever as notícias.
- **Postagem**: a notícia em si, que pertence a um autor e possui uma categoria.
- **Comentário**: mensagem deixada por um leitor em uma postagem.

Dessa forma, um autor pode ter várias postagens, e cada postagem pode ter vários comentários.

Cada entidade fica em uma coleção do MongoDB (`autores`, `postagens` e `comentarios`). O identificador é gerado pelo MongoDB e exposto pela API como o texto `id`, com 24 caracteres, como `65f1c2a9e4b0a1b2c3d4e5f6`. Por isso, `autorId` e `postagemId` também são textos.

## Regras de negócio

O sistema garante o cumprimento de duas regras, indo além do simples armazenamento e leitura de dados:

1. **Prazo de edição**: após a publicação, a notícia só pode ser editada nos primeiros 30 minutos. Passado esse prazo, a API recusa a edição.
2. **Categoria única**: toda notícia deve ter exatamente uma categoria. Não é permitido enviar uma lista de categorias.

## Endpoints

### Postagens

**Listar ou buscar por texto**

```
GET /postagens
GET /postagens?busca=prefeito
```

A busca ignora maiúsculas e minúsculas e procura o termo no título e no conteúdo.

**Buscar uma postagem específica**

```
GET /postagens/:id
```

**Criar**

```
POST /postagens
```

Envie no corpo da requisição:

```json
{
  "titulo": "Novo prefeito eleito",
  "conteudo": "A cidade elegeu ontem seu novo prefeito.",
  "categoria": "Política",
  "autorId": "65f1c2a9e4b0a1b2c3d4e5f6"
}
```

Retorna o status 201 com a postagem criada. Caso algum campo esteja ausente, ou a categoria seja enviada como lista, retorna o status 400.

**Editar**

```
PUT /postagens/:id
```

O corpo é o mesmo do exemplo acima, mas é possível enviar apenas os campos que se deseja alterar. Se já tiverem se passado mais de 30 minutos desde a publicação, retorna o status 403.

**Apagar**

```
DELETE /postagens/:id
```

Retorna o status 204 (sem corpo) em caso de sucesso.

### Autores

**Listar**

```
GET /autores
```

**Buscar um autor específico**

```
GET /autores/:id
```

**Criar**

```
POST /autores
```

```json
{
  "nome": "Enzo Fuso",
  "email": "enzo@email.com"
}
```

**Editar**

```
PUT /autores/:id
```

```json
{
  "nome": "Enzo Fuso Paschoalim"
}
```

**Apagar**

```
DELETE /autores/:id
```

### Comentários

**Listar (ou filtrar por postagem)**

```
GET /comentarios
GET /comentarios?postagemId=65f1c2a9e4b0a1b2c3d4e5f6
```

**Criar**

```
POST /comentarios
```

```json
{
  "postagemId": "65f1c2a9e4b0a1b2c3d4e5f6",
  "autor": "Maria",
  "texto": "Ótima notícia!"
}
```

A criação só é permitida se a postagem referenciada existir. Caso contrário, retorna o status 404.

**Apagar** (para fins de moderação)

```
DELETE /comentarios/:id
```

## Erros

Os erros são sempre retornados no seguinte formato:

```json
{ "erro": "mensagem explicando o que deu errado" }
```

Os status mais comuns são: 400 (campo ausente ou dado inválido), 404 (recurso não encontrado, incluindo `id` com formato inválido) e 403 (prazo de edição expirado). Erros inesperados retornam 500.

## Dependências

- `express`: framework HTTP e roteamento
- `mongodb`: driver oficial para acessar o MongoDB
- `dotenv`: carrega as variáveis do arquivo `.env`