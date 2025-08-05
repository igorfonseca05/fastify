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


module.exports = resSchema