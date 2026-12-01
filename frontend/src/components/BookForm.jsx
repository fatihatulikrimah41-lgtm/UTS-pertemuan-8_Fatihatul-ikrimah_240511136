import { useState, useEffect } from "react";

const KATEGORI_LIST = ["Teknologi", "Bisnis", "Fiksi", "Sains", "Lainnya"];
const STATUS_LIST = ["Belum Dibaca", "Sedang Dibaca", "Selesai"];

const INITIAL_FORM = {
  judul: "",
  penulis: "",
  tahunTerbit: new Date().getFullYear(),
  kategori: "Teknologi",
  status: "Belum Dibaca",
  deskripsi: "",
};

export default function BookForm({
  isOpen,
  editingBook,
  onSubmit,
  onClose,
  submitting,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (editingBook) {
      setForm({
        judul: editingBook.judul || "",
        penulis: editingBook.penulis || "",
        tahunTerbit: editingBook.tahunTerbit || new Date().getFullYear(),
        kategori: editingBook.kategori || "Teknologi",
        status: editingBook.status || "Belum Dibaca",
        deskripsi: editingBook.deskripsi || "",
      });
    } else {
      setForm(INITIAL_FORM);
    }
    setFormError("");
  }, [editingBook, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const tahun = Number(form.tahunTerbit);

    if (!form.judul.trim() || !form.penulis.trim()) {
      setFormError("Judul buku dan nama penulis wajib diisi.");
      return;
    }
    if (Number.isNaN(tahun) || tahun < 1000 || tahun > 2100) {
      setFormError("Tahun terbit harus antara 1000 hingga 2100.");
      return;
    }

    const ok = await onSubmit({
      judul: form.judul.trim(),
      penulis: form.penulis.trim(),
      tahunTerbit: tahun,
      kategori: form.kategori,
      status: form.status,
      deskripsi: form.deskripsi.trim(),
    });

    if (ok) {
      setForm(INITIAL_FORM);
      onClose();
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <h2 id="modal-title">
              {editingBook ? "Edit Detail Buku" : "Tambah Buku ke Koleksi"}
            </h2>
            <p className="modal-subtitle">
              Data tersimpan otomatis ke database MongoDB Atlas.
            </p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Tutup formulir"
          >
            &times;
          </button>
        </div>

        {formError && <p className="inline-error">{formError}</p>}

        <form onSubmit={handleSubmit} className="book-form">
          <div className="form-group">
            <label htmlFor="judul">Judul Buku *</label>
            <input
              id="judul"
              name="judul"
              type="text"
              placeholder="Contoh: Filosofi Teras"
              value={form.judul}
              onChange={handleChange}
              required
              autoFocus
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="penulis">Penulis *</label>
              <input
                id="penulis"
                name="penulis"
                type="text"
                placeholder="Contoh: Henry Manampiring"
                value={form.penulis}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="tahunTerbit">Tahun Terbit *</label>
              <input
                id="tahunTerbit"
                name="tahunTerbit"
                type="number"
                min="1000"
                max="2100"
                value={form.tahunTerbit}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="kategori">Kategori</label>
              <select
                id="kategori"
                name="kategori"
                value={form.kategori}
                onChange={handleChange}
              >
                {KATEGORI_LIST.map((kat) => (
                  <option key={kat} value={kat}>
                    {kat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">Status Baca</label>
              <select
                id="status"
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                {STATUS_LIST.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="deskripsi">Sinopsis / Catatan Bacaan</label>
            <textarea
              id="deskripsi"
              name="deskripsi"
              rows="3"
              placeholder="Ringkasan singkat atau kutipan penting dari buku ini..."
              value={form.deskripsi}
              onChange={handleChange}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting
                ? "Menyimpan..."
                : editingBook
                  ? "Simpan Perubahan"
                  : "Simpan Buku"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
