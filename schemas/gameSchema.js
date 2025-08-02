
const gamesProperties = {
  name: { type: "string" },
  description: { type: "string" },
  tags: {
    type: "array",
    items: { type: "string" },
  },
  platform: {
    type: "array",
    items: { type: "string" },
  },
  price: { type: "string" },
  steam_link: { type: "string" },
};

const gamesSchema = {
  schema: {
    body: {
      type: "object",
      required: [
        "name",
        "description",
        "tags",
        "platform",
        "steam_link",
        "price",
      ],
      properties: {
        ...gamesProperties,
      },
    },
    response: {
      201: {
        type: "object",
        properties: {
          ...gamesProperties,
        },
      },
    },
  },
};

module.exports = gamesSchema