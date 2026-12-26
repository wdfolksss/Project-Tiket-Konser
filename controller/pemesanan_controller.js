const conn = require('../config/connection')

// Menampilkan riwayat pemesanan pengguna
const getPemesananUser = (req, res) => {
    let id = req.user.id_user

    let sql = `SELECT pemesanan.*, 
               detail_pemesanan.id_detail,
               detail_pemesanan.id_kategori,
               kategori_tiket.nama_kategori,
               konser.nama_konser,
               detail_pemesanan.jumlah,
               detail_pemesanan.harga_satuan,
               detail_pemesanan.subtotal
        FROM pemesanan
        LEFT JOIN detail_pemesanan 
            ON pemesanan.id_pemesanan = detail_pemesanan.id_pemesanan
        LEFT JOIN kategori_tiket 
            ON detail_pemesanan.id_kategori = kategori_tiket.id_kategori
        LEFT JOIN konser 
            ON kategori_tiket.id_konser = konser.id_konser
        WHERE pemesanan.id_user = ?
        ORDER BY pemesanan.created_at DESC`

    conn.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal mengambil riwayat pemesanan'
            })
        }

        res.json({
            status: true,
            message: 'Riwayat pemesanan berhasil ditampilkan',
            data: result
        })
    })
}

// Menampilkan detail pemesanan
const getDetailPemesanan = (req, res) => {
    let id = req.params.id

    let sql = `SELECT pemesanan.*,
               users.nama,
               users.email,
               detail_pemesanan.id_detail,
               detail_pemesanan.id_kategori,
               kategori_tiket.nama_kategori,
               konser.nama_konser,
               detail_pemesanan.jumlah,
               detail_pemesanan.harga_satuan,
               detail_pemesanan.subtotal
        FROM pemesanan
        JOIN users ON pemesanan.id_user = users.id_user
        LEFT JOIN detail_pemesanan 
            ON pemesanan.id_pemesanan = detail_pemesanan.id_pemesanan
        LEFT JOIN kategori_tiket 
            ON detail_pemesanan.id_kategori = kategori_tiket.id_kategori
        LEFT JOIN konser 
            ON kategori_tiket.id_konser = konser.id_konser
        WHERE pemesanan.id_pemesanan = ? AND pemesanan.id_user = ?`

    conn.query(sql, [id, req.user.id_user], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal mengambil detail pemesanan'
            })
        }

        if (result.length === 0) {
            return res.status(404).json({
                status: false,
                message: 'Pemesanan tidak ditemukan'
            })
        }

        res.json({
            status: true,
            message: 'Detail pemesanan berhasil ditampilkan',
            data: result
        })
    })
}

// Membuat pemesanan tiket
const insertPemesanan = (req, res) => {
    let id_user = req.user.id_user
    let items = req.body.items

    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
            status: false,
            message: 'ID pengguna dan daftar tiket wajib diisi'
        })
    }

    for (let item of items) {
        if (!item.id_kategori || !Number.isInteger(Number(item.jumlah)) || Number(item.jumlah) < 1) {
            return res.status(400).json({
                status: false,
                message: 'Kategori tiket dan jumlah harus diisi dengan benar'
            })
        }
    }

    conn.beginTransaction((err) => {
        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Gagal memulai transaksi'
            })
        }

        let kategoriIds = items.map(item => item.id_kategori)

        let sqlKategori = `SELECT * FROM kategori_tiket 
        WHERE id_kategori IN (?) FOR UPDATE`

        conn.query(sqlKategori, [kategoriIds], (err, kategori) => {
            if (err) {
                return conn.rollback(() => {
                    res.status(500).json({
                        status: false,
                        message: 'Gagal mengambil data kategori tiket'
                    })
                })
            }

            let total_harga = 0
            let detail = []

            for (let item of items) {
                let dataKategori = kategori.find(
                    k => k.id_kategori == item.id_kategori
                )

                if (!dataKategori) {
                    return conn.rollback(() => {
                        res.status(404).json({
                            status: false,
                            message: 'Kategori tiket tidak ditemukan'
                        })
                    })
                }

                let jumlah = Number(item.jumlah)

                if (jumlah > dataKategori.stok) {
                    return conn.rollback(() => {
                        res.status(400).json({
                            status: false,
                            message: 'Stok tiket tidak mencukupi untuk ' + dataKategori.nama_kategori
                        })
                    })
                }

                let subtotal = Number(dataKategori.harga) * jumlah

                total_harga += subtotal

                detail.push({
                    id_kategori: dataKategori.id_kategori,
                    jumlah: jumlah,
                    harga_satuan: dataKategori.harga,
                    subtotal: subtotal
                })
            }

            let kode_pemesanan = 'PSN-' + Date.now()

            let sqlPemesanan = `INSERT INTO pemesanan
            (kode_pemesanan, id_user, total_harga)VALUES (?, ?, ?)`

            conn.query(
                sqlPemesanan,
                [kode_pemesanan, id_user, total_harga],
                (err, hasil) => {
                    if (err) {
                        return conn.rollback(() => {
                            res.status(500).json({
                                status: false,
                                message: 'Gagal membuat pemesanan'
                            })
                        })
                    }

                    let id_pemesanan = hasil.insertId
                    let index = 0

                    const simpanDetail = () => {
                        if (index >= detail.length) {
                            return conn.commit((err) => {
                                if (err) {
                                    return conn.rollback(() => {
                                        res.status(500).json({
                                            status: false,
                                            message: 'Gagal menyimpan pemesanan'
                                        })
                                    })
                                }

                                res.json({
                                    status: true,
                                    message: 'Pemesanan berhasil dibuat',
                                    data: {
                                        id_pemesanan: id_pemesanan,
                                        kode_pemesanan: kode_pemesanan,
                                        total_harga: total_harga,
                                        detail: detail
                                    }
                                })
                            })
                        }

                        let item = detail[index]

                        let sqlDetail = `INSERT INTO detail_pemesanan
                        (id_pemesanan, id_kategori, jumlah, harga_satuan, subtotal) VALUES (?, ?, ?, ?, ?)`

                        conn.query(
                            sqlDetail,
                            [
                                id_pemesanan,
                                item.id_kategori,
                                item.jumlah,
                                item.harga_satuan,
                                item.subtotal
                            ],
                            (err) => {
                                if (err) {
                                    return conn.rollback(() => {
                                        res.status(500).json({
                                            status: false,
                                            message: 'Gagal menyimpan detail pemesanan'
                                        })
                                    })
                                }

                                let sqlStok = `
                                    UPDATE kategori_tiket
                                    SET stok = stok - ?
                                    WHERE id_kategori = ?
                                `

                                conn.query(
                                    sqlStok,
                                    [item.jumlah, item.id_kategori],
                                    (err) => {
                                        if (err) {
                                            return conn.rollback(() => {
                                                res.status(500).json({
                                                    status: false,
                                                    message: 'Gagal memperbarui stok tiket'
                                                })
                                            })
                                        }

                                        index++
                                        simpanDetail()
                                    }
                                )
                            }
                        )
                    }

                    simpanDetail()
                }
            )
        })
    })
}

module.exports = {
    getPemesananUser,
    getDetailPemesanan,
    insertPemesanan
}
