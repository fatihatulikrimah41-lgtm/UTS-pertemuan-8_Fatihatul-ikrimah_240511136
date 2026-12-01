const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/books";

const STORAGE_KEY = "pustakaku_books_demo_v1";
const IS_GITHUB_PAGES =
  typeof window !== "undefined" &&
  window.location.hostname.endsWith("github.io") &&
  !import.meta.env.VITE_API_URL;

const SEED_BOOKS = [
  {
    _id: "demo-1",
    judul: "Laskar Pelangi",
    penulis: "Andrea Hirata",
    tahunTerbit: 2005,
    kategori: "Fiksi",
    status: "Selesai",
    deskripsi:
      "Kisah inspiratif perjuangan anak-anak Belitung mengejar pendidikan dan mimpi di sekolah sederhana.",
    createdAt: "2026-11-30T10:00:00.000Z",
  },
  {
    _id: "demo-2",
    judul: "Atomic Habits",
    penulis: "James Clear",
    tahunTerbit: 2018,
    kategori: "Bisnis",
    status: "Sedang Dibaca",
    deskripsi:
      "Strategi membangun kebiasaan baik melalui perubahan kecil yang konsisten setiap hari.",
    createdAt: "2026-11-30T11:00:00.000Z",
  },
  {
    _id: "demo-3",
    judul: "Clean Code",
    penulis: "Robert C. Martin",
    tahunTerbit: 2008,
    kategori: "Teknologi",
    status: "Selesai",
    deskripsi:
      "Panduan praktis menulis kode yang bersih, terstruktur, dan mudah dipelihara untuk pengembang perangkat lunak.",
    createdAt: "2026-11-30T12:00:00.000Z",
  },
];

function readDemoBooks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_BOOKS));
  } catch (_) {}
  return [...SEED_BOOKS];
}

function writeDemoBooks(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (_) {}
}

async function handleResponse(response) {
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.sukses === false) {
    throw new Error(payload.pesan || `Request gagal (${response.status})`);
  }
  return payload;
}

export async function fetchBooks({ search = "", kategori = "Semua", status = "Semua" } = {}) {
  if (!IS_GITHUB_PAGES) {
    const params = new URLSearchParams();
    if (search.trim()) params.append("search", search.trim());
    if (kategori && kategori !== "Semua") params.append("kategori", kategori);
    if (status && status !== "Semua") params.append("status", status);
    const queryString = params.toString();
    const url = queryString ? `${API_URL}?${queryString}` : API_URL;
    const res = await fetch(url);
    return handleResponse(res);
  }

  let data = readDemoBooks();
  if (kategori && kategori !== "Semua") {
    data = data.filter((b) => b.kategori === kategori);
  }
  if (status && status !== "Semua") {
    data = data.filter((b) => b.status === status);
  }
  if (search.trim()) {
    const q = search.trim().toLowerCase();
    data = data.filter(
      (b) =>
        (b.judul || "").toLowerCase().includes(q) ||
        (b.penulis || "").toLowerCase().includes(q)
    );
  }
  return { sukses: true, jumlah: data.length, data };
}

export async function createBook(bookData) {
  if (!IS_GITHUB_PAGES) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookData),
    });
    return handleResponse(res);
  }

  const list = readDemoBooks();
  const created = {
    ...bookData,
    _id: `demo-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  list.unshift(created);
  writeDemoBooks(list);
  return { sukses: true, data: created };
}

export async function updateBook(id, bookData) {
  if (!IS_GITHUB_PAGES) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookData),
    });
    return handleResponse(res);
  }

  const list = readDemoBooks();
  const idx = list.findIndex((b) => b._id === id);
  if (idx === -1) throw new Error("Buku tidak ditemukan");
  list[idx] = { ...list[idx], ...bookData, updatedAt: new Date().toISOString() };
  writeDemoBooks(list);
  return { sukses: true, data: list[idx] };
}

export async function deleteBook(id) {
  if (!IS_GITHUB_PAGES) {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    return handleResponse(res);
  }

  const list = readDemoBooks().filter((b) => b._id !== id);
  writeDemoBooks(list);
  return { sukses: true, pesan: "Buku berhasil dihapus" };
}
