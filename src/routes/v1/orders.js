const resSchema = require("../../schemas/ordersSchemas");
const mid = require("../../middlewares/customURL");

async function orders(fastify, options) {
    
  fastify.get("/qr", (req, reply) => {
    return { message: "Mire a camera para o QR code na mesa" };
  });

  fastify.get("/welcome", (req, reply) => {
    return { message: "Bem vindo ao toqi" };
  });

  fastify.post("/:info", { schema: resSchema }, (req, reply) => {
    const establishmentInfo = req.params.info;
    const tableId = req.query.mesa;

    return {
      message: "Bem vindo ao Toqi",
      orderData: {
        est: establishmentInfo,
        tableId,
        timestamp: new Date(),
      },
    };
  });

  fastify.post("/callWaiter/:infos", (req, reply) => {
    const estabelecimentoId = req.params.infos;
    const tableId = req.query.table;
    console.log(estabelecimentoId, tableId);

    return {
      message: "Chamou garçom",
      data: {
        est: estabelecimentoId,
        table: tableId,
        timestamp: Date.now(),
      },
    };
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

  fastify.patch("/", resSchema, (req, reply) => {
    return { message: "Dado alterado com sucesso", data: req.body };
  });

  fastify.delete("/", (req, reply) => {
    return { message: "Dado deletado com sucesso", data: req.body };
  });
}

module.exports = orders;
