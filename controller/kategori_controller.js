const conn = require('../config/connection')

// Menampilkan kategori tiket berdasarkan konser
const getKategori = (req, res) => {
    let id = req.params.id_konser
    let sql = 'SELECT * FROM kategori_tiket WHERE id_konser = ?'

    conn.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal mengambil kategori tiket'
            })
        }

        res.json({
            status: true,
            message: 'Kategori tiket berhasil ditampilkan',
            result: result
        })
    })
}

// Menambahkan kategori tiket
const insertKategori = (req, res) => {
    let data = {
        id_konser: req.body.id_konser,
        nama_kategori: req.body.nama_kategori,
        harga: req.body.harga,
        stok: req.body.stok
    }

    let sql = 'INSERT INTO kategori_tiket SET ?'

        conn.query(sql, data, (err, result) => {
        if (err) {
            console.log('ERROR INSERT KATEGORI:', err)

            return res.status(500).json({
                status: false,
                message: 'Gagal menambahkan kategori tiket'
            })
        }

        res.json({
            status: true,
            message: 'Kategori tiket berhasil ditambahkan'
        })
    })
}

// Mengubah kategori tiket
const updateKategori = (req, res) => {
    let id = req.params.id

    let data = {
        id_konser: req.body.id_konser,
        nama_kategori: req.body.nama_kategori,
        harga: req.body.harga,
        stok: req.body.stok
    }

    let sql = 'UPDATE kategori_tiket SET ? WHERE id_kategori = ?'

    conn.query(sql, [data, id], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal mengubah kategori tiket'
            })
        }

        res.json({
            status: true,
            message: 'Kategori tiket berhasil diubah'
        })
    })
}

// Menghapus kategori tiket
const deleteKategori = (req, res) => {
    let id = req.params.id
    let sql = 'DELETE FROM kategori_tiket WHERE id_kategori = ?'

    conn.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal menghapus kategori tiket'
            })
        }

        res.json({
            status: true,
            message: 'Kategori tiket berhasil dihapus'
        })
    })
}

module.exports = {
    getKategori,
    insertKategori,
    updateKategori,
    deleteKategori
}
