const fastify = require('fastify').fastify()


fastify.register(require('./src/plugins/auth'), {prefix: '/api/auth'})
fastify.register(require('./src/routes/rotas'))



fastify.listen({port: 3000})