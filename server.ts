/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import { createServer } from 'http';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const PORT = 3000;

app.use(express.json());

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Twilio Webhook (Placeholder)
app.post('/api/voice/webhook', (req, res) => {
  console.log('Voice webhook received:', req.body);
  res.type('text/xml');
  res.send('<Response><Say>Connecting you to an AI agent...</Say></Response>');
});

// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
} else {
  // In dev, we'll assume Vite is handled externally or handled via middleware
  // For this environment, we usually run the dev server which handles this.
  // But wait, the scripts use `tsx server.ts`. 
  // I should use vite as middleware in dev if I want to run everything in one process.
  
  import('vite').then((vite) => {
    vite.createServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'custom',
    }).then((viteServer) => {
      app.use(viteServer.middlewares);
      app.use('*', async (req, res, next) => {
        const url = req.originalUrl;
        try {
          const template = await viteServer.transformIndexHtml(url, '<!-- root -->');
          res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
        } catch (e) {
          viteServer.ssrFixStacktrace(e as Error);
          next(e);
        }
      });
    });
  });
}

httpServer.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});
