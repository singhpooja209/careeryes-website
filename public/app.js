{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const copyOf = o => JSON.parse(JSON.stringify(o));
const on = (id, ev, fn) => $(id).addEventListener(ev, fn);
const KEY = 'careeryes-v1';
const BLANK = { name: '', job: '', email: '', phone: '', city: '', sum: '', exp: [], edu: [], skills: '' };
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayPlus = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d) };
const fresh = () => ({ r: copyOf(SAMPLE), sample: true, tpl: 'modern', tab: 'details', ad: '', qi: 0, ans: {}, done: {}, les: 0, pick: {}, quiz: [], book: {}, let: copyOf(LETTER), letSample: true, jobs: JOBS.map((j, i) => ({ id: i + 1, co: j.co, role: j.role, st: j.st, next: j.next, date: dayPlus(j.in) })), jobSample: true });
let S = fresh();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch {} };

/* Messages, with an optional Undo */
let toastT;
const toast = (msg, undo) => {
  const t = $('toast'); t.textContent = msg;
  if (undo) { const b = document.createElement('button'); b.textContent = 'Undo'; b.onclick = () => { undo(); t.classList.remove('on') }; t.append(b) }
  t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), undo ? 9000 : 4500);
};
const withUndo = (msg, change) => { const old = copyOf(S); change(); save(); drawAll(); toast(msg, () => { S = old; save(); drawAll() }) };
const copy = async text => { try { await navigator.clipboard.writeText(text); toast('Copied') } catch { toast('Your browser blocked copying. Select the text and copy it instead.') } };
const chips = (id, list, cur, pick) => {
  $(id).innerHTML = list.map(([v, n]) => `<button type="button" data-v="${esc(v)}" aria-pressed="${v === cur}">${esc(n)}</button>`).join('');
  $(id).onclick = e => { const b = e.target.closest('button'); if (!b) return; $(id).querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); pick(b.dataset.v) };
};

/* Pages */
const pages = [...document.querySelectorAll('main>section')];
const route = first => {
  const h = location.hash.slice(1), guide = GUIDES.find(g => 'guide-' + g.id === h), svc = CONFIG.services.find(s => 'service-' + s.id === h), id = guide ? 'guides' : svc ? 'services' : pages.some(p => p.id === h) ? h : 'home';
  pages.forEach(p => p.hidden = p.id !== id);
  $('cta').hidden = id === 'book' || id === 'interview'; $('tools').classList.toggle('on', ['resume', 'letter', 'interview', 'softskills', 'tracker'].includes(id));
  document.querySelectorAll('header nav a').forEach(a => a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('nav').classList.remove('open'); $('tools').open = false; $('menu').setAttribute('aria-expanded', false);
  if (id === 'home') drawHome(); if (id === 'guides') drawGuide(guide); if (id === 'letter') drawLetter(); if (id === 'resume' || id === 'letter') loadPdf().catch(() => {});
  if (id !== 'interview') stopTimer();
  if (svc) { if (!$(h)) showAll(); $(h).scrollIntoView() } else if (first !== true) scrollTo(0, 0);
};
document.addEventListener('click', e => { if (!e.target.closest('#tools')) $('tools').open = false });
on('menu', 'click', () => $('menu').setAttribute('aria-expanded', $('nav').classList.toggle('open')));
document.addEventListener('click', e => {
  const j = e.target.closest('[data-jump]'); if (j) { e.preventDefault(); $(j.dataset.jump).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }) }
  const b = e.target.closest('[data-book]'); if (b) { S.book.service = b.dataset.book; S.book.focus = b.dataset.focus || ''; delete S.book.sent; delete S.book.rid; save(); drawBook() }
});

/* Progress, shown in the starting point check */
const doneCount = () => Object.keys(S.done).length;
const lessonDone = i => LESSONS[i].a[S.pick[LESSONS[i].id]]?.[2] === 1;
const lessonsDone = () => LESSONS.filter((_, i) => lessonDone(i)).length;
const progress = id => id === 'resume' ? (S.sample ? 'Not started' : `${score()[0]} of ${score()[1].length} checks passed`) : id === 'interview' ? `${doneCount()} of ${QUESTIONS.length} practised` : `${lessonsDone()} of ${LESSONS.length} finished`;

/* Home: starting point check */
const PLACE = { resume: 'Build your resume', interview: 'Practise interview answers', softskills: 'Take a soft skills lesson' };
const drawQuiz = () => {
  const i = S.quiz.length, box = $('quiz');
  if (i < CHECK.length) box.innerHTML = `<p class="tag">Question ${i + 1} of ${CHECK.length}</p><h3>${CHECK[i].q}</h3><div class="opts">${CHECK[i].a.map((a, n) => `<button data-n="${n}">${a}</button>`).join('')}</div>${i ? '<button data-n="back">Back</button>' : ''}`;
  else {
    const order = CHECK.map((c, n) => [c.go, S.quiz[n]]).sort((a, b) => b[1] - a[1]), ready = order.every(o => !o[1]);
    box.innerHTML = `<h3>${ready ? 'You sound ready. Keep it fresh:' : 'Your order of steps'}</h3><ol class="plan">${order.map(o => `<li><a href="#${o[0]}">${PLACE[o[0]]}<span>${progress(o[0])}</span></a></li>`).join('')}</ol><button data-n="again">Answer again</button>`;
  }
};
on('quiz', 'click', e => { const n = e.target.dataset?.n; if (n == null) return; n === 'back' ? S.quiz.pop() : n === 'again' ? S.quiz = [] : S.quiz.push(+n); save(); drawQuiz() });

/* Home: small demos */
const TPL = [['modern', 'Modern'], ['classic', 'Classic'], ['compact', 'Compact']];
let demoT = 'modern', demoQ = 0;
const DEMO_ANSWER = 'I am basically a hard worker and I really like helping customers. I just think I would be a good fit for the team.';
const drawDemo = () => { $('demoSheet').innerHTML = sheet({ ...SAMPLE, name: S.dn || SAMPLE.name, job: S.dj || SAMPLE.job }, demoT) };
const drawDemoQ = () => { $('demoQ').textContent = QUESTIONS[demoQ].q };
const drawDemoA = () => { $('demoFb').innerHTML = review($('da').value, QUESTIONS[5]) };
on('demoNext', 'click', () => { demoQ = (demoQ + 5) % QUESTIONS.length; drawDemoQ() });
on('demoGo', 'click', () => { goQ(demoQ); location.hash = 'interview' });
on('dn', 'input', e => { S.dn = e.target.value; save(); drawDemo() }); on('dj', 'input', e => { S.dj = e.target.value; save(); drawDemo() });
on('demoUse', 'click', () => { if (S.sample && (S.dn || S.dj)) { S.r = { ...copyOf(BLANK), name: S.dn || '', job: S.dj || '' }; S.sample = false } if (S.sample || !S.r.sum) S.tpl = demoT; S.tab = 'details'; save(); drawAll(); location.hash = 'resume' });
on('lessonsH', 'click', e => { const b = e.target.closest('[data-les]'); if (b) { goL(+b.dataset.les); location.hash = 'softskills' } });
on('da', 'input', e => { S.da = e.target.value; save(); drawDemoA() });
const scene = i => { const l = LESSONS[i], p = S.pick[l.id], c = l.a[p];
  return `<h3>${esc(l.q)}</h3><div class="opts">${l.a.map((a, n) => `<button data-l="${i}" data-n="${n}" class="${n === p ? (a[2] ? 'yes' : 'no') : ''}">${esc(a[0])}</button>`).join('')}</div><p aria-live="polite">${c ? `<strong>${c[2] ? 'Good choice.' : 'Not the best one.'}</strong> ${esc(c[1])}${c[2] ? '' : ' Try another.'}` : ''}</p>` };
document.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b) return; S.pick[LESSONS[b.dataset.l].id] = +b.dataset.n; save(); drawHome(); drawLessons() });
const drawHome = () => { drawQuiz(); $('lessonsH').innerHTML = LESSONS.map((l, i) => `<button data-les="${i}">${l.name}<small>${lessonDone(i) ? 'Finished' : l.line}</small></button>`).join(''); $('dn').value = S.dn || ''; $('dj').value = S.dj || ''; $('dn').placeholder = SAMPLE.name; $('dj').placeholder = SAMPLE.job; $('da').value = S.da ?? DEMO_ANSWER; drawDemo(); drawDemoQ(); drawDemoA(); $('demoL').innerHTML = scene(0) };

/* Services */
const priceOf = s => s.price ? `From ${s.price}${s.per ? ' ' + s.per : ''}` : 'Ask for a quote';
const card = (s, full) => { const l = full ? s.gets : s.gets.slice(0, 4), more = s.gets.length - l.length;
  return `<div class="tile${s.gets.length ? '' : ' bare'}" ${full ? `id="service-${esc(s.id)}"` : ''}><img src="photos/${esc(s.img)}.jpg" alt="" loading="lazy" width="900" height="600"><div class="in"><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p>${l.length ? `<ul class="ticks">${l.map(g => `<li>${esc(g)}</li>`).join('')}</ul>` : ''}${more ? `<a class="rest" href="#service-${esc(s.id)}">See ${more} more</a>` : ''}<div class="foot"><span class="cost">${s.price ? `<small>From</small> ${esc(s.price)} <small>${esc(s.per)}</small>` : 'Ask for a quote'}</span><a class="btn go" href="#book" data-book="${esc(s.id)}" aria-label="Book ${esc(s.name)}">Book</a></div></div></div>` };
const drawCards = (box, f, full) => $(box).innerHTML = CONFIG.groups.filter(g => f === 'All' || g.name === f).map(g => { const l = CONFIG.services.filter(s => s.group === g.name); return `<div class="group"><div class="sec"><h3 class="gh">${esc(g.name)}</h3><p>${esc(g.line)}</p></div><div class="grid ${l.length === 3 ? 'three' : 'four'}">${l.map(s => card(s, full)).join('')}</div></div>` }).join('');
const gcard = g => `<a class="tile" href="#guide-${g.id}"><div class="in"><p class="tag">${g.topic}</p><h3>${esc(g.name)}</h3><p>${esc(g.line)}</p><p class="time">${g.mins} minute read</p></div></a>`;

/* Resume */
const lines = s => (s || '').split('\n').map(x => x.trim()).filter(Boolean);
const skillsOf = r => r.skills.split(/[,\n]/).map(x => x.trim()).filter(Boolean);
const filled = x => x.role || x.org || x.when || x.did;
const contactOf = r => [r.email, r.phone, r.city].filter(Boolean).join('  |  ');
const secs = r => [['Experience', r.exp.filter(filled)], ['Education', r.edu.filter(filled)]].filter(s => s[1].length);
const sheet = (r, t) => `<div class="sheet ${t}"><div class="hd"><h4>${esc(r.name || 'Your name')}</h4><p>${esc(r.job || 'The job you want')}</p><p>${esc(contactOf(r) || 'Email  |  Phone  |  City')}</p></div>${r.sum ? `<h5>Summary</h5><p>${esc(r.sum)}</p>` : ''}${secs(r).map(([n, l]) => `<h5>${n}</h5>` + l.map(x => `<div class="ln"><b>${esc([x.role, x.org].filter(Boolean).join(', '))}</b><span>${esc(x.when)}</span></div>${lines(x.did).length ? `<ul>${lines(x.did).map(d => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}`).join('')).join('')}${skillsOf(r).length ? `<h5>Skills</h5><p>${esc(skillsOf(r).join(', '))}</p>` : ''}</div>`;
const plain = r => [r.name, r.job, contactOf(r), r.sum && '\nSUMMARY\n' + r.sum, ...secs(r).map(([n, l]) => `\n${n.toUpperCase()}\n` + l.map(x => [[x.role, x.org, x.when].filter(Boolean).join(', '), ...lines(x.did).map(d => '- ' + d)].join('\n')).join('\n\n')), skillsOf(r).length && '\nSKILLS\n' + skillsOf(r).join(', ')].filter(Boolean).join('\n');
const WEAK = /^(responsible|worked|helped|duties|was|did|doing|my|i|the|a)\b/i;
const score = () => { const r = S.r, w = r.sum.split(/\s+/).filter(Boolean).length, d = [...r.exp].flatMap(x => lines(x.did));
  const c = [[r.name && r.job, 'Your name and the job you want are at the top'], [/\S+@\S+\.\S+/.test(r.email) && r.phone, 'Email and phone number are there'], [w >= 12 && w <= 60, 'Summary is 12 to 60 words'], [r.exp.some(filled), 'At least one job, project or volunteer role'], [d.length >= 3, 'Three or more points about what you did'], [d.length && !d.some(x => WEAK.test(x)), 'Points start with a strong verb, such as "Trained" or "Organised"'], [d.some(x => /\d/.test(x)), 'At least one point has a number in it'], [r.edu.some(filled) && skillsOf(r).length >= 5, 'Education and five or more skills are listed']];
  return [c.filter(x => x[0]).length, c] };
const STOP = new Set('about above after also been being below between both can could each from have having here into more most must need needs other our over same should some such than that the their them then there these they this those through under until very want well were what when where which while who will with would you your and are but for has its not able work working team join looking role job candidate years year experience strong good great including ensure etc using based within across per any all new'.split(' '));
const match = () => { const have = plain(S.r).toLowerCase(), n = {}; (S.ad.toLowerCase().match(/[a-z][a-z+#]{2,}/g) || []).forEach(w => { if (!STOP.has(w)) n[w] = (n[w] || 0) + 1 });
  return Object.keys(n).sort((a, b) => n[b] - n[a]).slice(0, 16).map(w => [w, have.includes(w.replace(/s$/, ''))]) };
const F = (p, label, v, area, ph) => { const id = 'r-' + p.replace(/\./g, '-'); return `<label for="${id}">${label}</label>` + (area ? `<textarea id="${id}" data-p="${p}" rows="${area}" placeholder="${ph || ''}">${esc(v)}</textarea>` : `<input id="${id}" data-p="${p}" value="${esc(v)}" placeholder="${ph || ''}">`) };
const entries = (k, a, b, did) => S.r[k].map((x, i) => `<div class="entry">${F(`${k}.${i}.role`, a, x.role)}${F(`${k}.${i}.org`, b, x.org)}${F(`${k}.${i}.when`, 'Dates', x.when, 0, '2024 to 2026')}${did ? F(`${k}.${i}.did`, 'What you did, one point per line', x.did, 4, 'Start with a verb. Add a number if you can.') : ''}<button type="button" data-del="${k}.${i}">Remove</button></div>`).join('') + `<button type="button" data-add="${k}">${S.r[k].length ? 'Add another' : 'Add ' + (did ? 'experience' : 'education')}</button>`;
const TABS = [['details', 'Details'], ['exp', 'Experience'], ['edu', 'Education'], ['skills', 'Skills'], ['check', 'Check']];
const drawChecks = () => { const [n, c] = score(); return `<h3>${n} of ${c.length} checks passed</h3><div class="meter"><i style="width:${n / c.length * 100}%"></i></div><ul class="checks">${c.map(x => `<li class="${x[0] ? 'ok' : ''}">${x[1]}${x[0] ? '' : ' (still to do)'}</li>`).join('')}</ul>` };
const drawMatch = () => { const m = match(); return m.length ? `<p>${m.filter(x => x[1]).length} of ${m.length} common words from the advert are in your resume. Add a missing one only if it is true for you.</p><div class="wordset">${m.map(x => `<span class="${x[1] ? 'ok' : ''}">${esc(x[0])}: ${x[1] ? 'found' : 'missing'}</span>`).join('')}</div>` : '' };
const drawForm = () => { const r = S.r, t = S.tab;
  $('rtabs').innerHTML = TABS.map(x => `<button type="button" role="tab" data-t="${x[0]}" aria-selected="${x[0] === t}">${x[1]}</button>`).join('');
  $('rform').innerHTML = t === 'details' ? F('name', 'Full name', r.name) + F('job', 'Job you want', r.job) + F('email', 'Email', r.email) + F('phone', 'Phone', r.phone) + F('city', 'City', r.city) + F('sum', 'Short summary', r.sum, 4, 'Who you are, what you are good at, what you want next')
    : t === 'exp' ? entries('exp', 'Role', 'Company or project', 1) : t === 'edu' ? entries('edu', 'Course or degree', 'School or college') : t === 'skills' ? F('skills', 'Skills, separated by commas', r.skills, 5, 'Excel, Customer service, Hindi')
    : `<div id="checks">${drawChecks()}</div><h3 class="gap">Compare with a job advert</h3><label for="ad">Paste the advert here</label><textarea id="ad" rows="5">${esc(S.ad)}</textarea><div id="match">${drawMatch()}</div>`;
  $('samplenote').textContent = S.sample ? 'Start from this example, or begin with a blank page.' : 'Your work is saved in this browser as you type.' };
const drawSheet = () => { $('sheet').innerHTML = sheet(S.r, S.tpl) };
on('rtabs', 'click', e => { const t = e.target.dataset.t; if (t) { S.tab = t; save(); drawForm(); $('rtabs').querySelector('[aria-selected=true]').focus() } });
on('rform', 'input', e => { const el = e.target;
  if (el.id === 'ad') { S.ad = el.value; $('match').innerHTML = drawMatch() }
  else if (el.dataset.p) { const k = el.dataset.p.split('.'), last = k.pop(); k.reduce((o, x) => o[x], S.r)[last] = el.value; if (last === 'name') S.sample = false; drawSheet() }
  save() });
on('rform', 'click', e => { const { add, del } = e.target.dataset;
  if (add) { S.r[add].push({ role: '', org: '', when: '', did: '' }); save(); drawForm(); $(`r-${add}-${S.r[add].length - 1}-role`).focus() }
  if (del) { const [k, i] = del.split('.'); withUndo('Removed', () => S.r[k].splice(i, 1)) } });
on('blank', 'click', () => withUndo('Started a blank resume', () => { S.r = copyOf(BLANK); S.sample = false; S.tab = 'details' }));
on('sample', 'click', () => withUndo('Loaded the example', () => { S.r = copyOf(SAMPLE); S.sample = true }));
on('copyR', 'click', () => copy(plain(S.r)));

/* PDF with real, selectable text */
let pdfLib;
const loadPdf = () => pdfLib ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/jspdf@4.2.1/dist/jspdf.umd.min.js'; s.onload = ok; s.onerror = () => { pdfLib = null; s.remove(); no(Error('load')) }; document.head.append(s) });
let lost = false;
const latin = s => String(s || '').replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, '-').replace(/\u2026/g, '...').replace(/\u2022/g, '-').replace(/\u20b9\s?/g, 'Rs. ').replace(/\s/g, ' ').replace(/[^\x20-\xff]/g, () => { lost = true; return '' });
const makePdf = (r, t) => {
  lost = false;
  const d = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' }), W = 595, H = 842, M = 48, font = t === 'classic' ? 'times' : 'helvetica', z = t === 'compact' ? 9.5 : 10.5, green = [36, 122, 76], navy = [27, 42, 78], ink = [28, 35, 51];
  let y = 58; const mid = t === 'classic';
  const need = h => { if (y + h > H - 42) { d.addPage(); y = 52 } };
  const text = (s, { size = z, bold, x = M, w = W - M - x, color = ink, center } = {}) => { d.setFont(font, bold ? 'bold' : 'normal'); d.setFontSize(size); const L = d.splitTextToSize(latin(s), w); L.forEach(l => { need(size * 1.4); d.setFont(font, bold ? 'bold' : 'normal'); d.setFontSize(size); d.setTextColor(...color); d.text(l, center ? W / 2 : x, y, { align: center ? 'center' : 'left' }); y += size * 1.4 }) };
  if (t === 'modern') { d.setFont(font, 'bold'); d.setFontSize(26); const a = d.splitTextToSize(latin(r.name), W - 2 * M).length; d.setFont(font, 'normal'); d.setFontSize(z); const b = d.splitTextToSize(latin(contactOf(r)), W - 2 * M).length; d.setFontSize(13); const c = r.job ? d.splitTextToSize(latin(r.job), W - 2 * M).length : 0; d.setFillColor(...navy); d.rect(0, 0, W, 60 + a * 36.4 + c * 18.2 + b * z * 1.4, 'F') }
  const hc = t === 'modern' ? [255, 255, 255] : ink;
  text(r.name, { size: t === 'compact' ? 18 : 26, bold: 1, color: hc, center: mid }); if (r.job) text(r.job, { size: t === 'compact' ? 11 : 13, color: hc, center: mid }); text(contactOf(r), { color: hc, center: mid });
  if (t === "modern") y += 34;
  const head = s => { y += 10; need(50); text(s, { size: z + 2, bold: 1, color: t === 'modern' ? green : ink }); d.setDrawColor(...(t === 'modern' ? green : [170, 180, 189])); d.line(M, y - z * 1.05, W - M, y - z * 1.05); y += 5 };
  if (r.sum) { head('Summary'); text(r.sum) }
  secs(r).forEach(([n, l]) => { head(n); l.forEach(x => { need(z * 3); const w = latin(x.when); d.setFont(font, 'normal'); d.setFontSize(z); const ww = Math.min(d.getTextWidth(w), 180), top = y, pg = d.getNumberOfPages(); text([x.role, x.org].filter(Boolean).join(', ') || ' ', { bold: 1, w: W - 2 * M - ww - 14 }); if (w) { const end = d.getNumberOfPages(); d.setPage(pg); d.setFont(font, 'normal'); d.setFontSize(z); d.setTextColor(...ink); d.text(w, W - M, top, { align: 'right', maxWidth: 180 }); d.setPage(end) } lines(x.did).forEach(p => { need(z * 1.4); d.setFillColor(...ink); d.circle(M + 6, y - z * .3, 1.4, 'F'); text(p, { x: M + 16 }) }); y += 5 }) });
  if (skillsOf(r).length) { head('Skills'); text(skillsOf(r).join(', ')) }
  return d.output('blob');
};
const savePdf = async (b, make, name) => {
  b.disabled = true; b.textContent = 'Preparing PDF';
  try {
    await loadPdf(); const data = make(), filename = (name.normalize('NFKD').replace(/[^\w ]/g, '').trim().replace(/\s+/g, '-') || 'My') + '.pdf';
    if (window.claude?.use) { const dl = await window.claude.use('downloads'); if (!dl) return toast('Downloads are not available in this view. Copy the text instead.'); await dl.save({ filename, data }) }
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000) }
    toast(lost ? 'PDF made, but it left out some letters. It supports English and Western European letters only.' : 'Your PDF is ready');
  } catch (e) { toast(e?.code === 'declined' ? 'Download cancelled' : 'The PDF could not be made. Check your connection and try again, or copy the text.') }
  finally { b.disabled = false; b.textContent = 'Download PDF' }
};
on('pdf', 'click', () => {
  if (!S.r.name.trim()) { S.tab = 'details'; drawForm(); $('r-name').focus(); return toast('Add your name first') }
  savePdf($('pdf'), () => makePdf(S.r, S.tpl), S.r.name + ' resume');
});

/* Cover letter */
const LF = ['company', 'role', 'to', 'match', 'proof', 'why'];
const letterParts = () => { const l = S.let, v = (k, ask) => l[k].trim() || '\u0001' + ask + '\u0002';
  return [`Dear ${l.to.trim() || 'Hiring Manager'},`, `I am applying for the ${v('role', 'job title')} position at ${v('company', 'company')}. ${v('match', 'your best match for the job')}`, v('proof', 'one example that proves it'), v('why', 'why this company'), 'I would welcome the chance to talk about how I can help. Thank you for your time.', `Yours sincerely,\n${S.r.name}`, contactOf(S.r)].filter(Boolean) };
const drawLetter = () => { const p = letterParts(); LF.forEach(k => { if ($('l-' + k).value !== S.let[k]) $('l-' + k).value = S.let[k] });
  $('letterout').innerHTML = p.map(x => `<p>${esc(x).replace(/\n/g, '<br>').replace(/\u0001/g, '<mark>Add ').replace(/\u0002/g, '</mark>')}</p>`).join('');
  $('letcount').textContent = countWords(p.slice(1, 5).join(' ').replace(/\u0001[^\u0002]*\u0002/g, '')) + ' words';
  $('letnote').textContent = S.letSample ? 'Start from this example, or begin with a blank letter.' : 'Your letter is saved in this browser as you type.' };
const letterReady = () => { const k = LF.find(x => x !== 'to' && !S.let[x].trim()); if (k) { $('l-' + k).focus(); toast('Fill in the highlighted parts first') } return !k };
on('letform', 'input', e => { S.let[e.target.id.slice(2)] = e.target.value; if (e.target.id === 'l-company') S.letSample = false; save(); drawLetter() });
on('letblank', 'click', () => withUndo('Started a blank letter', () => { S.let = Object.fromEntries(LF.map(k => [k, ''])); S.letSample = false }));
on('letsample', 'click', () => withUndo('Loaded the example', () => { S.let = copyOf(LETTER); S.letSample = true }));
on('copyL', 'click', () => { if (letterReady()) copy(letterParts().join('\n\n')) });
on('pdfL', 'click', () => { if (letterReady()) savePdf($('pdfL'), () => { lost = false; const d = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' }); let y = 84; d.setFont('helvetica', 'normal'); d.setFontSize(11.5); d.setTextColor(28, 35, 51);
  letterParts().forEach(p => { p.split('\n').forEach(x => d.splitTextToSize(latin(x), 451).forEach(l => { if (y > 780) { d.addPage(); y = 72 } d.text(l, 72, y); y += 17.5 })); y += 11 }); return d.output('blob') }, 'Cover letter ' + S.let.company) });

/* Job tracker */
const STAT = ['To apply', 'Applied', 'Interview', 'Offer', 'Closed'];
let tShow = 'All';
const drawJobs = () => {
  const l = S.jobs.filter(j => tShow === 'All' || j.st === tShow).sort((a, b) => (a.st === 'Closed') - (b.st === 'Closed') || (a.date || '9').localeCompare(b.date || '9'));
  chips('tfilter', ['All', ...STAT].map(s => [s, `${s} (${s === 'All' ? S.jobs.length : S.jobs.filter(j => j.st === s).length})`]), tShow, v => { tShow = v; drawJobs() });
  $('tnote').textContent = S.jobSample ? 'Try it with these example jobs, or start your own list.' : 'Every application, its status and what to do next. Saved in this browser.';
  $('tlist').innerHTML = l.map(j => { const late = j.date && j.date < today() && !['Offer', 'Closed'].includes(j.st); return `<div class="job" data-j="${j.id}"><div><strong>${esc(j.co)}</strong><span>${esc(j.role)}</span>${late ? '<span class="due"> Overdue</span>' : ''}</div><div><label for="st${j.id}">Status</label><select id="st${j.id}" data-k="st">${STAT.map(s => `<option ${s === j.st ? 'selected' : ''}>${s}</option>`).join('')}</select></div><div><label for="nx${j.id}">Next step</label><input id="nx${j.id}" data-k="next" value="${esc(j.next)}"></div><div><label for="dt${j.id}">Do it by</label><input id="dt${j.id}" type="date" data-k="date" value="${esc(j.date)}"></div><button data-rm="${j.id}" aria-label="Remove ${esc(j.co)}">Remove</button></div>` }).join('') || `<p>${S.jobs.length ? 'No jobs with this status.' : 'No jobs yet. Add the first one above.'}</p>` };
on('tlist', 'input', e => { const j = S.jobs.find(x => x.id == e.target.closest('.job')?.dataset.j), k = e.target.dataset.k; if (j && k) { j[k] = e.target.value; save() } });
on('tlist', 'change', e => { if (e.target.dataset.k !== 'next') { const id = e.target.id; drawJobs(); $(id)?.focus() } });
on('tlist', 'click', e => { const r = e.target.dataset.rm; if (r) withUndo('Removed', () => { S.jobs = S.jobs.filter(j => j.id != r) }) });
on('tform', 'submit', e => { e.preventDefault(); const v = k => $('t-' + k).value.trim(); if (!v('co') || !v('role')) { $(v('co') ? 't-role' : 't-co').focus(); return toast('Add the company and job title') }
  S.jobs.push({ id: Math.max(0, ...S.jobs.map(j => j.id)) + 1, co: v('co'), role: v('role'), st: 'To apply', next: v('next'), date: v('date') }); tShow = 'All'; S.tdraft = {}; $('tform').reset(); save(); drawJobs(); $('t-co').focus(); toast('Job added') });
on('tform', 'input', e => { (S.tdraft ||= {})[e.target.id] = e.target.value; save() });
on('tclear', 'click', () => withUndo('List emptied', () => { S.jobs = []; S.jobSample = false }));
on('tcopy', 'click', () => copy([['Company', 'Job title', 'Status', 'Next step', 'Do it by'], ...S.jobs.map(j => [j.co, j.role, j.st, j.next, j.date])].map(r => r.join('\t')).join('\n')));

/* Guides */
const drawGuide = g => { $('gindex').hidden = !!g; $('gread').hidden = !g; if (!g) return;
  const more = [...GUIDES.filter(x => x !== g && x.topic === g.topic), ...GUIDES.filter(x => x.topic !== g.topic)].slice(0, 4);
  $('gread').innerHTML = `<div class="band"><div class="wrap read"><article><a class="back" href="#guides">All guides</a><h1>${esc(g.name)}</h1><p>${esc(g.line)}</p>${g.body.map(([h, p, l]) => `<h2>${esc(h)}</h2>${p ? `<p>${esc(p)}</p>` : ''}${l ? `<ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`).join('')}</article><aside class="card box"><h2>Put it to use</h2><a class="btn go" href="#${g.tool[0]}">${esc(g.tool[1])}</a><h3>Read next</h3>${more.map(x => `<a href="#guide-${x.id}">${esc(x.name)}</a>`).join('')}</aside></div></div>` };

/* Interview practice */
let qType = 'All', left = 60, endAt = 0, tick;
const clock = () => { const t = +$('secs').value; $('clock').textContent = Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0'); $('ring').style.setProperty('--p', left / t * 100); $('ring').classList.toggle('end', left <= 0) };
const stopTimer = () => { clearInterval(tick); tick = 0; $('tgo').textContent = left > 0 && left < +$('secs').value ? 'Continue' : 'Start' };
const resetTimer = () => { left = +$('secs').value; stopTimer(); clock() };
on('tgo', 'click', () => { if (tick) return stopTimer(); if (left <= 0) left = +$('secs').value; endAt = Date.now() + left * 1000; $('tgo').textContent = 'Pause'; tick = setInterval(() => { left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000)); clock(); if (!left) { stopTimer(); $('tgo').textContent = 'Start again'; toast('Time is up. How did it go?') } }, 200) });
on('treset', 'click', resetTimer); on('secs', 'change', resetTimer);
const drawList = () => { const s = $('qs').value.trim().toLowerCase(), l = QUESTIONS.map((q, i) => [q, i]).filter(([q]) => (qType === 'All' || q.t === qType) && (q.q + q.tip).toLowerCase().includes(s));
  $('qlist').innerHTML = l.map(([q, i]) => `<button data-i="${i}" ${i === S.qi ? 'aria-current="true"' : ''}><span>${esc(q.q)}</span>${S.done[i] ? '<small>Practised</small>' : ''}</button>`).join('') || '<p style="padding:8px">No question matches. Try a shorter word.</p>';
  $('qcount').textContent = `${doneCount()} of ${QUESTIONS.length} practised` };
const countWords = s => (s.match(/\S+/g) || []).length;
const drawWords = () => { const n = countWords($('ans').value); $('words').textContent = n ? `${n} words, about ${Math.max(5, Math.round(n / 130 * 12) * 5)} seconds spoken` : '' };
const review = (a = S.ans[S.qi] || '', q = QUESTIONS[S.qi]) => { const n = countWords(a), fill = a.match(/\b(basically|actually|like|just|kind of|sort of|you know|um|uh|stuff|things)\b/gi) || [];
  const c = [[n >= 60 && n <= 260, n < 60 ? 'Too short to be convincing. Aim for 60 words or more.' : n > 260 ? 'Over two minutes when spoken. Cut it to your best example.' : 'Good length.'], [/\b(I|I'm|I've|my)\b/.test(a), 'Talks about what you did, using "I".'], [/\d|\bfor example\b|\bwhen i\b|\bfor instance\b/i.test(a), 'Includes a number or a specific example.'], [fill.length < 3, fill.length < 3 ? 'Few filler words.' : 'Filler words to cut: ' + [...new Set(fill.map(x => x.toLowerCase()))].join(', ') + '.']];
  if (q.star) c.push([/\b(result|so that|as a result|which meant|in the end|led to|improved|increased|reduced|saved|finished|learned|learnt)\b/i.test(a), 'Says what happened in the end.']);
  return `<h3>${c.filter(x => x[0]).length} of ${c.length} looking good</h3><ul class="checks">${c.map(x => `<li class="${x[0] ? 'ok' : ''}">${esc(x[1])}${x[0] || /[Tt]oo short|Over|Filler/.test(x[1]) ? '' : ' (not found yet)'}</li>`).join('')}</ul>` };
const drawQ = () => { const q = QUESTIONS[S.qi]; $('qtag').textContent = q.t; $('qtext').textContent = q.q; $('qtip').textContent = q.tip; $('qtipbox').open = false; $('ans').value = S.ans[S.qi] || ''; $('fb').innerHTML = S.done[S.qi] ? review() : ''; drawWords(); drawList(); resetTimer() };
const goQ = i => { S.qi = (i + QUESTIONS.length) % QUESTIONS.length; save(); drawQ() };
on('qlist', 'click', e => { const b = e.target.closest('button'); if (b) { goQ(+b.dataset.i); if (innerWidth < 860) $('qcard').scrollIntoView() } });
on('qs', 'input', drawList); on('prev', 'click', () => goQ(S.qi - 1)); on('next', 'click', () => goQ(S.qi + 1));
on('rand', 'click', () => goQ(S.qi + 1 + Math.floor(Math.random() * (QUESTIONS.length - 1))));
on('ans', 'input', e => { S.ans[S.qi] = e.target.value; save(); drawWords() });
on('checkA', 'click', () => { if (!$('ans').value.trim()) { $('ans').focus(); return toast('Write an answer first') } S.done[S.qi] = 1; save(); $('fb').innerHTML = review(); drawList() });

/* Soft skills */
const drawLessons = () => { const l = LESSONS[S.les], n = lessonsDone();
  $('lcount').textContent = `${n} of ${LESSONS.length} finished`; $('lbar').style.width = n / LESSONS.length * 100 + '%';
  $('llist').innerHTML = LESSONS.map((x, i) => `<button data-i="${i}" ${i === S.les ? 'aria-current="true"' : ''}><span>${x.name}<small>${x.line}</small></span>${lessonDone(i) ? '<em>Finished</em>' : ''}</button>`).join('');
  $('lesson').innerHTML = `<p class="tag">${l.name}</p><h2>${l.line}</h2><ul>${l.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul><p class="task"><strong>Try it today.</strong> ${esc(l.task)}</p>${scene(S.les)}${S.les < LESSONS.length - 1 ? `<button data-next class="${lessonDone(S.les) ? 'go' : ''}">Next: ${LESSONS[S.les + 1].name}</button>` : '<a class="btn go" href="#book" data-book="softskills">Practise with a coach</a>'}` };
const goL = i => { S.les = i; save(); drawLessons(); if (innerWidth < 860) $('lesson').scrollIntoView() };
on('llist', 'click', e => { const b = e.target.closest('button'); if (b) goL(+b.dataset.i) });
on('lesson', 'click', e => { if (e.target.closest('[data-next]')) goL(S.les + 1) });

/* Booking: the request is saved by server/index.js and read on the admin page */
let sending = false;
// The same rule is in server/index.js.
const goodPhone = s => { const d = s.replace(/\D/g, ''); return /^\+?[\d\s().-]+$/.test(s) && (s.startsWith('+') ? d.length >= 8 && d.length <= 15 : /^(0|91)?[1-9]\d{9}$/.test(d)) };
const today = () => iso(new Date());
const coached = CONFIG.services, TIMES = ['Morning', 'Afternoon', 'Evening'];
const niceDate = s => { if (!s) return ''; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) };
const rowsB = () => { const b = S.book; return [['Service', coached.find(s => s.id === b.service)?.name], ['Part of it', b.focus], ['Price', priceOf(coached.find(s => s.id === b.service))], ['Date', niceDate(b.date)], ['Time', b.time], ['Name', b.name], ['Phone number', b.phone], ['Email', b.email], ['Help with', b.msg]].filter(x => x[1]) };
const drawTicket = () => { const b = S.book;
  $('ticket').innerHTML = `<h2>${b.sent ? 'Your request is in' : 'Your request'}</h2>${b.sent ? `<p>Thank you. We have your request and will contact you on ${esc(b.phone)} to agree the time and price.</p>` : ''}<dl>${rowsB().map(x => `<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('') || '<dd>Fill in the form and your request appears here.</dd>'}</dl>${b.sent ? '<button type="button" id="anotherB">Book something else</button>' : ''}`;
  $('bsend').disabled = sending || !!b.sent; $('bsend').textContent = sending ? 'Sending' : b.sent ? 'Request sent' : 'Send booking request';
  if (b.sent) $('anotherB').onclick = () => { S.book = { service: b.service, name: b.name, phone: b.phone, email: b.email }; save(); drawBook(); $('bs').focus() } };
const drawFocus = () => { const s = coached.find(x => x.id === S.book.service); $('bfw').hidden = !s.gets.length; $('bf').innerHTML = ['<option value="">Not sure yet</option>', ...s.gets.map(g => `<option>${esc(g)}</option>`)].join(''); $('bf').value = S.book.focus || '' };
const drawBook = () => { const b = S.book; if (!coached.some(s => s.id === b.service)) { b.service = coached[0].id; b.focus = '' }
  $('bs').innerHTML = coached.map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join(''); $('bs').value = b.service; drawFocus();
  $('bd').min = today(); $('bd').value = b.date || ''; $('bn').value = b.name || ''; $('bc').value = b.phone || ''; $('be').value = b.email || ''; $('bm').value = b.msg || '';
  $('bt').innerHTML = TIMES.map((t, i) => `<label><input type="radio" id="bt${i}" name="bt" value="${t}" ${b.time === t ? 'checked' : ''}>${t}</label>`).join(''); drawTicket() };
on('bs', 'change', () => { S.book.focus = ''; save(); drawFocus(); drawTicket() });
on('bform', 'input', e => { if (e.target.id === 'bs') $('bf').value = ''; Object.assign(S.book, { service: $('bs').value, focus: $('bf').value, date: $('bd').value, name: $('bn').value.trim(), phone: $('bc').value.trim(), email: $('be').value.trim(), msg: $('bm').value.trim(), time: document.querySelector('[name=bt]:checked')?.value, sent: 0, rid: '' }); $('berr').textContent = ''; save(); drawTicket() });
on('bform', 'submit', async e => { e.preventDefault(); if (sending || S.book.sent) return; const b = S.book;
  const bad = !b.date ? ['bd', 'Choose a date.'] : b.date < today() ? ['bd', 'Choose today or a later date.'] : !b.time ? ['bt0', 'Choose a time of day.'] : !b.name ? ['bn', 'Add your name.'] : !goodPhone(b.phone || '') ? ['bc', 'Add your phone number: 10 digits, or + and the country code if it is not an Indian number.'] : b.email && !/^\S+@\S+\.\S+$/.test(b.email) ? ['be', 'Check your email address, or leave it empty.'] : 0;
  if (bad) { $('berr').textContent = bad[1]; return $(bad[0]).focus() }
  // The same id is reused if the visitor tries again, so one request is never saved twice.
  b.rid ||= [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join('');
  const rid = b.rid, svc = coached.find(s => s.id === b.service);
  sending = true; $('berr').textContent = ''; save(); drawTicket(); $('bform').inert = true;
  let ok, err = `Your request could not be sent. Check your connection and try again, or call us on +${tel}.`;
  try {
    const r = await fetch('/api/bookings', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ requestId: rid, service: svc.name, part: b.focus || '', price: priceOf(svc), date: b.date, time: b.time, name: b.name, phone: b.phone, email: b.email || '', message: b.msg || '' }) });
    const d = await r.json(); if (r.ok) ok = true; else err = d.error || err;
  } catch {}
  sending = false; $('bform').inert = false;
  if (S.book.rid === rid && ok) { S.book.sent = 1; save() }
  drawTicket();
  if (ok) $('ticket').scrollIntoView({ block: 'nearest' }); else { $('berr').textContent = err; $('bsend').focus() } });

/* About */
const tel = CONFIG.whatsapp.replace(/^91(\d{5})(\d{5})$/, '91 $1 $2');
$('contact').innerHTML = `<dl class="rates"><div><dt>WhatsApp</dt><dd><a href="https://wa.me/${esc(CONFIG.whatsapp)}" target="_blank" rel="noopener">+${esc(tel)}</a></dd></div><div><dt>Email</dt><dd><a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></dd></div>${CONFIG.location ? `<div><dt>Location</dt><dd>${esc(CONFIG.location)}</dd></div>` : ''}</dl>`;
$('footcontact').innerHTML = `<a href="https://wa.me/${esc(CONFIG.whatsapp)}" target="_blank" rel="noopener">WhatsApp +${esc(tel)}</a><br><a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`;
on('wipe', 'click', () => withUndo('Your saved work was deleted', () => { S = fresh() }));

const drawAll = () => { drawLetter(); drawJobs(); ['co', 'role', 'next', 'date'].forEach(k => { $('t-' + k).value = S.tdraft?.['t-' + k] || '' }); drawForm(); drawSheet(); chips('tpl', TPL, S.tpl, v => { S.tpl = v; save(); drawSheet() }); drawQ(); drawLessons(); drawBook(); drawHome() };
let showAll;
const start = d => {
  let old = d?.S; if (!old) try { old = JSON.parse(localStorage.getItem(KEY)) } catch {}
  if (old) S = { ...fresh(), ...old };
  const types = [['All', 'All'], ...CONFIG.groups.map(g => [g.name, g.name])];
  showAll = () => { chips('filters', types, 'All', v => drawCards('cards', v, 1)); drawCards('cards', 'All', 1) }; showAll();
  chips('filtersH', types, 'All', v => drawCards('cardsH', v)); drawCards('cardsH', 'All');
  $('toolcards').innerHTML = CONFIG.tools.map(t => `<a class="tile" href="#${t.open}"><div class="in"><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p></div></a>`).join('');
  $('prices').innerHTML = CONFIG.services.map(s => `<tr><th scope="row"><a href="#service-${s.id}">${esc(s.name)}</a></th><td>${esc(priceOf(s))}</td></tr>`).join('');
  $('tracks').innerHTML = TRACKS.map(t => `<div class="tile"><img src="photos/${t.img}.jpg" alt="${esc(t.alt)}" loading="lazy" width="900" height="600"><div class="in"><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p><ul class="ticks">${t.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul><div class="foot"><a class="btn" href="#${t.go}">${esc(t.cta)}</a></div></div></div>`).join('');
  $('guidesH').innerHTML = ['no-experience', 'match-advert', 'star', 'week-before'].map(i => gcard(GUIDES.find(g => g.id === i))).join('');
  const drawG = f => { $('gcards').innerHTML = GUIDES.filter(g => f === 'All' || g.topic === f).map(gcard).join('') };
  chips('gfilter', [['All', 'All'], ...[...new Set(GUIDES.map(g => g.topic))].map(t => [t, t])], 'All', drawG); drawG('All');
  document.querySelectorAll('[data-rel]').forEach(b => { const own = GUIDES.filter(g => g.topic === b.dataset.rel); b.innerHTML = [...own, ...GUIDES.filter(g => !own.includes(g))].slice(0, 4).map(gcard).join('') });
  const faq = l => l.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('');
  $('faqH').innerHTML = faq(FAQS); $('faqA').innerHTML = faq(FAQS);
  $('bookdesc').innerHTML = `<h2>Starting prices</h2><dl class="rates">${coached.map(s => `<div><dt>${esc(s.name)}</dt><dd>${esc(priceOf(s))}</dd></div>`).join('')}</dl>`;
  chips('demoT', TPL, demoT, v => { demoT = v; drawDemo() });
  chips('qf', [['All', 'All'], ...[...new Set(QUESTIONS.map(q => q.t))].map(t => [t, t])], 'All', v => { qType = v; drawList() });
  drawAll(); addEventListener('hashchange', route); route(true);
};
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S }));
hot?.ready ? hot.ready(start) : start(hot?.data);
}
