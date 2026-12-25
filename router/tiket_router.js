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
const role = require('../middleware/role')

// ROUTER LOGIN
route.post('/login', login.login)
route.post('/logout', auth, login.logout)

// ROUTER KONSER
route.get('/konser', konser.getAllKonser)
route.get('/konser/:id', konser.getKonserById)
route.post('/konser', auth, role('admin'), konser.insertKonser)
route.put('/konser/:id', auth, role('admin'), konser.updateKonser)
route.delete('/konser/:id', auth, role('admin'), konser.deleteKonser)

// ROUTER KATEGORI TIKET
route.get('/kategori-tiket/:id_konser', kategori.getKategori)
route.post('/kategori-tiket', auth, role('admin'), validasiKategori, kategori.insertKategori)
route.put('/kategori-tiket/:id', auth, role('admin'), kategori.updateKategori)
route.delete('/kategori-tiket/:id', auth, role('admin'), kategori.deleteKategori)

// ROUTER PEMESANAN
route.get('/pemesanan/user', auth, role('user'), pemesanan.getPemesananUser)
route.get('/pemesanan/:id', auth, role('user'), pemesanan.getDetailPemesanan)
route.post('/pemesanan', auth, role('user'), pemesanan.insertPemesanan)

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

