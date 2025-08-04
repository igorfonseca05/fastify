
async function customURLOrder(fastify, options) {
    fastify.addHook('onRequest', async (req, reply) => {
        console.log('passei aqui')
    })
}


module.exports = customURLOrder