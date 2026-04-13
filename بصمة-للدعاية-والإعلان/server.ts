import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API to save data to data.json
  app.post("/api/save-data", (req, res) => {
    try {
      const data = req.body;
      const filePath = path.join(__dirname, "src", "data.json");
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
      res.json({ success: true, message: "Data saved successfully to source code!" });
    } catch (error) {
      console.error("Error saving data:", error);
      res.status(500).json({ success: false, message: "Failed to save data." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
