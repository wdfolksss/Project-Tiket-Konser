const conn = require('../config/connection')
const crypto = require('crypto')

// Membuat e-tiket setelah pembayaran berhasil
const generateETiket = (req, res) => {
    let id_pemesanan = req.params.id_pemesanan

    let sql = `SELECT * FROM pemesanan
    WHERE id_pemesanan = ? AND id_user = ?`

    conn.query(sql, [id_pemesanan, req.user.id_user], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal mengambil data pemesanan'
            })
        }

        if (result.length === 0) {
            return res.status(404).json({
                status: false,
                message: 'Pemesanan tidak ditemukan'
            })
        }

        if (result[0].status !== 'berhasil') {
            return res.status(400).json({
                status: false,
                message: 'Pemesanan belum dibayar'
            })
        }

        let sqlDetail = 
        `SELECT * FROM detail_pemesanan
        WHERE id_pemesanan = ?`

        conn.query(sqlDetail, [id_pemesanan], (err, detail) => {
            if (err) {
                return res.status(500).json({
                    status: false,
                    message: 'Gagal mengambil detail pemesanan'
                })
            }

            if (detail.length === 0) {
                return res.status(404).json({
                    status: false,
                    message: 'Detail pemesanan tidak ditemukan'
                })
            }

            let sqlCek = 
            `SELECT e_tiket.id_tiket
                FROM e_tiket
                JOIN detail_pemesanan
                    ON e_tiket.id_detail = detail_pemesanan.id_detail
                WHERE detail_pemesanan.id_pemesanan = ?`

            conn.query(sqlCek, [id_pemesanan], (err, tiketAda) => {
                if (err) {
                    return res.status(500).json({
                        status: false,
                        message: 'Gagal memeriksa e-tiket'
                    })
                }

                if (tiketAda.length > 0) {
                    return res.status(400).json({
                        status: false,
                        message: 'E-tiket untuk pemesanan ini sudah dibuat'
                    })
                }

                conn.beginTransaction((err) => {
                    if (err) {
                        return res.status(500).json({
                            status: false,
                            message: 'Gagal memulai pembuatan e-tiket'
                        })
                    }

                    let daftarTiket = []
                    let indexDetail = 0

                    const simpanTiket = () => {
                        if (indexDetail >= detail.length) {
                            return conn.commit((err) => {
                                if (err) {
                                    return conn.rollback(() => {
                                        res.status(500).json({
                                            status: false,
                                            message: 'Gagal menyimpan e-tiket'
                                        })
                                    })
                                }

                                res.json({
                                    status: true,
                                    message: 'E-tiket berhasil dibuat',
                                    data: daftarTiket
                                })
                            })
                        }

                        let item = detail[indexDetail]
                        let jumlah = Number(item.jumlah)
                        let indexTiket = 0

                        const simpanPerTiket = () => {
                            if (indexTiket >= jumlah) {
                                indexDetail++
                                return simpanTiket()
                            }

                            let kode_tiket = 'TKT-' +
                                crypto.randomBytes(5).toString('hex').toUpperCase()

                            let sqlInsert = `INSERT INTO e_tiket
                            (id_detail, kode_tiket, status)
                            VALUES (?, ?, ?)`

                            conn.query(
                                sqlInsert,
                                [item.id_detail, kode_tiket, 'aktif'],
                                (err, hasil) => {
                                    if (err) {
                                        return conn.rollback(() => {
                                            res.status(500).json({
                                                status: false,
                                                message: 'Gagal membuat e-tiket'
                                            })
                                        })
                                    }

                                    daftarTiket.push({
                                        id_tiket: hasil.insertId,
                                        id_detail: item.id_detail,
                                        kode_tiket: kode_tiket,
                                        status: 'aktif'
                                    })

                                    indexTiket++
                                    simpanPerTiket()
                                }
                            )
                        }

                        simpanPerTiket()
                    }

                    simpanTiket()
                })
            })
        })
    })
}

// Menampilkan e-tiket berdasarkan pemesanan
const getETiket = (req, res) => {
    let id = req.params.id_pemesanan

    let sql = 
    `SELECT e_tiket.*,
               pemesanan.kode_pemesanan,
               kategori_tiket.nama_kategori,
               konser.nama_konser,
               konser.artis,
               konser.lokasi,
               konser.tanggal
        FROM e_tiket
        JOIN detail_pemesanan
            ON e_tiket.id_detail = detail_pemesanan.id_detail
        JOIN pemesanan
            ON detail_pemesanan.id_pemesanan = pemesanan.id_pemesanan
        JOIN kategori_tiket
            ON detail_pemesanan.id_kategori = kategori_tiket.id_kategori
        JOIN konser
            ON kategori_tiket.id_konser = konser.id_konser
        WHERE pemesanan.id_pemesanan = ?
        AND pemesanan.id_user = ?`

    conn.query(sql, [id, req.user.id_user], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal mengambil data e-tiket'
            })
        }

        if (result.length === 0) {
             return res.status(404).json({
                status: false,
                message: 'E-tiket tidak ditemukan'
            })
        }

        res.json({
            status: true,
            message: 'Data e-tiket berhasil ditampilkan',
            data: result
        })
    })
}

module.exports = {
    generateETiket,
    getETiket
}
