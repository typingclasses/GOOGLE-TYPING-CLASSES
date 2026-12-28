import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig, Plugin} from 'vite';

function localApiPlugin(): Plugin {
  return {
    name: 'local-api-handler',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const SETTINGS_FILE = path.resolve(__dirname, 'settings.json');
        const DATA_FILE = path.resolve(__dirname, 'app_data.json');

        if (req.url === '/api/settings') {
          if (req.method === 'GET') {
            try {
              if (fs.existsSync(SETTINGS_FILE)) {
                res.setHeader('Content-Type', 'application/json');
                res.end(fs.readFileSync(SETTINGS_FILE, 'utf8'));
                return;
              }
            } catch (e) {}
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({}));
            return;
          }
          if (req.method === 'POST') {
            let body = '';
            req.on('data', (chunk) => { body += chunk; });
            req.on('end', () => {
              try {
                fs.writeFileSync(SETTINGS_FILE, body, 'utf8');
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: true }));
              } catch (err: any) {
                res.statusCode = 500;
                res.end(JSON.stringify({ error: err.message }));
              }
            });
            return;
          }
        }

        if (req.url === '/api/data') {
          if (req.method === 'GET') {
            try {
              if (fs.existsSync(DATA_FILE)) {
                res.setHeader('Content-Type', 'application/json');
                res.end(fs.readFileSync(DATA_FILE, 'utf8'));
                return;
              }
            } catch (e) {}
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({}));
            return;
          }
          if (req.method === 'POST') {
            let body = '';
            req.on('data', (chunk) => { body += chunk; });
            req.on('end', () => {
              try {
                fs.writeFileSync(DATA_FILE, body, 'utf8');
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: true }));
              } catch (err: any) {
                res.statusCode = 500;
                res.end(JSON.stringify({ error: err.message }));
              }
            });
            return;
          }
        }

        // Endpoint: /api/upload for permanent persistent media storage
        if (req.url === '/api/upload' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => { body += chunk; });
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body);
              const dataUrl = parsed.data || '';
              const originalName = parsed.name || 'image.jpg';
              const ext = path.extname(originalName) || (parsed.type?.includes('png') ? '.png' : '.jpg');
              const cleanBase = path.basename(originalName, ext).replace(/[^a-zA-Z0-9_\-]/g, '_');
              const fileName = `${cleanBase}_${Date.now()}${ext}`;

              const uploadsDir = path.resolve(__dirname, 'public', 'uploads');
              if (!fs.existsSync(uploadsDir)) {
                fs.mkdirSync(uploadsDir, { recursive: true });
              }
              const filePath = path.join(uploadsDir, fileName);

              if (dataUrl.includes('base64,')) {
                const base64Data = dataUrl.split('base64,')[1];
                fs.writeFileSync(filePath, Buffer.from(base64Data, 'base64'));
              } else {
                fs.writeFileSync(filePath, dataUrl, 'utf8');
              }

              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, url: `/uploads/${fileName}` }));
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err.message }));
            }
          });
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), localApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
