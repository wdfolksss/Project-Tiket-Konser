
module.exports = (req, res, next) => {
    const { id_konser, nama_kategori, harga, stok } = req.body

    if (!id_konser || !nama_kategori || harga === undefined || stok === undefined) {
        return res.status(400).json({
            status: false,
            message: 'ID konser, nama kategori, harga, dan stok wajib diisi'
        })
    }

    if (Number(harga) <= 0 || Number(stok) < 0 ||
        !Number.isFinite(Number(harga)) ||
        !Number.isInteger(Number(stok))) {
        return res.status(400).json({
            status: false,
            message: 'Harga harus lebih dari 0 dan stok harus berupa bilangan bulat minimal 0'
        })
    }

    next()
}
