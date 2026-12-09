const express = require('express')
const app = express()
const tiketRouter = require('./router/tiket_konser_router')

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
    res.send('Selamat datang di API Consera')
})

app.use('/api', tiketRouter)

app.listen(3000, () => {
    console.log('Server berjalan di http://localhost:3000')
})