import { createGuestbook, createRedisStore } from '../server/guestbook.js';

const {
  KV_REST_API_URL,
  KV_REST_API_TOKEN,
  UPSTASH_REDIS_REST_URL = KV_REST_API_URL,
  UPSTASH_REDIS_REST_TOKEN = KV_REST_API_TOKEN,
  GUESTBOOK_PASSWORD,
} = process.env;

const isReady = UPSTASH_REDIS_REST_URL && UPSTASH_REDIS_REST_TOKEN && GUESTBOOK_PASSWORD;

// Until the database and password are set up, the site shows only the welcome note
const handle = isReady
  ? createGuestbook({
      store: createRedisStore(UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN),
      password: GUESTBOOK_PASSWORD,
    })
  : () => Response.json({ error: "The guestbook isn't set up yet." }, { status: 503 });

export { handle as GET, handle as POST, handle as PATCH };
