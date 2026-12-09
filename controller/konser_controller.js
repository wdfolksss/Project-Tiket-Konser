const express = require('express')
const router = express.Router()
const conn = require('../config/connection')

// Menampilkan semua data konser
router.get('/konser', (req, res) => {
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
})

// Menampilkan detail konser berdasarkan ID
router.get('/konser/:id', (req, res) => {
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
})

// Menambahkan data konser
router.post('/konser', (req, res) => {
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
})

// Mengubah data konser
router.put('/konser/:id', (req, res) => {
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

        res.json({
            status: true,
            message: 'Data konser berhasil diubah'
        })
    })
})

// Menghapus data konser
router.delete('/konser/:id', (req, res) => {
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
})

module.exports = router