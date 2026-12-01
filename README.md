# PustakaKu — Proyek Web Full-Stack (UTS Pertemuan 8)

Proyek **Ujian Tengah Semester (UTS)** mata kuliah Pemrograman Berbasis Platform (Program Studi S1 Teknik Informatika, Fakultas Teknik, Universitas Muhammadiyah Cirebon).

- **Nama:** Fatihatul Ikrimah
- **NIM:** 240511136
- **Kelas:** TI24D
- **Dosen Pengampu:** Dr. Sugiyanto, M.Kom.
- **Live Demo (GitHub Pages):** https://fatihatulikrimah41-lgtm.github.io/UTS-pertemuan-8_Fatihatul-ikrimah_240511136/

## Fitur Utama
- **Create, Read, Update, Delete (4 operasi CRUD lengkap)** koleksi buku tersimpan permanen di MongoDB Atlas (`pbp_uts_db`).
- **Dashboard 4 KPI & Progress Bar** (*Total Koleksi*, *Sedang Dibaca*, *Selesai Dibaca*, *Target Selesai %*).
- **Pencarian real-time** judul/penulis *case-insensitive*, tab filter kategori, dan filter status baca.
- **5 komponen React modular** (`Navbar`, `BookForm` modal dialog *backdrop blur*, `BookFilter`, `BookList`, `BookCard` dengan gambar sampul buku asli) + layanan `fetch` (`src/services/bookApi.js`).
- **Desain editorial responsif (*mobile-first*)** untuk mobile (`375px`), tablet (`640px+`), dan desktop (`1024px+`).
- **Auto-Deploy GitHub Pages** via GitHub Actions (`.github/workflows/deploy-pages.yml`).

## Cara Install & Menjalankan (Lokal Full-Stack)

### 1. Backend (`Express + MongoDB Atlas`)
```bash
cd backend
cp .env.example .env   # Isi MONGODB_URI MongoDB Atlas Anda
npm install
npm run dev
```
Berjalan di `http://localhost:5000`.

### 2. Frontend (`React + Vite`)
```bash
cd frontend
npm install
npm run dev
```
Buka `http://localhost:5173`.
