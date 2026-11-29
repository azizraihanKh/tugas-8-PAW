# Toko Online

Aplikasi web toko online sederhana yang dibangun menggunakan React. Aplikasi ini mengambil data produk dari Fake Store API dan menyediakan fitur pencarian, filter kategori, sorting, pagination, favorit, keranjang belanja, serta checkout.

Proyek ini dibuat untuk memenuhi tugas mata kuliah **Pemrograman Aplikasi Web (PAW)** dengan materi React Routing, State Management, Data Fetching, dan Application Architecture.

## Teknologi yang Digunakan

- React
- Vite
- JavaScript
- React Router DOM
- Context API
- CSS
- Fake Store API

## Fitur Aplikasi

- **Katalog Produk** — Menampilkan daftar produk dari API.
- **Pencarian Produk** — Mencari produk berdasarkan nama.
- **Filter Kategori** — Menyaring produk berdasarkan kategori.
- **Sorting** — Mengurutkan produk berdasarkan harga dan nama.
- **Pagination** — Membagi daftar produk ke beberapa halaman.
- **Detail Produk** — Menampilkan informasi produk berdasarkan ID.
- **Favorit** — Menambahkan dan menghapus produk dari daftar favorit.
- **Keranjang Belanja** — Menambahkan produk, mengubah jumlah, dan menghapus produk.
- **Checkout** — Mengisi formulir pemesanan dengan validasi input.
- **Riwayat Pesanan** — Menampilkan detail pesanan setelah checkout.

## API

Aplikasi menggunakan [Fake Store API](https://fakestoreapi.com/) sebagai sumber data produk.

Data yang digunakan meliputi:
- Daftar produk
- Detail produk
- Kategori produk

## Struktur Folder

```text
src/
├── assets/
├── components/
├── context/
├── hooks/
├── layouts/
├── pages/
├── services/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Menjalankan Proyek

Pastikan Node.js sudah terpasang di komputer.

1. Clone repository:

```bash
git clone https://github.com/azizraihanKh/tugas-8-PAW.git
```

2. Masuk ke folder proyek:

```bash
cd tugas-8-PAW
```

3. Install dependencies:

```bash
npm install
```

4. Jalankan aplikasi:

```bash
npm run dev
```

5. Buka alamat lokal yang ditampilkan oleh Vite di terminal.

## Konsep React yang Diterapkan

- **React Router:** Mengatur navigasi, nested route, dan dynamic route.
- **Local State:** Mengelola kondisi komponen seperti menu navigasi.
- **Context API:** Mengelola state global untuk favorit, keranjang, dan pesanan.
- **Server State:** Mengelola data produk yang diperoleh dari API.
- **URL State:** Menyimpan parameter pencarian, filter, sorting, dan pagination pada URL.
- **Form State:** Mengelola input dan validasi formulir checkout.
- **Custom Hook:** Menggunakan `useProducts` untuk mengelola pengambilan data produk.

## Identitas Proyek

- **Nama:** Raihan Khoirul Aziz
- **Program Studi:** Teknik Informatika
- **Mata Kuliah:** Pemrograman Aplikasi Web (PAW)
- **Tahun:** 2026