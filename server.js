const express = require("express");
const multer = require("multer");
const axios = require("axios");
const path = require("path");

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

const TOKEN = process.env.TELEGRAM_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

app.use(express.static(__dirname));

app.post("/upload", upload.single("image"), async (req, res) => {
  try {
    const url = `https://api.telegram.org/bot${TOKEN}/sendPhoto`;
    const formData = new FormData();

    formData.append("chat_id", CHAT_ID);
    formData.append("photo", req.file.buffer, "capture.jpg");

    await axios.post(url, formData, {
      headers: formData.getHeaders(),
    });

    res.sendStatus(200);
  } catch (err) {
    console.error(err.message);
    res.sendStatus(500);
  }
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});