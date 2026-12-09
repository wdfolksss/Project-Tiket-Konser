const mysql = require('mysql')

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'tiket_konser'
})

connection.connect((err) => {
    if (err) {
        console.log('Koneksi database gagal: ' + err.message)
        return
    }

    console.log('Database berhasil terhubung!')
})

module.exports = connection