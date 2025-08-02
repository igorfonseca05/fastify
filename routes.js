const { ObjectId } = require("@fastify/mongodb")

const gamesSchema = require('./schemas/gameSchema')

async function usersRoutes(fastify, options) {
  const collection = fastify.mongo.db.collection("game");

  fastify.get("/", async (res, reply) => {
      // const start = Date.now()

      // while(Date.now() - start < 1000) {}
       reply.send('Bem vindo a API')
    // return { message: "oi" };
  });


  fastify.get("/games", async (req, reply) => {
    const games = await collection.find().toArray();
    reply.send(games);
  });

  fastify.get("/api/users", async (req, reply) => {
    const games = await collection.find().toArray();
    reply.send(games);
  });


  fastify.get("/games/:id", async (req, reply) => {
    try {
      const _id = req.params.id;

      if (!ObjectId.isValid(_id)) {
        return reply.code(400).send({ error: "Invalid ID format" });
      }

      const game = await collection.findOne({ _id: new ObjectId(String(_id)) });

      if (!game) {
        return reply.code(404).send({ error: "Game not found" });
      }

      return game;
    } catch (err) {
      return reply.code(500).send({ error: "Internal Server Error" });
    }
  });


  fastify.post("/games", gamesSchema, async (req, reply) => {
    try {
      const addedGame = await collection.insertOne(req.body);
      return reply.code(201).send(addedGame);
    } catch (error) {
      return reply.code(500).send({ message: "Erro ao adicionar dado" });
    }
  });

  fastify.patch("/games/:id", async (req, reply) => {
    if (!ObjectId.isValid(req.params.id)) {
      return reply.code(400).send({ message: "ID inválido" });
    }

    try {
      let doc = await collection.findOneAndUpdate(
        { _id: new ObjectId(String(req.params.id)) },
        {
          $set: req.body,
        },
        { returnDocument: "after" }
      );

      return reply.code(200).send(doc);
    } catch (error) {
      return reply.code(500).send({ message: error.message });
    }
  });

  fastify.delete("/games/:id", async (req, reply) => {
    if (!ObjectId.isValid(req.params.id)) {
      return reply.code(400).send({ message });
    }

    try {
      const doc = await collection.findOneAndDelete({
        _id: new ObjectId(String(req.params.id)),
      });

      if (!doc) {
        throw new Error("Document not found");
      }

      return reply.code(200).send({ message: "Document deleted" });
    } catch (error) {
      return reply.code(500).send({ message: error.message });
    }
  });
}

module.exports = usersRoutes;
