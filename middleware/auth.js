
const jwt = require('jsonwebtoken')

module.exports = (req, res, next) => {
    const authorization = req.headers.authorization

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({
            status: false,
            message: 'Token tidak ditemukan'
        })
    }

    const token = authorization.split(' ')[1]

    try {
        const decoded = jwt.verify(token, 'consera_secret')

        req.user = decoded

        next()
    } catch (error) {
        return res.status(403).json({
            status: false,
            message: 'Token tidak valid'
        })
    }
}
