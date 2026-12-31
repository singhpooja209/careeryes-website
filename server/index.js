// Saves booking requests and lets the signed-in admin read them.
// The admin password is the Cloudflare secret ADMIN_PASSWORD. It never belongs in this repository.
const STATUSES = ['New', 'Contacted', 'Confirmed', 'Done', 'Cancelled'];
const TIMES = ['Morning', 'Afternoon', 'Evening'];
const MIN_PASSWORD = 12, SESSION_DAYS = 7, PAGE = 200;
const LIMITS = { login: { max: 10, minutes: 15 }, booking: { max: 10, minutes: 60 } };
const BOOKINGS_PER_DAY = 500; // stops a flood of fake requests from filling the database

const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers } });
const fail = (status, error) => json({ error }, status);
const ago = minutes => new Date(Date.now() - minutes * 60000).toISOString();
const enc = new TextEncoder();

let ready;
// The email column came later, so older databases get it here. contact holds the phone number.
const addEmail = async db => {
  const has = () => db.prepare("SELECT 1 FROM pragma_table_info('bookings') WHERE name = 'email'").first();
  if (await has()) return;
  try { await db.prepare("ALTER TABLE bookings ADD COLUMN email TEXT NOT NULL DEFAULT ''").run() } catch (e) { if (!await has()) throw e }
};
const setup = db => ready ??= db.batch([
  db.prepare(`CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT, request_id TEXT NOT NULL UNIQUE, created_at TEXT NOT NULL,
    service TEXT NOT NULL, part TEXT NOT NULL, price TEXT NOT NULL, date TEXT NOT NULL, time TEXT NOT NULL,
    name TEXT NOT NULL, contact TEXT NOT NULL, message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'New', note TEXT NOT NULL DEFAULT '')`),
  db.prepare('CREATE INDEX IF NOT EXISTS bookings_created ON bookings (created_at)'),
  db.prepare('CREATE TABLE IF NOT EXISTS attempts (kind TEXT NOT NULL, ip TEXT NOT NULL, at TEXT NOT NULL)'),
  db.prepare('CREATE INDEX IF NOT EXISTS attempts_who ON attempts (kind, ip, at)')
]).then(() => addEmail(db)).catch(e => { ready = undefined; throw e });

// Counts this attempt first, so many at once cannot slip under the limit. Addresses are kept for a day at most.
const tooMany = async (db, kind, ip) => {
  const { max, minutes } = LIMITS[kind];
  const res = await db.batch([
    db.prepare('DELETE FROM attempts WHERE at < ?').bind(ago(1440)),
    db.prepare('INSERT INTO attempts (kind, ip, at) VALUES (?, ?, ?)').bind(kind, ip, new Date().toISOString()),
    db.prepare('SELECT COUNT(*) AS n FROM attempts WHERE kind = ? AND ip = ? AND at > ?').bind(kind, ip, ago(minutes))
  ]);
  return res[2].results[0].n > max;
};

/* Sign-in: a signed cookie whose key is the password, so changing the password signs everyone out. */
const keyOf = env => typeof env.ADMIN_PASSWORD === 'string' && env.ADMIN_PASSWORD.length >= MIN_PASSWORD
  ? crypto.subtle.importKey('raw', enc.encode(env.ADMIN_PASSWORD), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']) : null;
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const cookie = (value, age) => ({ 'set-cookie': `cy_admin=${value}; Path=/api/admin; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict` });
const signedIn = async (request, env) => {
  const key = await keyOf(env), m = /(?:^|;\s*)cy_admin=(\d+)\.([0-9a-f]{64})(?:;|$)/.exec(request.headers.get('cookie') || '');
  if (!key || !m || Number(m[1]) < Date.now()) return false;
  return crypto.subtle.verify('HMAC', key, Uint8Array.from(m[2].match(/../g), h => parseInt(h, 16)), enc.encode('session:' + m[1]));
};
const samePassword = async (a, b) => {
  const [x, y] = await Promise.all([a, b].map(v => crypto.subtle.digest('SHA-256', enc.encode(v))));
  return crypto.subtle.timingSafeEqual(x, y);
};

const readBody = async request => {
  if (!(request.headers.get('content-type') || '').startsWith('application/json')) return null;
  const text = await request.text();
  if (text.length > 10000) return null;
  try { const v = JSON.parse(text); return v && typeof v === 'object' && !Array.isArray(v) ? v : null } catch { return null }
};
const clean = (v, max) => typeof v === 'string' ? v.trim().slice(0, max) : '';
const realDate = s => /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;

// The same rule is in public/app.js.
const goodPhone = s => { const d = s.replace(/\D/g, ''); return /^\+?[\d\s().-]+$/.test(s) && (s.startsWith('+') ? d.length >= 8 && d.length <= 15 : /^(0|91)?[1-9]\d{9}$/.test(d)) };

const book = async (request, env, ip) => {
  const b = await readBody(request);
  if (!b) return fail(400, 'We could not read this request. Please try again.');
  const v = { rid: clean(b.requestId, 64), service: clean(b.service, 120), part: clean(b.part, 120), price: clean(b.price, 60), date: clean(b.date, 10), time: clean(b.time, 20), name: clean(b.name, 100), phone: clean(b.phone, 30), email: clean(b.email, 150), message: clean(b.message, 2000) };
  if (!/^[\w-]{16,64}$/.test(v.rid) || !v.service) return fail(400, 'Please choose a service and try again.');
  // A day of slack, because the visitor's date can be behind the server's.
  if (!realDate(v.date) || v.date < ago(1440).slice(0, 10)) return fail(400, 'Please choose today or a later date.');
  if (!TIMES.includes(v.time)) return fail(400, 'Please choose morning, afternoon or evening.');
  if (!v.name) return fail(400, 'Please enter your name.');
  if (!goodPhone(v.phone)) return fail(400, 'Please enter a 10-digit phone number. For a number outside India, start with + and the country code.');
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) return fail(400, 'Please check your email address, or leave it empty.');

  const find = () => env.DB.prepare('SELECT id FROM bookings WHERE request_id = ?').bind(v.rid).first();
  const already = await find(); // the same request sent twice, for example after a lost connection
  if (already) return json({ ok: true });
  if (await tooMany(env.DB, 'booking', ip)) return fail(429, 'We have received too many requests from this connection. Please try again in an hour.');
  const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM bookings WHERE created_at > ?').bind(ago(1440)).first();
  if (n >= BOOKINGS_PER_DAY) return fail(429, 'We cannot take more requests today. Please try again tomorrow.');
  await env.DB.prepare('INSERT INTO bookings (request_id, created_at, service, part, price, date, time, name, contact, email, message) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (request_id) DO NOTHING')
    .bind(v.rid, new Date().toISOString(), v.service, v.part, v.price, v.date, v.time, v.name, v.phone, v.email, v.message).run();
  return json({ ok: true }, 201);
};

const login = async (request, env, ip) => {
  const key = await keyOf(env);
  if (!key) return fail(503, `Admin sign-in is not set up. Add a secret named ADMIN_PASSWORD with at least ${MIN_PASSWORD} characters in Cloudflare.`);
  const b = await readBody(request);
  if (await tooMany(env.DB, 'login', ip)) return fail(429, 'There have been too many attempts. Please wait 15 minutes and try again.');
  if (typeof b?.password !== 'string' || !await samePassword(b.password, env.ADMIN_PASSWORD)) return fail(401, 'That password is incorrect. Please try again.');
  await env.DB.prepare("DELETE FROM attempts WHERE kind = 'login' AND ip = ?").bind(ip).run();
  const until = Date.now() + SESSION_DAYS * 86400000;
  return json({ ok: true }, 200, cookie(`${until}.${hex(await crypto.subtle.sign('HMAC', key, enc.encode('session:' + until)))}`, SESSION_DAYS * 86400));
};

const admin = async (request, env, url) => {
  const { method } = request, one = /^\/api\/admin\/bookings\/(\d+)$/.exec(url.pathname);
  if (url.pathname === '/api/admin/bookings' && method === 'GET') {
    const before = Number(url.searchParams.get('before')) || Number.MAX_SAFE_INTEGER;
    const { results } = await env.DB.prepare('SELECT id, created_at, service, part, price, date, time, name, contact, email, message, status, note FROM bookings WHERE id < ? ORDER BY id DESC LIMIT ?').bind(before, PAGE + 1).all();
    return json({ bookings: results.slice(0, PAGE), more: results.length > PAGE });
  }
  if (one && method === 'PATCH') {
    const b = await readBody(request), set = [], vals = [];
    if (b && 'status' in b) { if (!STATUSES.includes(b.status)) return fail(400, 'Please choose a status from the list.'); set.push('status = ?'); vals.push(b.status) }
    if (b && 'note' in b) { set.push('note = ?'); vals.push(clean(b.note, 2000)) }
    if (!set.length) return fail(400, 'There is nothing to change.');
    const r = await env.DB.prepare(`UPDATE bookings SET ${set.join(', ')} WHERE id = ?`).bind(...vals, Number(one[1])).run();
    return r.meta.changes ? json({ ok: true }) : fail(404, 'This request has already been deleted.');
  }
  if (one && method === 'DELETE') { await env.DB.prepare('DELETE FROM bookings WHERE id = ?').bind(Number(one[1])).run(); return json({ ok: true }) }
  return fail(404, 'Not found.');
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url), { method } = request, path = url.pathname;
    if (!path.startsWith('/api/')) return env.ASSETS.fetch(request);
    try {
      // Changes are accepted only from this site's own pages.
      if (method !== 'GET' && request.headers.get('origin') !== url.origin) return fail(403, 'This action is not allowed.');
      const ip = request.headers.get('cf-connecting-ip') || 'unknown';
      await setup(env.DB);
      if (path === '/api/bookings' && method === 'POST') return await book(request, env, ip);
      if (path === '/api/admin/login' && method === 'POST') return await login(request, env, ip);
      if (path === '/api/admin/logout' && method === 'POST') return json({ ok: true }, 200, cookie('', 0));
      if (path.startsWith('/api/admin/')) return await signedIn(request, env) ? await admin(request, env, url) : fail(401, 'Please sign in.');
      return fail(404, 'Not found.');
    } catch (e) {
      console.error(e);
      return fail(500, 'Something went wrong on our side. Please try again.');
    }
  }
};
