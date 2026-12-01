import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import BookForm from "./components/BookForm";
import BookFilter from "./components/BookFilter";
import BookList from "./components/BookList";
import {
  fetchBooks,
  createBook,
  updateBook,
  deleteBook,
} from "./services/bookApi";

export default function App() {
  const [books, setBooks] = useState([]);
  const [allBooksCount, setAllBooksCount] = useState({ total: 0, reading: 0, done: 0 });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [search, setSearch] = useState("");
  const [kategori, setKategori] = useState("Semua");
  const [status, setStatus] = useState("Semua");

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 3200);
  };

  const loadBooks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchBooks({ search, kategori, status });
      const data = res.data || [];
      setBooks(data);

      if (search.trim() === "" && kategori === "Semua" && status === "Semua") {
        setAllBooksCount({
          total: data.length,
          reading: data.filter((b) => b.status === "Sedang Dibaca").length,
          done: data.filter((b) => b.status === "Selesai").length,
        });
      }
    } catch (err) {
      setError(
        err.message ||
          "Gagal terhubung ke server API. Pastikan backend Express berjalan."
      );
    } finally {
      setLoading(false);
    }
  }, [search, kategori, status]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadBooks();
    }, 180);
    return () => clearTimeout(timer);
  }, [loadBooks]);

  const handleOpenAdd = () => {
    setEditingBook(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (book) => {
    setEditingBook(book);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBook(null);
  };

  const handleFormSubmit = async (bookData) => {
    setSubmitting(true);
    setError("");
    try {
      if (editingBook) {
        await updateBook(editingBook._id, bookData);
        showToast(`"${bookData.judul}" berhasil diperbarui.`);
      } else {
        await createBook(bookData);
        showToast(`"${bookData.judul}" ditambahkan ke koleksi.`);
      }
      await loadBooks();
      return true;
    } catch (err) {
      setError(err.message || "Gagal menyimpan data buku.");
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickStatus = async (book, newStatus) => {
    setError("");
    try {
      await updateBook(book._id, { status: newStatus });
      showToast(`Status "${book.judul}" diubah ke ${newStatus}.`);
      await loadBooks();
    } catch (err) {
      setError(err.message || "Gagal mengubah status buku.");
    }
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await deleteBook(id);
      showToast("Buku berhasil dihapus dari koleksi.");
      await loadBooks();
    } catch (err) {
      setError(err.message || "Gagal menghapus buku.");
    }
  };

  const handleResetFilters = () => {
    setSearch("");
    setKategori("Semua");
    setStatus("Semua");
  };

  const progressPct =
    allBooksCount.total > 0
      ? Math.round((allBooksCount.done / allBooksCount.total) * 100)
      : 0;

  return (
    <div className="app-shell">
      <Navbar onOpenAdd={handleOpenAdd} />

      <main className="container page-content">
        <section className="hero-dashboard" aria-label="Ringkasan perpustakaan">
          <div className="hero-copy">
            <span className="hero-eyebrow">Katalog Bacaan Pribadi</span>
            <h1>Kelola Koleksi &amp; Progres Membaca Anda</h1>
            <p>
              Catat buku favorit, pantau status bacaan secara real-time, dan
              simpan seluruh koleksi Anda secara aman di MongoDB Atlas.
            </p>
          </div>

          <div className="kpi-grid">
            <div className="kpi-card">
              <span className="kpi-label">Total Koleksi</span>
              <strong className="kpi-value">{allBooksCount.total}</strong>
              <span className="kpi-sub">judul tersimpan</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Sedang Dibaca</span>
              <strong className="kpi-value kpi-amber">{allBooksCount.reading}</strong>
              <span className="kpi-sub">dalam progres</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Selesai Dibaca</span>
              <strong className="kpi-value kpi-green">{allBooksCount.done}</strong>
              <span className="kpi-sub">tuntas dibaca</span>
            </div>
            <div className="kpi-card kpi-progress">
              <div className="kpi-progress-top">
                <span className="kpi-label">Target Selesai</span>
                <strong className="kpi-pct">{progressPct}%</strong>
              </div>
              <div className="progress-track" aria-hidden="true">
                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
              <span className="kpi-sub">
                {allBooksCount.done} dari {allBooksCount.total} buku selesai
              </span>
            </div>
          </div>
        </section>

        {toast && (
          <div className="alert alert-success" role="status">
            <span>{toast}</span>
          </div>
        )}

        {error && (
          <div className="alert alert-error" role="alert">
            <span>{error}</span>
            <button type="button" className="btn btn-outline btn-sm" onClick={loadBooks}>
              Coba Lagi
            </button>
          </div>
        )}

        <BookFilter
          search={search}
          kategori={kategori}
          status={status}
          totalShown={books.length}
          onSearchChange={setSearch}
          onKategoriChange={setKategori}
          onStatusChange={setStatus}
          onReset={handleResetFilters}
        />

        <BookList
          books={books}
          loading={loading}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
          onQuickStatus={handleQuickStatus}
          onOpenAdd={handleOpenAdd}
        />
      </main>

      <BookForm
        isOpen={isModalOpen}
        editingBook={editingBook}
        onSubmit={handleFormSubmit}
        onClose={handleCloseModal}
        submitting={submitting}
      />

      <footer className="footer">
        <div className="container footer-inner">
          <span>&copy; 2026 <strong>PustakaKu</strong> &middot; Manajemen Koleksi Buku</span>
          <span>UTS Pemrograman Berbasis Platform &middot; React + Express + MongoDB</span>
        </div>
      </footer>
    </div>
  );
}
