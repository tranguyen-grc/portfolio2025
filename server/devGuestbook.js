import { createGuestbook } from './guestbook.js';

// Stands in for the real guestbook on your own computer. Notes last until the server restarts.
const DEV_PASSWORD = 'dev';

const sample = (id, name, text, date) => [id, { id, name, text, date }];

function createMemoryStore() {
  // Example notes, only ever seen on your own computer
  const tables = {
    approved: new Map([
      sample('a', 'Mai', 'Love the record player!', '2026-12-20T18:00:00Z'),
      sample('b', 'Leo', 'Your art is so cozy, hello from Seattle', '2026-12-22T18:00:00Z'),
      sample('c', 'Linh', 'Chào bạn! Trang web đẹp quá 🐧', '2026-12-24T18:00:00Z'),
      sample('d', 'Sam', 'I found the secret message', '2026-12-26T18:00:00Z'),
    ]),
    pending: new Map([
      sample('e', 'Kai', 'Is this thing on?', '2026-12-27T18:00:00Z'),
      sample('f', 'Best Deals', 'BUY CHEAP WATCHES', '2026-12-28T18:00:00Z'),
    ]),
  };
  const hits = new Map();
  return {
    list: async (status) => [...tables[status].values()],
    count: async (status) => tables[status].size,
    add: async (note) => tables.pending.set(note.id, note),
    approve: async (id) => {
      if (tables.pending.has(id)) tables.approved.set(id, tables.pending.get(id));
      tables.pending.delete(id);
    },
    remove: async (id) => Object.values(tables).forEach((table) => table.delete(id)),
    addHit: async (key) => hits.set(key, (hits.get(key) ?? 0) + 1).get(key),
    getHits: async (key) => hits.get(key) ?? 0,
  };
}

export default function devGuestbook() {
  const attach = (server) => {
    const handle = createGuestbook({ store: createMemoryStore(), password: DEV_PASSWORD });
    server.middlewares.use('/api/guestbook', async (req, res) => {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const response = await handle(
        new Request(new URL(req.originalUrl, 'http://localhost'), {
          method: req.method,
          headers: req.headers,
          body: chunks.length ? Buffer.concat(chunks) : undefined,
        }),
      );
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(await response.text());
    });
  };
  return { name: 'dev-guestbook', configureServer: attach, configurePreviewServer: attach };
}
