const express = require('express')
const route = express.Router()

const konser = require('../controller/konser_controller')

// ROUTER KONSER
route.get('/konser', konser.getAllKonser)
route.get('/konser/:id', konser.getKonserById)
route.post('/konser', konser.insertKonser)
route.put('/konser/:id', konser.updateKonser)
route.delete('/konser/:id', konser.deleteKonser)

module.exports = route

