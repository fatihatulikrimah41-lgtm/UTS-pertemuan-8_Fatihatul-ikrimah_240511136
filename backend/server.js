require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const booksRouter = require("./routes/books");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    sukses: true,
    pesan: "API PustakaKu (UTS Full-Stack Express + MongoDB) aktif.",
  });
});

app.use("/api/books", booksRouter);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB terhubung");
    app.listen(PORT, () =>
      console.log(`🚀 Server Backend berjalan di http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ Gagal koneksi MongoDB:", err.message);
    process.exit(1);
  });
