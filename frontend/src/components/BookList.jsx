import BookCard from "./BookCard";

export default function BookList({
  books,
  loading,
  onEdit,
  onDelete,
  onQuickStatus,
  onOpenAdd,
}) {
  if (loading) {
    return (
      <div className="state-box" role="status">
        <div className="spinner" aria-hidden="true" />
        <p>Memuat koleksi buku dari MongoDB Atlas...</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="state-box empty-state">
        <div className="empty-badge" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          </svg>
        </div>
        <h3>Belum ada buku yang sesuai</h3>
        <p>
          Tambahkan buku baru ke koleksi PustakaKu atau reset filter pencarian
          untuk melihat seluruh daftar buku.
        </p>
        <button type="button" className="btn btn-primary" onClick={onOpenAdd}>
          + Tambah Buku Pertama
        </button>
      </div>
    );
  }

  return (
    <section className="book-grid" aria-label="Katalog koleksi buku">
      {books.map((book) => (
        <BookCard
          key={book._id}
          book={book}
          onEdit={onEdit}
          onDelete={onDelete}
          onQuickStatus={onQuickStatus}
        />
      ))}
    </section>
  );
}
