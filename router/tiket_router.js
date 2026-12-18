const express = require('express')
const route = express.Router()

const login = require('../controller/login_controller')
const konser = require('../controller/konser_controller')
const kategori = require('../controller/kategori_controller')
const pemesanan = require('../controller/pemesanan_controller')
const pembayaran = require('../controller/pembayaran_controller')
const etiket = require('../controller/etiket_controller')
const validasiKategori = require('../middleware/validasi_kategori')
const auth = require('../middleware/auth')

// ROUTER LOGIN
route.post('/login', login.login)

// ROUTER KONSER
route.get('/konser', konser.getAllKonser)
route.get('/konser/:id', konser.getKonserById)
route.post('/konser', konser.insertKonser)
route.put('/konser/:id', konser.updateKonser)
route.delete('/konser/:id', konser.deleteKonser)

// ROUTER KATEGORI TIKET
route.get('/kategori-tiket/:id_konser', kategori.getKategori)
// route.post('/kategori-tiket', kategori.insertKategori)
route.post('/kategori-tiket', validasiKategori, kategori.insertKategori)
route.put('/kategori-tiket/:id', kategori.updateKategori)
// route.delete('/kategori-tiket/:id', kategori.deleteKategori)

// ROUTER PEMESANAN
route.get('/pemesanan/user/:id_user', pemesanan.getPemesananUser)
route.get('/pemesanan/:id', pemesanan.getDetailPemesanan)
route.post('/pemesanan', pemesanan.insertPemesanan)

// ROUTER PEMBAYARAN
route.get('/pembayaran', pembayaran.getPembayaran)
route.post('/pembayaran', pembayaran.insertPembayaran)

// ROUTER E-TIKET
route.post('/e-tiket/generate/:id_pemesanan', etiket.generateETiket)
route.get('/e-tiket/:id_pemesanan', etiket.getETiket)

// ROUTER KONSER (auth)
route.delete('/konser/:id', auth, konser.deleteKonser)

// ROUTER KATEGORI TIKET (auth)
route.delete('/kategori-tiket/:id', auth, kategori.deleteKategori)
module.exports = route

