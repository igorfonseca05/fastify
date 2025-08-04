
async function authRoutes(fastify, options) {

    fastify.get('/', async (req, reply) => {
        return {message: "Bem vindo as rotas de autenticação"}
    })

    fastify.get('/signup', async (req, reply) => {
        return {message: "Bem vindo de cadastro"}
    })

    fastify.get('/signin', async (req, reply) => {
        return {message: "Bem vindo de login"}
    })

}


module.exports = authRoutes