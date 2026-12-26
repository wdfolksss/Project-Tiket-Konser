
const conn = require('../config/connection')

// Menampilkan semua data pembayaran
const getPembayaran = (req, res) => {
    let sql = `SELECT pembayaran.*,
    pemesanan.kode_pemesanan,
    pemesanan.id_user,
    pemesanan.total_harga
    
    FROM pembayaran
    JOIN pemesanan
    ON pembayaran.id_pemesanan = pemesanan.id_pemesanan
    ORDER BY pembayaran.tanggal_bayar DESC`

    conn.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal mengambil data pembayaran'
            })
        }

        res.json({
            status: true,
            message: 'Data pembayaran berhasil ditampilkan',
            data: result
        })
    })
}

// Melakukan simulasi pembayaran

const insertPembayaran = (req, res) => {
    let id_pemesanan = req.body.id_pemesanan
    let metode = req.body.metode

    if (!id_pemesanan || !metode) {
        return res.status(400).json({
            status: false,
            message: 'ID pemesanan dan metode pembayaran wajib diisi'
        })
    }

    conn.beginTransaction((err) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal memulai transaksi pembayaran'
            })
        }

        let sql = `SELECT * FROM pemesanan
        WHERE id_pemesanan = ? AND id_user = ?
        FOR UPDATE`

        conn.query(sql, [id_pemesanan, req.user.id_user], (err, result) => {
            if (err) {
                return conn.rollback(() => {
                    res.status(500).json({
                        status: false,
                        message: 'Gagal mengambil data pemesanan'
                    })
                })
            }

            if (result.length === 0) {
                return conn.rollback(() => {
                    res.status(404).json({
                        status: false,
                        message: 'Pemesanan tidak ditemukan'
                    })
                })
            }

            let pemesanan = result[0]

            if (pemesanan.status === 'berhasil') {
                return conn.rollback(() => {
                    res.status(400).json({
                        status: false,
                        message: 'Pemesanan berhasil dibayar'
                    })
                })
            }

            let sqlPembayaran = `INSERT INTO pembayaran
            (id_pemesanan, metode, jumlah_bayar, status, tanggal_bayar)
            VALUES (?, ?, ?, ?, NOW())`

            conn.query(
                sqlPembayaran,
                [id_pemesanan, metode, pemesanan.total_harga, 'berhasil'],
                (err, hasil) => {
                    if (err) {
                        return conn.rollback(() => {
                            res.status(500).json({
                                status: false,
                                message: 'Gagal menyimpan pembayaran'
                            })
                        })
                    }

                    let sqlUpdate = `UPDATE pemesanan
                    SET status = ?
                    WHERE id_pemesanan = ?`

                    conn.query(sqlUpdate, ['berhasil', id_pemesanan], (err) => {
                        if (err) {
                            return conn.rollback(() => {
                                res.status(500).json({
                                    status: false,
                                    message: 'Gagal memperbarui status pemesanan'
                                })
                            })
                        }

                        conn.commit((err) => {
                            if (err) {
                                return conn.rollback(() => {
                                    res.status(500).json({
                                        status: false,
                                        message: 'Gagal menyelesaikan pembayaran'
                                    })
                                })
                            }

                            res.json({
                                status: true,
                                message: 'Pembayaran berhasil',
                                data: {
                                    id_pembayaran: hasil.insertId,
                                    id_pemesanan: id_pemesanan,
                                    jumlah_bayar: pemesanan.total_harga,
                                    metode: metode,
                                    status: 'berhasil'
                                }
                            })
                        })
                    })
                }
            )
        })
    })
}


module.exports = {
    getPembayaran,
    insertPembayaran
}
