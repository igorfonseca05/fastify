const fastify = require('fastify')()

fastify.register(require('./dbConnection'))

fastify.register(require('./routes'))

fastify.listen({port: 3000}).then(() => {
    console.log("http://localhost:3000")
})