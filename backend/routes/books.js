const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

router.get("/", async (req, res) => {
  try {
    const { search, kategori, status } = req.query;
    const filter = {};
    if (kategori && kategori !== "Semua") filter.kategori = kategori;
    if (status && status !== "Semua") filter.status = status;
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [{ judul: regex }, { penulis: regex }];
    }
    const books = await Book.find(filter).sort({ createdAt: -1 });
    res.json({ sukses: true, jumlah: books.length, data: books });
  } catch (err) {
    res.status(500).json({ sukses: false, pesan: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res
        .status(404)
        .json({ sukses: false, pesan: "Buku tidak ditemukan" });
    }
    res.json({ sukses: true, data: book });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: "ID buku tidak valid" });
  }
});

router.post("/", async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ sukses: true, data: book });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!book) {
      return res
        .status(404)
        .json({ sukses: false, pesan: "Buku tidak ditemukan" });
    }
    res.json({ sukses: true, data: book });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res
        .status(404)
        .json({ sukses: false, pesan: "Buku tidak ditemukan" });
    }
    res.json({ sukses: true, pesan: "Buku berhasil dihapus" });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: "ID buku tidak valid" });
  }
});

module.exports = router;
