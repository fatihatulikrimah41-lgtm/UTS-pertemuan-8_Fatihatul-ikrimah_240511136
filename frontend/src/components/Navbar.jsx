export default function Navbar({ onOpenAdd }) {
  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <div className="brand">
          <div className="brand-mark brand-mark-img">
            <img
              src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=160&q=85"
              alt="Logo PustakaKu"
            />
          </div>
          <div>
            <span className="brand-name">PustakaKu</span>
            <span className="brand-tag">Perpustakaan Digital</span>
          </div>
        </div>

        <div className="topbar-actions">
          <span className="db-pill" title="Terhubung ke Express + MongoDB Atlas">
            <span className="dot-live" />
            MongoDB Atlas
          </span>
          <button type="button" className="btn btn-primary" onClick={onOpenAdd}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Tambah Buku
          </button>
        </div>
      </div>
    </header>
  );
}
