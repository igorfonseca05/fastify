const fastify = require('fastify')()

fastify.register(require('./db/database'))

fastify.register(require('./src/routes/routes'))
// fastify.register(require('./routes'))

fastify.listen({port: 3000}).then(() => {
    console.log("http://localhost:3000")
})