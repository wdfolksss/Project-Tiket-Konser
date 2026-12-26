# 🎟️ Consera – Sistem Pemesanan Tiket Konser

Consera merupakan proyek pengembangan sistem pemesanan tiket konser berbasis website yang dirancang untuk memudahkan pengguna dalam mencari konser, memilih kategori tiket, melakukan pemesanan, dan mendapatkan e-tiket secara digital.
Proyek ini dikembangkan dengan konsep pemisahan frontend dan backend menggunakan REST API. Backend menangani proses bisnis dan pengelolaan data, sedangkan frontend direncanakan menggunakan teknologi web modern dengan tampilan yang responsif dan mudah digunakan.

## ✨ Fitur Utama

### 1. Manajemen Konser
- Menampilkan seluruh data konser.
- Menampilkan detail konser.
- Menambahkan data konser.
- Mengubah data konser.
- Menghapus data konser.

### 2. Manajemen Kategori Tiket
- Menampilkan kategori tiket.
- Menambahkan kategori tiket.
- Mengubah kategori tiket.
- Menghapus kategori tiket.
- Mengelola harga dan stok tiket.

### 3. Autentikasi dan Hak Akses
- Login admin dan pengguna.
- Autentikasi menggunakan JSON Web Token (JWT).
- Pembatasan akses berdasarkan role pengguna.

### 4. Pemesanan Tiket
- Membuat pesanan tiket konser.
- Melihat riwayat pemesanan.
- Melihat detail pemesanan.
- Validasi ketersediaan stok tiket.
- Pengurangan stok secara otomatis.

### 5. Pembayaran
- Memproses pembayaran pesanan.
- Menyimpan metode dan jumlah pembayaran.
- Memperbarui status pembayaran.
- Mencegah pembayaran ganda.

### 6. E-Tiket
- Membuat e-tiket setelah pembayaran berhasil.
- Menghasilkan kode tiket unik.
- Menampilkan informasi e-tiket.
- Mencegah pembuatan e-tiket ganda.

## 🛠️ Teknologi yang Digunakan

- **Node.js** – Runtime JavaScript.
- **Express.js** – Framework backend untuk REST API.
- **MySQL** – Database relasional.
- **JSON Web Token (JWT)** – Autentikasi pengguna.
- **Bcrypt** – Pengolahan password.
- **Crypto** – Pembuatan kode tiket unik.
- **Postman** – Pengujian API.
- **phpMyAdmin** – Pengelolaan database.

## ⚙️ Instalasi dan Menjalankan Proyek

### 1. Clone Repository

```bash
git clone https://github.com/wdfolksss/Project-Tiket-Konser.git
```

### 2. Masuk ke Folder Proyek

```bash
cd Project-Tiket-Konser
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Konfigurasi Database

- Jalankan MySQL melalui XAMPP.
- Buka phpMyAdmin.
- Buat database dengan nama `tiket_konser`.
- Import atau jalankan file SQL database proyek.
- Sesuaikan konfigurasi koneksi database pada `config/connection.js`.

### 5. Jalankan Server

```bash
node server.js
```

Jika berhasil, server akan berjalan pada:

```text
http://localhost:3000
```

## 🧪 Pengujian API

Pengujian endpoint dilakukan menggunakan Postman, meliputi:

- Pengujian CRUD konser.
- Pengujian CRUD kategori tiket.
- Pengujian login dan autentikasi.
- Pengujian pemesanan dan validasi stok.
- Pengujian pembayaran.
- Pengujian pembuatan dan akses e-tiket.
- Pengujian hak akses pengguna.

## 👩‍💻 Pengembang

**Consera – Sistem Pemesanan Tiket Konser**

Dikembangkan sebagai projek mata kuliah Pemrograman Berbasis Platform.
---

<p align="center">
  🎶 <b>Consera</b> – Your Concert Ticket, Made Easy.
</p>