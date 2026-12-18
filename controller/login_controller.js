
const conn = require('../config/connection')

// Login pengguna dan admin
const login = (req, res) => {
    let email = req.body.email
    let password = req.body.password

    let sql = 'SELECT * FROM users WHERE email = ?'

    conn.query(sql, [email], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Terjadi kesalahan saat login'
            })
        }

        if (result.length === 0) {
            return res.status(401).json({
                status: false,
                message: 'Email tidak ditemukan'
            })
        }

        let user = result[0]

        if (password !== user.password) {
            return res.status(401).json({
                status: false,
                message: 'Password salah'
            })
        }

        res.json({
            status: true,
            message: 'Login berhasil',
            data: {
                id_user: user.id_user,
                nama: user.nama,
                email: user.email,
                role: user.role
            }
        })
    })
}

module.exports = {
    login
}
