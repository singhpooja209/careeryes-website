{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const STATUSES = ['New', 'Contacted', 'Confirmed', 'Done', 'Cancelled'];
let all = [], show = 'All', more = false, sure = 0;
const drafts = {}; // notes typed but not saved yet

let toastT;
const toast = m => { $('toast').textContent = m; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 4000) };
const page = inside => { $('signin').hidden = inside; $('desk').hidden = $('out').hidden = !inside; if (!inside) { all = []; for (const k in drafts) delete drafts[k]; $('list').textContent = ''; document.title = 'Booking requests | careerYES'; $('pw').focus() } };
const api = async (path, method = 'GET', body) => {
  let r, d;
  try { r = await fetch('/api/admin/' + path, { method, headers: body ? { 'content-type': 'application/json' } : {}, body: body && JSON.stringify(body) }); d = await r.json() }
  catch { throw Error('We could not reach the website. Please check your connection and try again.') }
  if (r.status === 401 && path !== 'login') page(false);
  if (!r.ok) throw Object.assign(Error(d.error), { status: r.status });
  return d;
};

const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) };
const at = s => new Date(s).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
const reach = c => `<a href="${c.includes('@') ? 'mailto:' + encodeURIComponent(c) : 'tel:' + c.replace(/[^\d+]/g, '')}">${esc(c)}</a>`;
const shown = () => { const q = $('q').value.trim().toLowerCase(); return all.filter(b => (show === 'All' || b.status === show) && [b.name, b.contact, b.email, b.service, b.part].some(x => x.toLowerCase().includes(q))) };
const card = b => `<article class="req" data-id="${b.id}" data-s="${esc(b.status)}"><div><h2>${esc(b.name)}</h2><p class="when">Request ${b.id}, received ${esc(at(b.created_at))}</p><dl>
<div><dt>${b.contact.includes('@') ? 'Email' : 'Phone'}</dt><dd>${reach(b.contact)}</dd></div>${b.email ? `<div><dt>Email</dt><dd>${reach(b.email)}</dd></div>` : ''}<div><dt>Service</dt><dd>${esc(b.service)}</dd></div>${b.part ? `<div><dt>Focus area</dt><dd>${esc(b.part)}</dd></div>` : ''}
<div><dt>Preferred time</dt><dd>${esc(day(b.date))}, ${esc(b.time.toLowerCase())}</dd></div>${b.price ? `<div><dt>Price shown</dt><dd>${esc(b.price)}</dd></div>` : ''}${b.message ? `<div class="msg"><dt>Would like help with</dt><dd>${esc(b.message)}</dd></div>` : ''}</dl></div>
<div class="act"><label for="s${b.id}">Status</label><select id="s${b.id}" data-status>${STATUSES.map(s => `<option ${s === b.status ? 'selected' : ''}>${s}</option>`).join('')}</select>
<label for="n${b.id}">Private note</label><textarea id="n${b.id}" data-note rows="2" maxlength="2000">${esc(drafts[b.id] ?? b.note)}</textarea>
<p class="row"><button data-save>Save note</button><button class="del" data-del>${sure === b.id ? 'Delete permanently?' : 'Delete'}</button></p></div></article>`;
const draw = () => {
  const n = s => all.filter(b => b.status === s).length, l = shown();
  $('sum').textContent = n('New') ? `You have ${n('New')} new ${n('New') === 1 ? 'request' : 'requests'} waiting for a reply.` : 'You have no new requests.';
  document.title = (n('New') ? `(${n('New')}) ` : '') + 'Booking requests | careerYES';
  $('filter').innerHTML = ['All', ...STATUSES].map(s => `<button type="button" data-f="${s}" aria-pressed="${s === show}">${s} (${s === 'All' ? all.length : n(s)})</button>`).join('');
  $('list').innerHTML = l.map(card).join('') || `<p class="none">${all.length ? 'No requests match. Choose “All” or clear the search.' : 'When someone books a service on your website, the request will appear here.'}</p>`;
  $('more').hidden = !more; $('csv').disabled = !l.length;
};
const load = async older => {
  const last = all.at(-1)?.id, d = await api('bookings' + (older && last ? '?before=' + last : ''));
  if (older) { all = [...all, ...d.bookings]; more = d.more }
  // A refresh replaces the newest page and keeps older ones that were loaded.
  else { const low = d.more ? d.bookings.at(-1).id : 0, kept = all.filter(b => b.id < low); if (!kept.length) more = d.more; all = [...d.bookings, ...kept] }
  page(true); draw();
};
const tryTo = async fn => { $('derr').textContent = ''; try { await fn() } catch (e) { if (e.status === 401) $('lerr').textContent = 'Please sign in again.'; else $('derr').textContent = e.message } };

$('lform').addEventListener('submit', async e => {
  e.preventDefault(); $('lerr').textContent = ''; const b = e.submitter; if (b) b.disabled = true;
  try { await api('login', 'POST', { password: $('pw').value }); $('pw').value = ''; await load() } catch (x) { $('lerr').textContent = x.message }
  if (b) b.disabled = false;
});
$('out').addEventListener('click', () => tryTo(async () => { await api('logout', 'POST'); page(false) }));
$('again').addEventListener('click', () => tryTo(async () => { await load(); toast('The list is up to date') }));
$('more').addEventListener('click', () => tryTo(() => load(true)));
$('q').addEventListener('input', draw);
$('filter').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { show = b.dataset.f; draw(); $('filter').querySelector('[aria-pressed=true]').focus() } });
$('list').addEventListener('input', e => { if ('note' in e.target.dataset) drafts[e.target.closest('.req').dataset.id] = e.target.value });
$('list').addEventListener('change', e => { if (!('status' in e.target.dataset)) return;
  const b = all.find(x => x.id === Number(e.target.closest('.req').dataset.id)), status = e.target.value;
  tryTo(async () => { try { await api('bookings/' + b.id, 'PATCH', { status }); b.status = status; toast(`${b.name}: ${status}`) } finally { draw() } }) });
$('list').addEventListener('click', e => {
  const btn = e.target.closest('button'); if (!btn) return;
  const id = Number(btn.closest('.req').dataset.id), b = all.find(x => x.id === id);
  if ('save' in btn.dataset) return tryTo(async () => { const note = $('n' + id).value.trim(); await api('bookings/' + id, 'PATCH', { note }); b.note = note; delete drafts[id]; toast('Note saved') });
  if (sure !== id) { sure = id; draw(); $('list').querySelector(`[data-id="${id}"] [data-del]`).focus(); return setTimeout(() => { if (sure === id) { sure = 0; const d = $('list').querySelector(`[data-id="${id}"] [data-del]`); if (d) d.textContent = 'Delete' } }, 5000) }
  sure = 0; tryTo(async () => { await api('bookings/' + id, 'DELETE'); all = all.filter(x => x.id !== id); delete drafts[id]; draw(); toast('Request deleted') });
});
$('csv').addEventListener('click', () => {
  // A leading ' stops a spreadsheet from running text a visitor typed as a formula.
  const cell = v => { v = String(v ?? ''); return `"${(/^[=+\-@\t\r]/.test(v) ? "'" + v : v).replace(/"/g, '""')}"` };
  const cols = [['Request', 'id'], ['Received', 'created_at'], ['Name', 'name'], ['Phone', 'contact'], ['Email', 'email'], ['Service', 'service'], ['Focus area', 'part'], ['Price shown', 'price'], ['Date', 'date'], ['Time', 'time'], ['Would like help with', 'message'], ['Status', 'status'], ['Note', 'note']];
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + [cols.map(c => cell(c[0])), ...shown().map(b => cols.map(c => cell(b[c[1]])))].map(r => r.join(',')).join('\r\n')], { type: 'text/csv' }));
  a.download = 'careeryes-bookings.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
// Look for new requests every minute, unless the admin is in the middle of something.
setInterval(() => { if (!$('desk').hidden && !document.hidden && !sure && !$('list').contains(document.activeElement)) load().catch(() => {}) }, 60000);
load().catch(e => { page(false); if (e.status !== 401) $('lerr').textContent = e.message });
}
