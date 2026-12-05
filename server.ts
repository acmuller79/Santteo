import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const VISITS_FILE = path.join(DATA_DIR, 'visits.json');

function loadInitialCount(): number {
  try {
    if (fs.existsSync(VISITS_FILE)) {
      const raw = fs.readFileSync(VISITS_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as { count?: unknown };
      if (typeof parsed.count === 'number' && Number.isFinite(parsed.count) && parsed.count >= 0) {
        return Math.floor(parsed.count);
      }
    }
  } catch (err) {
    console.warn('Could not read visits file, starting at 0:', err);
  }
  return 0;
}

let visitCount = loadInitialCount();
let writePending = false;
let writeQueued = false;

function persistCount(): void {
  if (writePending) {
    writeQueued = true;
    return;
  }
  writePending = true;
  const payload = JSON.stringify({ count: visitCount, updatedAt: new Date().toISOString() });

  fs.promises
    .mkdir(DATA_DIR, { recursive: true })
    .then(() => fs.promises.writeFile(VISITS_FILE, payload, 'utf-8'))
    .catch((err) => {
      console.warn('Could not persist visits count:', err);
    })
    .finally(() => {
      writePending = false;
      if (writeQueued) {
        writeQueued = false;
        persistCount();
      }
    });
}

const COUNTER_BASE_URL = 'https://abacus.jasoncameron.dev';
const COUNTER_NAMESPACE = 'santteo-chopp-balneario';
const COUNTER_KEY = 'site-visits';

async function fetchGlobalCounter(increment: boolean): Promise<number | null> {
  const action = increment ? 'hit' : 'get';
  try {
    const response = await fetch(
      `${COUNTER_BASE_URL}/${action}/${COUNTER_NAMESPACE}/${COUNTER_KEY}`,
      {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(3500),
      }
    );
    if (!increment && response.status === 404) {
      return 0;
    }
    if (!response.ok) {
      return null;
    }
    const data = (await response.json()) as { value?: unknown };
    if (typeof data.value === 'number' && Number.isFinite(data.value) && data.value >= 0) {
      return Math.floor(data.value);
    }
  } catch {
    // Fallback to local counter below
  }
  return null;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json());

  app.get('/api/visits', async (_req: Request, res: Response) => {
    const remoteCount = await fetchGlobalCounter(false);
    if (remoteCount !== null && remoteCount > visitCount) {
      visitCount = remoteCount;
      persistCount();
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json({ count: visitCount });
  });

  app.post('/api/visits', async (_req: Request, res: Response) => {
    const remoteCount = await fetchGlobalCounter(true);
    if (remoteCount !== null) {
      visitCount = remoteCount;
    } else {
      visitCount += 1;
    }
    persistCount();
    res.setHeader('Cache-Control', 'no-store');
    res.json({ count: visitCount });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
            res.setHeader('Pragma', 'no-cache');
            res.setHeader('Expires', '0');
          }
        },
      })
    );
    app.get('*', (_req: Request, res: Response) => {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
