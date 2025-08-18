const { default: fastifyPlugin } = require('fastify-plugin')


async function dataBase(fastify, options) {
    fastify.register(require('@fastify/mongodb'),  {
        url: 'mongodb://localhost:27017/games'
    })
}

module.exports = fastifyPlugin(dataBase)