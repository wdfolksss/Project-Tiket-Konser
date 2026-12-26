const conn = require('../config/connection')

// Menampilkan semua data konser
const getAllKonser = (req, res) => {
    let sql = 'SELECT * FROM konser'

    conn.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal mengambil data konser'
            })
        }

        res.json({
            status: true,
            message: 'Data konser berhasil ditampilkan',
            result: result
        })
    })
}

// Menampilkan detail konser
const getKonserById = (req, res) => {
    let id = req.params.id
    let sql = 'SELECT * FROM konser WHERE id_konser = ?'

    conn.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal mengambil detail konser'
            })
        }

        res.json({
            status: true,
            message: 'Detail konser berhasil ditampilkan',
            result: result
        })
    })
}

// Menambahkan data konser
const insertKonser = (req, res) => {
    let data = {
        nama_konser: req.body.nama_konser,
        artis: req.body.artis,
        lokasi: req.body.lokasi,
        tanggal: req.body.tanggal,
        deskripsi: req.body.deskripsi,
        gambar: req.body.gambar,
        status: req.body.status
    }

    let sql = 'INSERT INTO konser SET ?'

    conn.query(sql, data, (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal menambahkan konser'
            })
        }

        res.json({
            status: true,
            message: 'Konser berhasil ditambahkan'
        })
    })
}

// Mengubah data konser
// Mengubah data konser
const updateKonser = (req, res) => {
    let id = req.params.id

    let data = {
        nama_konser: req.body.nama_konser,
        artis: req.body.artis,
        lokasi: req.body.lokasi,
        tanggal: req.body.tanggal,
        deskripsi: req.body.deskripsi,
        gambar: req.body.gambar,
        status: req.body.status
    }

    let sql = 'UPDATE konser SET ? WHERE id_konser = ?'

    conn.query(sql, [data, id], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal mengubah data konser'
            })
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: false,
                message: 'Data konser tidak ditemukan atau tidak ada perubahan'
            })
        }

        res.json({
            status: true,
            message: 'Data konser berhasil diubah'
        })
    })
}

// Menghapus data konser
const deleteKonser = (req, res) => {
    let id = req.params.id
    let sql = 'DELETE FROM konser WHERE id_konser = ?'

    conn.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal menghapus konser'
            })
        }

        res.json({
            status: true,
            message: 'Konser berhasil dihapus'
        })
    })
}

module.exports = {
    getAllKonser,
    getKonserById,
    insertKonser,
    updateKonser,
    deleteKonser
}