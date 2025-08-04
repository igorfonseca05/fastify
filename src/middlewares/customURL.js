const crypto = require('crypto')


module.exports = async function customURL(req, reply) {
    const orderID = `${crypto.randomBytes(16).toString('hex')}_${Date.now().toString(36)}`

    req.orderInfos = orderID
}