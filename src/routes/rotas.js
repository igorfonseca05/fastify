const mid = require("../middlewares/customURL");

const objectIdSchema = {
  type: "string",
  pattern: "^[a-fA-F0-9]{24}$",
  description: "MongoDB ObjectId",
};

// {
//   "_id": ObjectId("60b8d5f3f0d4b8d4f8b8d4f8"),
//   "idComanda": "EST001-M12-20250803-01",
//   "estabelecimentoId": "EST001",
//   "numeroMesa": 12,
//   "dataCriacao": ISODate("2025-08-03T11:59:52Z"),
//   "comandaNaMesa": 1,
//   "status": "aberta"
// }

const establishmentInfo = {
  _id: objectIdSchema,
  idComanda: { type: "string" },
  estabelecimentoId: { type: "string" },
  numeroMesa: { type: "string" },
  dataCriacao: { type: "string" },
  comandaNaMesa: { type: "string" },
  status: { type: "string" },
};

const resSchema = {
  schema: {
    body: {
      type: "object",
      properties: establishmentInfo,
    },
    response: {
      200: {
        type: "object",
        properties: {
          message: { type: "string" },
          result: { establishmentInfo },
        },
      },
    },
  },
};

async function routes(fastify, options) {
  fastify.get("/api/welcome", (req, reply) => {
    return {message: "Bem vindo ao toqi"};
  });

  fastify.get("/api/qr", (req, reply) => {
    return {message: "Mire a camera para o QR code na mesa"};
  });

  fastify.post("/", resSchema, (req, reply) => {
    return { message: "Dado registrado com sucesso", data: req.body };
  });

  fastify.post(
    "/session_recover/:hash",
    { preHandler: mid, schema: resSchema },
    (req, reply) => {
      const establishmentInfo = req.params.info;
      const tableId = req.query.mesa;
      const orderID = req.orderInfos;
      const orderIDTimestamp = parseInt(orderID.split("_")[1], 36);

      console.log("O pedido foi feito as: ", orderIDTimestamp);
      console.log(
        `Do estabelecimento: ${establishmentInfo}, mesa: ${tableId}, id: ${orderID}`
      );

      return { message: "Dado registrado com sucesso", data: req.body };
    }
  );

  fastify.post(
    "/api/entry/:info",
    { preHandler: mid, schema: resSchema },
    (req, reply) => {
      const establishmentInfo = req.params.info;
      const tableId = req.query.mesa;
      // const orderID = req.orderInfos;
      // const orderIDTimestamp = parseInt(orderID.split("_")[1], 36);

      // console.log("O pedido foi feito as: ", orderIDTimestamp);
      // console.log(
      //   `Do estabelecimento: ${establishmentInfo}, mesa: ${tableId}, id: ${orderID}`
      // );

      return { message: "Bem vindo ao Toqi", orderData: {
          est: establishmentInfo,
          tableId
      } };
    }
  );

  fastify.post("/callWaiter/:infos", (req, reply) => {
    const estabelecimentoId = req.params.infos;
    const tableId = req.query.table;
    console.log(estabelecimentoId, tableId);

    return {
      message: "Chamou garçom",
      data: {
        est: estabelecimentoId,
        table: tableId,
        timestamp: Date.now()
      },
    };
  });

  fastify.patch("/", resSchema, (req, reply) => {
    return { message: "Dado alterado com sucesso", data: req.body };
  });

  fastify.delete("/", (req, reply) => {
    return { message: "Dado deletado com sucesso", data: req.body };
  });
}

module.exports = routes;
