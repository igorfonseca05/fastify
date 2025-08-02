# 🎮 Games API

Uma API RESTful simples construída com [Fastify](https://fastify.dev) e [MongoDB Driver](https://www.mongodb.com/docs/drivers/node/current/), com o objetivo de cadastrar, buscar, editar e excluir jogos.

> Projeto feito para fins de aprendizado e portfólio.

---

## 🚀 Tecnologias

- [Fastify](https://fastify.dev/) — servidor web leve e rápido para Node.js
- [MongoDB Node.js Driver](https://www.mongodb.com/docs/drivers/node/current/) — conexão direta com MongoDB
- [Node.js](https://nodejs.org/) — ambiente de execução JavaScript
- [Nodemon](https://www.npmjs.com/package/nodemon) — recarrega o servidor em tempo real

---

## 📦 Instalação

```bash
# Clone o projeto
git clone https://github.com/seu-usuario/games-api.git

# Acesse a pasta
cd games-api

# Instale as dependências
npm install
````

---

## ⚙️ Configuração

Crie um arquivo `.env` na raiz do projeto com a seguinte variável:

```env
MONGODB_URI=mongodb://localhost:27017/gamesdb
```

Ou substitua por sua conexão com o MongoDB Atlas.

---

## ▶️ Executar o servidor

```bash
npm run dev
```

O servidor estará rodando em:
**[http://localhost:3333](http://localhost:3333)**

---

## 📚 Endpoints

### 🔹 `GET /games`

Lista todos os jogos.

**Resposta exemplo:**

```json
[
  {
    "_id": "64f7...",
    "title": "GTA V",
    "platform": "PC"
  }
]
```

---

### 🔹 `GET /games/:id`

Busca um jogo específico pelo ID.

**Resposta exemplo:**

```json
{
  "_id": "64f7...",
  "title": "Red Dead Redemption 2",
  "platform": "PS5"
}
```

---

### 🔹 `POST /games`

Adiciona um novo jogo.

**Body:**

```json
{
  "title": "Elden Ring",
  "platform": "Xbox Series X"
}
```

**Resposta:**

```json
{
  "_id": "64f7...",
  "title": "Elden Ring",
  "platform": "Xbox Series X"
}
```

---

### 🔹 `PATCH /games/:id`

Atualiza os dados de um jogo.

**Body (parcial ou completo):**

```json
{
  "platform": "PC"
}
```

---

### 🔹 `DELETE /games/:id`

Remove um jogo do banco de dados.

**Resposta:**

```json
{ "message": "Game deleted successfully" }
```

---

## ⚠️ Validações

* O `title` e `platform` são obrigatórios no `POST`.
* O ID deve ser um ObjectId válido do MongoDB.
* Retornos de erro claros para `400`, `404`, e `500`.

---

## 🧪 Teste rápido com curl

```bash
curl -X POST http://localhost:3333/games \
-H "Content-Type: application/json" \
-d '{"title":"GTA V","platform":"PC"}'
```

---

## 📁 Estrutura do Projeto

```
games-api/
├── routes/
│   └── gamesRoutes.js
├── plugins/
│   └── mongo.js
├── schemas/
│   └── gameSchema.js
├── index.js
└── .env
```

---

## 📄 Licença

MIT — sinta-se à vontade para usar, modificar e contribuir.

---

## ✍️ Autor

Feito com 💻 por **Igor Fonseca**  
[linkedin.com/in/igorfonseca05](https://linkedin.com/in/igorfonseca05)  
[github.com/igorfonseca05](https://github.com/igorfonseca05)  

