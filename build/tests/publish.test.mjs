// Check of the manager's Publish button against a stand-in for GitHub (nothing real is contacted).
// The browser's private file system plays the website folder, with a .git/HEAD that says which version it was
// cloned at. The fake GitHub keeps files, folders (trees), versions (commits) and the main branch in memory.
// How to run: see build/tests/README.md
import { createHash } from 'node:crypto';
const BASE = (process.env.SITE_URL || 'http://127.0.0.1:8765/').replace(/\/?$/, '/');
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const results = [];
const ok = (name, cond, extra = '') => { results.push({ name, pass: !!cond, extra }); console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? '  — ' + extra : '')); };

// ---------- fake GitHub ----------
const blobs = {}, trees = {}, commits = {};
let ref = null, n = 0;
const id = () => createHash('sha1').update('id' + (n++)).digest('hex');
const putBlob = (buf) => { const sha = createHash('sha1').update(Buffer.concat([Buffer.from('blob ' + buf.length + '\0'), buf])).digest('hex'); blobs[sha] = buf; return sha; };
const putTree = (files) => { const t = id(); trees[t] = files; return t; };
const putCommit = (tree, parents) => { const c = id(); commits[c] = { tree, parents }; return c; };
const filesAt = (c) => trees[commits[c].tree];
const textAt = (c, p) => filesAt(c)[p] ? blobs[filesAt(c)[p].sha].toString() : null;

const seedList = async () => {
  const props = await (await fetch(BASE + 'content/properties.json')).json();
  const files = ['content/properties.json', 'content/site.json', 'content/reviews.json', 'index.html', 'properties.html', 'sitemap.xml', 'README.md'];
  for (const h of props.properties) {
    files.push('properties_' + h.id + '.html');
    for (const p of h.photos.slice(0, 1)) files.push('assets/properties/' + h.id + '/' + p.file);
  }
  return files;
};
const SEED = await seedList();
const seedFiles = {};
for (const f of SEED) seedFiles[f] = { sha: putBlob(Buffer.from(await (await fetch(BASE + f)).arrayBuffer())), mode: '100644' };
const C0 = putCommit(putTree(seedFiles), []);
ref = C0;

const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('PAGEERROR ' + e.message));
let calls = [];
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, accept, content-type', 'access-control-allow-methods': 'GET, POST, PATCH, OPTIONS' };
await page.route('https://api.github.com/**', async (route) => {
  const req = route.request(), url = new URL(req.url()), m = req.method(), path = url.pathname.replace('/repos/domiastays/domia-website', '');
  const json = (status, body) => route.fulfill({ status, headers: { ...CORS, 'content-type': 'application/json' }, body: JSON.stringify(body) });
  if (m === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS });
  calls.push(m + ' ' + path);
  if (req.headers()['authorization'] !== 'Bearer github_pat_TESTKEY_0123456789abcdefghij') return json(401, {});
  const body = m === 'GET' ? null : JSON.parse(req.postData() || '{}');
  let x;
  if (m === 'GET' && path === '/git/ref/heads/main') return json(200, { object: { sha: ref } });
  if (m === 'GET' && (x = path.match(/^\/git\/commits\/(\w+)$/))) return commits[x[1]] ? json(200, { tree: { sha: commits[x[1]].tree } }) : json(404, {});
  if (m === 'GET' && (x = path.match(/^\/git\/trees\/(\w+)$/))) return json(200, { truncated: false, tree: Object.entries(trees[x[1]]).map(([p, v]) => ({ path: p, mode: v.mode, type: 'blob', sha: v.sha })) });
  if (m === 'GET' && (x = path.match(/^\/git\/blobs\/(\w+)$/))) return json(200, { content: blobs[x[1]].toString('base64'), encoding: 'base64' });
  if (m === 'POST' && path === '/git/blobs') return json(201, { sha: putBlob(Buffer.from(body.content, 'base64')) });
  if (m === 'POST' && path === '/git/trees') { const f = { ...trees[body.base_tree] }; for (const e of body.tree) { if (e.sha === null) delete f[e.path]; else f[e.path] = { sha: e.sha, mode: e.mode }; } return json(201, { sha: putTree(f) }); }
  if (m === 'POST' && path === '/git/commits') return json(201, { sha: putCommit(body.tree, body.parents) });
  if (m === 'PATCH' && path === '/git/refs/heads/main') { if (commits[body.sha].parents[0] !== ref) return json(422, {}); ref = body.sha; return json(200, {}); }
  return json(404, {});
});

await page.goto(BASE + 'admin/index.html', { waitUntil: 'load' });
await page.evaluate(async ([BASE, SEED, C0]) => {
  const root = await navigator.storage.getDirectory();
  for await (const [name] of root.entries()) await root.removeEntry(name, { recursive: true });
  async function put(path, blob) {
    const parts = path.split('/'); const name = parts.pop(); let dir = root;
    for (const p of parts) dir = await dir.getDirectoryHandle(p, { create: true });
    const fh = await dir.getFileHandle(name, { create: true }); const w = await fh.createWritable(); await w.write(blob); await w.close();
  }
  for (const f of SEED) await put(f, await (await fetch(BASE + f)).blob());
  await put('.git/HEAD', 'ref: refs/heads/main\n');
  await put('.git/refs/heads/main', C0 + '\n');
  await put('.DS_Store', 'junk');
  window.showDirectoryPicker = async () => navigator.storage.getDirectory();
}, [BASE, SEED, C0]);
const read = (path) => page.evaluate(async (path) => {
  try { const parts = path.split('/'); const name = parts.pop(); let dir = await navigator.storage.getDirectory(); for (const p of parts) dir = await dir.getDirectoryHandle(p); return await (await (await dir.getFileHandle(name)).getFile()).text(); } catch (e) { return null; }
}, path);
const toastAfter = async (re) => { await page.waitForFunction((re) => { const t = document.querySelector('#toast'); return t && !t.hidden && new RegExp(re).test(t.textContent); }, re, { timeout: 30000 }); const t = await page.textContent('#toast'); await page.evaluate(() => { document.querySelector('#toast').hidden = true; }); return t; };
const DONE = '^(Published|Nothing new|Nothing was published|Add your|GitHub|Your|This folder|Someone|The website)';

await page.click('[data-act=pick]');
await page.waitForSelector('#publish:not([hidden])');
ok('Publish button shows once the folder is open', await page.isVisible('#publish'));

// 1. no key yet: Publish leads to the setup steps
await page.click('#publish');
let t = await toastAfter(DONE);
ok('without a key, Publish explains the one-time setup', /Add your publishing key/.test(t) && await page.isVisible('#token-form'), t);
ok('the setup link opens GitHub with the right permission filled in', (await page.getAttribute('#publish-help a[href*="personal-access-tokens/new"]', 'href')).includes('contents=write'));
await page.fill('#token-in', 'hello'); await page.click('#token-form button');
t = await toastAfter('look like');
ok('a wrong key is refused', /does not look like a GitHub key/.test(t));
await page.fill('#token-in', 'github_pat_TESTKEY_0123456789abcdefghij'); await page.click('#token-form button');
await toastAfter('key saved');
ok('a key can be saved', await page.isVisible('[data-act=token-del]'));

// 2. a change here (phone) and a change online (README) at the same time
const C1 = putCommit(putTree({ ...filesAt(C0), 'README.md': { sha: putBlob(Buffer.from('# Changed online\n')), mode: '100644' } }), [C0]);
ref = C1;
await page.click('[data-tab=settings]');
const phoneSel = '[data-s=phone]';
await page.fill(phoneSel, '+34 600 000 001');
await page.click('#publish');
t = await toastAfter(DONE);
ok('publishing with changes on both sides succeeds', /^Published/.test(t), t);
ok('the online change came into the folder first', (await read('README.md')) === '# Changed online\n');
ok('the new version sits on top of the online one', ref !== C1 && commits[ref].parents[0] === C1);
ok('the phone change is online', (textAt(ref, 'content/site.json') || '').includes('+34 600 000 001') && (textAt(ref, 'index.html') || '').includes('600 000 001'));
ok('the online README was kept', textAt(ref, 'README.md') === '# Changed online\n');
ok('the rebuilt pages went up too', !!filesAt(ref)['owners.html'] && !!filesAt(ref)['index.es.html']);
ok('computer junk files never go online', !filesAt(ref)['.DS_Store'] && !Object.keys(filesAt(ref)).some(p => p.startsWith('.git/')));
ok('photos are untouched', Object.keys(seedFiles).filter(p => p.startsWith('assets/')).every(p => filesAt(ref)[p] && filesAt(ref)[p].sha === seedFiles[p].sha));

// 3. nothing changed: no new version
const before = ref; calls = [];
await page.click('#publish');
t = await toastAfter(DONE);
ok('publishing again with no changes does nothing', /^Nothing new/.test(t) && ref === before && !calls.some(c => c.startsWith('POST')), t);

// 4. the same file changed here and online: stop, publish nothing
await page.evaluate(async () => { const root = await navigator.storage.getDirectory(); const w = await (await root.getFileHandle('README.md')).createWritable(); await w.write('# Changed here\n'); await w.close(); });
const C3 = putCommit(putTree({ ...filesAt(ref), 'README.md': { sha: putBlob(Buffer.from('# Changed online again\n')), mode: '100644' } }), [ref]);
ref = C3;
await page.click('#publish');
t = await toastAfter(DONE);
ok('a file changed in both places stops the publish and names it', /^Nothing was published: README\.md/.test(t) && ref === C3, t);
ok('and the folder copy is not overwritten', (await read('README.md')) === '# Changed here\n');

// 5. a new file goes online, and deleting it here deletes it online
const putLocal = (name, text) => page.evaluate(async ([name, text]) => { const root = await navigator.storage.getDirectory(); const w = await (await root.getFileHandle(name, { create: true })).createWritable(); await w.write(text); await w.close(); }, [name, text]);
await putLocal('README.md', '# Changed online again\n'); // settle the clash above the way Claude would
await putLocal('notes.txt', 'hello');
await page.click('#publish');
t = await toastAfter(DONE);
ok('a new file here goes online', /^Published 1 file/.test(t) && textAt(ref, 'notes.txt') === 'hello', t);
await page.evaluate(async () => { const root = await navigator.storage.getDirectory(); await root.removeEntry('notes.txt'); });
await page.click('#publish');
t = await toastAfter(DONE);
ok('a file deleted here is deleted online', /^Published 1 file/.test(t) && !filesAt(ref)['notes.txt'], t);

// 6. an expired key
await page.evaluate(() => { window.DomiaAdmin.state.token = 'github_pat_EXPIRED_0123456789abcdefghij'; });
await page.click('#publish');
t = await toastAfter(DONE);
ok('an expired key is explained', /did not accept your publishing key/.test(t), t);

ok('no script errors', errors.length === 0, errors.slice(0, 5).join(' || '));
await browser.close();
const failed = results.filter(r => !r.pass);
console.log('\n' + (results.length - failed.length) + '/' + results.length + ' checks passed');
process.exit(failed.length ? 1 : 0);
