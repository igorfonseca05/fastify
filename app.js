const fastify = require('fastify').fastify()

fastify.register(require('./src/routes/routes'), {prefix: '/api/v1'})


fastify.listen({port: 3000})