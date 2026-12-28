import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '15mb' }));

// Health check for Cloud Run & uptime monitoring
app.get('/healthz', (req, res) => {
  res.status(200).send('OK');
});

const SETTINGS_FILE = path.join(__dirname, 'settings.json');
const DATA_FILE = path.join(__dirname, 'app_data.json');

app.get('/api/settings', (req, res) => {
  try {
    if (fs.existsSync(SETTINGS_FILE)) {
      const data = fs.readFileSync(SETTINGS_FILE, 'utf8');
      res.json(JSON.parse(data));
    } else {
      res.json({});
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/settings', (req, res) => {
  try {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(req.body, null, 2), 'utf8');
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/data', (req, res) => {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      res.json(JSON.parse(data));
    } else {
      res.json({});
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/data', (req, res) => {
  try {
    let current = {};
    if (fs.existsSync(DATA_FILE)) {
      try {
        current = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
      } catch (e) {}
    }
    const merged = { ...current, ...req.body };
    fs.writeFileSync(DATA_FILE, JSON.stringify(merged, null, 2), 'utf8');
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/upload', (req, res) => {
  try {
    const { name, data, type } = req.body;
    if (!data) {
      return res.status(400).json({ error: 'No data provided' });
    }
    const ext = path.extname(name || '') || (type?.includes('png') ? '.png' : '.jpg');
    const cleanBase = path.basename(name || 'file', ext).replace(/[^a-zA-Z0-9_\-]/g, '_');
    const fileName = `${cleanBase}_${Date.now()}${ext}`;

    const uploadsDir = path.join(__dirname, 'public', 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }
    const filePath = path.join(uploadsDir, fileName);

    if (data.includes('base64,')) {
      const base64Data = data.split('base64,')[1];
      fs.writeFileSync(filePath, Buffer.from(base64Data, 'base64'));
    } else {
      fs.writeFileSync(filePath, data, 'utf8');
    }

    // Also sync to dist/uploads if dist exists
    const distUploads = path.join(__dirname, 'dist', 'uploads');
    if (fs.existsSync(path.join(__dirname, 'dist'))) {
      if (!fs.existsSync(distUploads)) {
        fs.mkdirSync(distUploads, { recursive: true });
      }
      fs.copyFileSync(filePath, path.join(distUploads, fileName));
    }

    res.json({ success: true, url: `/uploads/${fileName}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Serve static uploads
const uploadsPath = path.join(__dirname, 'public', 'uploads');
if (fs.existsSync(uploadsPath)) {
  app.use('/uploads', express.static(uploadsPath));
}

const distPath = path.join(__dirname, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
} else {
  app.get('*', (req, res) => {
    res.status(200).send('Google Typing Classes Patna - Running');
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
