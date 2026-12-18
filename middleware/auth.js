
module.exports = (req, res, next) => {
    const token = req.headers.token

    if (token !== 'admin123') {
        return res.status(403).json({
            status: false,
            message: 'Akses ditolak. Token tidak valid.'
        })
    }

    next()
}
