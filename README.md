# PustakaKu — Proyek Web Full-Stack (UTS Pertemuan 8)

Proyek **Ujian Tengah Semester (UTS)** mata kuliah Pemrograman Berbasis Platform (Program Studi S1 Teknik Informatika, Fakultas Teknik, Universitas Muhammadiyah Cirebon).

- **Nama:** Fatihatul Ikrimah
- **NIM:** 240511136
- **Kelas:** TI24D

## Fitur Utama
- **Create, Read, Update, Delete (4 operasi CRUD lengkap)** koleksi buku tersimpan permanen di MongoDB Atlas (`pbp_uts_db`).
- Dashboard ringkasan progres membaca (4 kartu KPI + *progress bar*).
- Tab kategori, pencarian judul/penulis *case-insensitive*, dan filter status baca.
- 5 komponen React modular (`Navbar`, `BookForm` modal, `BookFilter`, `BookList`, `BookCard` dengan gambar sampul buku asli) + layanan `fetch` (`src/services/bookApi.js`).
- Tata letak responsif *mobile-first* (1 kolom Mobile `375px`, 2 kolom Tablet `640px+`, 3 kolom Desktop `1024px+`).

## Cara Install & Menjalankan

### 1. Backend (`Express + MongoDB`)
Salin `backend/.env.example` menjadi `backend/.env`, isi `MONGODB_URI`, lalu jalankan:
```bash
cd backend
npm install
npm run dev
```
Backend berjalan di `http://localhost:5000`.

### 2. Frontend (`React + Vite`)
```bash
cd frontend
npm install
npm run dev
```
Buka `http://localhost:5173`.
