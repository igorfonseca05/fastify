const resSchema = {
  schema: {
    body: {
      type: "object",
      properties: {
        name: { type: "string" },
        sobrenome: { type: "string" },
      },
    },
    response: {
        200: {
            type: 'object',
            properties: {
                message: {type: 'string'}
            }
        }
    }
  },
};

async function routes(fastify, options) {
  fastify.get("/", (req, reply) => {
    return { message: "Bem vindo" };
  });

  fastify.post("/", resSchema ,(req, reply) => {
    return { message: "Dado registrado com sucesso", data: req.body };
  });

  fastify.patch("/", resSchema ,(req, reply) => {
    return { message: "Dado alterado com sucesso", data: req.body };
  });

  fastify.delete("/", (req, reply) => {
    return { message: "Dado deletado com sucesso", data: req.body };
  });
}

module.exports = routes;
