import express from "express";
import cors from "cors";
import multer from "multer";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const STORE_PATH = join(__dirname, "uploads.json");
const PORT = 4000;

const app = express();
app.use(cors());

const upload = multer({ storage: multer.memoryStorage() });

function readStore() {
  if (!existsSync(STORE_PATH)) return [];
  return JSON.parse(readFileSync(STORE_PATH, "utf-8"));
}

function writeStore(data) {
  writeFileSync(STORE_PATH, JSON.stringify(data, null, 2));
}

// GET /api/documents — return all uploaded document records
app.get("/api/documents", (_req, res) => {
  res.json(readStore());
});

// PUT /api/documents — accept a file upload, record its name and time
app.put("/api/documents", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file provided" });
  }

  const documents = readStore();
  documents.push({
    name: req.file.originalname,
    uploadedAt: new Date().toISOString(),
  });
  writeStore(documents);

  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
