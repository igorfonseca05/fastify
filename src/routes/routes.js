async function routes(fastify, options) {
  fastify.register(require('./games'), {prefix: '/games'})
  
  fastify.register(require("./v1/auth"), { prefix: "/auth" });
  fastify.register(require("./v1/orders"), { prefix: "/orders" });
}

module.exports = routes;
