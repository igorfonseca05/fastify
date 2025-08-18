const { required } = require('zod/mini')
const showBefore = require('../middlewares/teste')


const jsonSchema = {
    body: {
        schema: {
            type: 'object',
            required: [],
            properties: {
                
            }
        }
    },
    response: {
        200: {
            type: 'object',
            properties: {
                
            }
        }
    }
}


async function games(fastify, options) {
    const collection = fastify.mongo.db.collection('game')
    
    fastify.post('/', async (req, reply) => {

    })

    fastify.get('/', {preHandler: showBefore } , async (req, reply) => {
        const games =  await collection.find().toArray()
        reply.send(games)
    })


    fastify.patch('/', async (req, reply) => {})
    fastify.delete('/', async (req, reply) => {})

}

module.exports = games