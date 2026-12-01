const KATEGORI_OPTIONS = ["Semua", "Teknologi", "Bisnis", "Fiksi", "Sains", "Lainnya"];
const STATUS_OPTIONS = ["Semua", "Belum Dibaca", "Sedang Dibaca", "Selesai"];

export default function BookFilter({
  search,
  kategori,
  status,
  totalShown,
  onSearchChange,
  onKategoriChange,
  onStatusChange,
  onReset,
}) {
  const hasActiveFilter =
    search.trim() !== "" || kategori !== "Semua" || status !== "Semua";

  return (
    <section className="toolbar" aria-label="Pencarian dan filter koleksi buku">
      <div className="category-tabs" role="tablist" aria-label="Filter kategori buku">
        {KATEGORI_OPTIONS.map((opt) => (
          <button
            key={opt}
            type="button"
            role="tab"
            aria-selected={kategori === opt}
            className={`tab-pill ${kategori === opt ? "active" : ""}`}
            onClick={() => onKategoriChange(opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="toolbar-controls">
        <div className="search-wrap">
          <svg className="search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            className="search-input"
            placeholder="Cari judul buku atau nama penulis..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Cari judul buku atau nama penulis"
          />
        </div>

        <select
          className="status-select"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          aria-label="Filter status baca"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt === "Semua" ? "Semua Status" : opt}
            </option>
          ))}
        </select>

        {hasActiveFilter && (
          <button type="button" className="btn btn-outline btn-sm" onClick={onReset}>
            Reset
          </button>
        )}

        <span className="result-count">{totalShown} buku</span>
      </div>
    </section>
  );
}
