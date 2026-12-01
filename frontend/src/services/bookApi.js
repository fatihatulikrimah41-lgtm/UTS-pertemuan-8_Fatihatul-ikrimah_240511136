const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/books";

async function handleResponse(response) {
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.sukses === false) {
    throw new Error(payload.pesan || `Request gagal (${response.status})`);
  }
  return payload;
}

export async function fetchBooks({ search = "", kategori = "Semua", status = "Semua" } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.append("search", search.trim());
  if (kategori && kategori !== "Semua") params.append("kategori", kategori);
  if (status && status !== "Semua") params.append("status", status);
  const queryString = params.toString();
  const url = queryString ? `${API_URL}?${queryString}` : API_URL;
  const res = await fetch(url);
  return handleResponse(res);
}

export async function createBook(bookData) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookData),
  });
  return handleResponse(res);
}

export async function updateBook(id, bookData) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookData),
  });
  return handleResponse(res);
}

export async function deleteBook(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return handleResponse(res);
}
