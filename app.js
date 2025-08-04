const fastify = require('fastify').fastify()


fastify.register(require('./rotas'))



fastify.listen({port: 3000})