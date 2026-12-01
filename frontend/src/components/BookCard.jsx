import { useState } from "react";

const NEXT_STATUS = {
  "Belum Dibaca": "Sedang Dibaca",
  "Sedang Dibaca": "Selesai",
  Selesai: "Belum Dibaca",
};

const COVER_THEMES = {
  Teknologi: "cover-tech",
  Bisnis: "cover-business",
  Fiksi: "cover-fiction",
  Sains: "cover-science",
  Lainnya: "cover-other",
};

const KNOWN_BOOK_COVERS = {
  "clean code": "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg?default=false",
  "atomic habits": "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg?default=false",
  "laskar pelangi": "https://covers.openlibrary.org/b/isbn/9789793062792-L.jpg?default=false",
  "sapiens": "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg?default=false",
  "filosofi teras": "https://covers.openlibrary.org/b/isbn/9786024125189-L.jpg?default=false",
  "the pragmatic programmer": "https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg?default=false",
};

const CATEGORY_FALLBACK_IMAGES = {
  Teknologi: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=300&q=80",
  Bisnis: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=300&q=80",
  Fiksi: "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&w=300&q=80",
  Sains: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=300&q=80",
  Lainnya: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=300&q=80",
};

function resolveCoverUrl(book) {
  if (book.coverUrl && book.coverUrl.trim()) return book.coverUrl.trim();
  const key = (book.judul || "").toLowerCase().trim();
  if (KNOWN_BOOK_COVERS[key]) return KNOWN_BOOK_COVERS[key];
  return CATEGORY_FALLBACK_IMAGES[book.kategori] || CATEGORY_FALLBACK_IMAGES.Lainnya;
}

function getStatusClass(status) {
  if (status === "Selesai") return "status-done";
  if (status === "Sedang Dibaca") return "status-reading";
  return "status-unread";
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function BookCard({ book, onEdit, onDelete, onQuickStatus }) {
  const [imgFailed, setImgFailed] = useState(false);
  const nextStatus = NEXT_STATUS[book.status] || "Sedang Dibaca";
  const coverClass = COVER_THEMES[book.kategori] || "cover-other";
  const addedDate = formatDate(book.createdAt);
  const coverSrc = resolveCoverUrl(book);

  const handleDeleteClick = () => {
    if (window.confirm(`Hapus buku "${book.judul}" dari koleksi PustakaKu?`)) {
      onDelete(book._id);
    }
  };

  return (
    <article className="book-card">
      <div className="book-card-body">
        <div className={`book-cover ${coverClass} ${!imgFailed ? "book-cover-photo" : ""}`}>
          {!imgFailed ? (
            <>
              <img
                src={coverSrc}
                alt={`Sampul buku ${book.judul}`}
                className="book-cover-img"
                loading="lazy"
                onError={() => setImgFailed(true)}
              />
              <div className="cover-spine" aria-hidden="true" />
            </>
          ) : (
            <>
              <div className="cover-spine" aria-hidden="true" />
              <div className="cover-content">
                <span className="cover-cat">{book.kategori}</span>
                <span className="cover-title">{book.judul}</span>
                <span className="cover-author">{book.penulis}</span>
              </div>
              <span className="cover-year">{book.tahunTerbit}</span>
            </>
          )}
        </div>

        <div className="book-info">
          <div className="book-badges">
            <span className="cat-label">{book.kategori}</span>
            <span className={`status-badge ${getStatusClass(book.status)}`}>
              <span className="status-dot" />
              {book.status}
            </span>
          </div>

          <h3 className="book-title">{book.judul}</h3>
          <p className="book-author">
            {book.penulis} <span className="sep">&middot;</span> {book.tahunTerbit}
          </p>

          <p className="book-desc">
            {book.deskripsi || "Belum ada catatan atau ringkasan untuk buku ini."}
          </p>

          {addedDate && (
            <p className="book-date">Ditambahkan {addedDate}</p>
          )}
        </div>
      </div>

      <div className="book-card-footer">
        <button
          type="button"
          className="btn-status-cycle"
          onClick={() => onQuickStatus(book, nextStatus)}
          title={`Ubah status menjadi ${nextStatus}`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Tandai {nextStatus}
        </button>

        <div className="card-icon-actions">
          <button
            type="button"
            className="btn-icon"
            onClick={() => onEdit(book)}
            aria-label={`Edit ${book.judul}`}
            title="Edit buku"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
            </svg>
            Edit
          </button>
          <button
            type="button"
            className="btn-icon btn-icon-danger"
            onClick={handleDeleteClick}
            aria-label={`Hapus ${book.judul}`}
            title="Hapus buku"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18" />
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            </svg>
            Hapus
          </button>
        </div>
      </div>
    </article>
  );
}
