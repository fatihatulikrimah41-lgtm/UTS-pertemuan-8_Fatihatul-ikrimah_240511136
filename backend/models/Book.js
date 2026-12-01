const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    judul: {
      type: String,
      required: [true, "Judul buku wajib diisi"],
      trim: true,
    },
    penulis: {
      type: String,
      required: [true, "Nama penulis wajib diisi"],
      trim: true,
    },
    tahunTerbit: {
      type: Number,
      required: [true, "Tahun terbit wajib diisi"],
      min: [1000, "Tahun terbit tidak valid"],
      max: [2100, "Tahun terbit tidak valid"],
    },
    kategori: {
      type: String,
      enum: ["Teknologi", "Fiksi", "Bisnis", "Sains", "Lainnya"],
      default: "Teknologi",
    },
    status: {
      type: String,
      enum: ["Belum Dibaca", "Sedang Dibaca", "Selesai"],
      default: "Belum Dibaca",
    },
    deskripsi: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
