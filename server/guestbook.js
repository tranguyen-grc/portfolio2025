import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';
import { clean, fits, MAX_NAME, MAX_NOTE } from '../src/components/guestbook/text.js';

const HOUR = 60 * 60;
const NOTES_PER_HOUR = 3;
const WRONG_PASSWORDS_PER_HOUR = 10;
const MAX_PENDING = 300;

const reply = (status, body, cache = 'no-store') =>
  Response.json(body, { status, headers: { 'Cache-Control': cache } });

const hash = (value) => createHash('sha256').update(value).digest();

const newestFirst = (notes) => notes.sort((a, b) => b.date.localeCompare(a.date));

// The guestbook's three requests:
//   GET    approved notes, or with the password and ?review, the waiting ones too
//   POST   leave a note, which waits for approval
//   PATCH  approve or delete a note, with the password
// `notify`, if given, is called with each new note and a link to the review page.
export function createGuestbook({ store, password, notify }) {
  // Visitors are told apart by a scrambled address, so no real ones are stored
  const visitorKey = (request, action) => {
    const address =
      request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for') ?? 'unknown';
    return `guestbook:${action}:${hash(password + address)
      .toString('hex')
      .slice(0, 24)}`;
  };

  // Returns a refusal, or nothing when the password is right
  const refuse = async (request) => {
    const key = visitorKey(request, 'wrong-password');
    if ((await store.getHits(key)) >= WRONG_PASSWORDS_PER_HOUR) {
      return reply(429, { error: 'Too many tries. Wait an hour and try again.' });
    }
    const given = (request.headers.get('authorization') ?? '').replace(/^Bearer /, '');
    if (timingSafeEqual(hash(given), hash(encodeURIComponent(password)))) return null;
    await store.addHit(key, HOUR);
    return reply(401, { error: 'Wrong password.' });
  };

  const handlers = {
    async GET(request) {
      if (new URL(request.url).searchParams.has('review')) {
        const refusal = await refuse(request);
        if (refusal) return refusal;
        const [pending, approved] = await Promise.all([
          store.list('pending'),
          store.list('approved'),
        ]);
        return reply(200, { pending: newestFirst(pending), approved: newestFirst(approved) });
      }
      const notes = newestFirst(await store.list('approved'));
      return reply(200, { notes }, 'public, max-age=0, s-maxage=30');
    },

    async POST(request) {
      const body = await request.json().catch(() => null);
      // `website` is hidden from people, so only bots fill it in. Let them think it worked.
      if (body?.website) return reply(201, { ok: true });

      const name = clean(body?.name);
      const text = clean(body?.text);
      if (!name || !text) return reply(400, { error: 'Add a name and a note first.' });
      if (!fits(name, MAX_NAME) || !fits(text, MAX_NOTE)) {
        return reply(400, { error: 'That note is too long.' });
      }
      if ((await store.addHit(visitorKey(request, 'note'), HOUR)) > NOTES_PER_HOUR) {
        return reply(429, { error: "You've left a few notes already. Try again in an hour." });
      }
      if ((await store.count('pending')) >= MAX_PENDING) {
        return reply(503, { error: 'The guestbook is full right now. Try again another day.' });
      }
      const note = { id: randomUUID(), name, text, date: new Date().toISOString() };
      await store.add(note);
      // The note is already saved, so a failed email shouldn't look like a failed note
      await notify?.(note, new URL('/guestbook/review', request.url).href).catch((error) =>
        console.error('Guestbook email:', error),
      );
      return reply(201, { ok: true });
    },

    async PATCH(request) {
      const refusal = await refuse(request);
      if (refusal) return refusal;
      const { id, action } = (await request.json().catch(() => null)) ?? {};
      if (typeof id !== 'string' || !['approve', 'delete'].includes(action)) {
        return reply(400, { error: 'Unknown request.' });
      }
      await (action === 'approve' ? store.approve(id) : store.remove(id));
      return reply(200, { ok: true });
    },
  };

  return async (request) => {
    try {
      return await handlers[request.method](request);
    } catch (error) {
      console.error('Guestbook:', error);
      return reply(500, { error: 'Something went wrong. Try again in a bit.' });
    }
  };
}

// Emails each new note through Resend. Its shared sender address only delivers to the email that
// the Resend account was made with, which is all this needs.
export function createEmailer(apiKey, to) {
  return async ({ name, text }, reviewUrl) => {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Guestbook <onboarding@resend.dev>',
        to,
        subject: `New guestbook note from ${name}`,
        text: `${name} wrote:\n\n${text}\n\nApprove or delete it:\n${reviewUrl}`,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok)
      throw new Error(`Resend answered ${response.status}: ${await response.text()}`);
  };
}

// Keeps notes in an Upstash Redis database, over its web API
export function createRedisStore(url, token) {
  const run = async (...commands) => {
    const response = await fetch(`${url}/pipeline`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(commands),
    });
    if (!response.ok) throw new Error(`Database answered ${response.status}`);
    return (await response.json()).map(({ result, error }) => {
      if (error) throw new Error(error);
      return result;
    });
  };
  const table = (status) => `guestbook:${status}`;

  return {
    async list(status) {
      const [notes] = await run(['HVALS', table(status)]);
      return notes.map((note) => JSON.parse(note));
    },
    async count(status) {
      return (await run(['HLEN', table(status)]))[0];
    },
    async add(note) {
      await run(['HSET', table('pending'), note.id, JSON.stringify(note)]);
    },
    async approve(id) {
      const [note] = await run(['HGET', table('pending'), id]);
      if (note) await run(['HSET', table('approved'), id, note], ['HDEL', table('pending'), id]);
    },
    async remove(id) {
      await run(['HDEL', table('pending'), id], ['HDEL', table('approved'), id]);
    },
    async addHit(key, seconds) {
      return (await run(['SET', key, 0, 'EX', seconds, 'NX'], ['INCR', key]))[1];
    },
    async getHits(key) {
      return Number((await run(['GET', key]))[0] ?? 0);
    },
  };
}
