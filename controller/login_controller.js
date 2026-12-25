const db = require('../config/connection')
const jwt = require('jsonwebtoken')

const login = (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({
            status: false,
            message: 'Email dan password wajib diisi'
        })
    }

    const sql = 'SELECT * FROM users WHERE email = ?'

    db.query(sql, [email], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: err.message
            })
        }

        if (result.length === 0 || result[0].password !== password) {
            return res.status(401).json({
                status: false,
                message: 'Email atau password salah'
            })
        }

        const user = result[0]

        const token = jwt.sign(
            {
                id_user: user.id_user,
                email: user.email,
                role: user.role
            },
            'consera_secret',
            { expiresIn: '1h' }
        )

        res.json({
            status: true,
            message: 'Login berhasil',
            token: token,
            data: {
                id_user: user.id_user,
                nama: user.nama,
                email: user.email,
                role: user.role
            }
        })
    })
}

const logout = (req, res) => {
    res.json({
        status: true,
        message: 'Logout berhasil'
    })
}

module.exports = { login, logout }