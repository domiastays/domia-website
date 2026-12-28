// Checks the path from an onboarding form to the website: which answers arrive, and that private ones never do.
// Google is replaced by a stand-in; nothing real is contacted. How to run: see build/tests/README.md
import assert from 'node:assert';
const BASE = (process.env.SITE_URL || 'http://127.0.0.1:8765/').replace(/\/?$/, '/');
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const ok = (name, cond, extra = '') => { console.log((cond ? 'PASS ' : 'FAIL ') + name + (cond ? '' : '  — ' + extra)); assert(cond, name); };

const PRIVATE = { p_name: 'Coruña 9F', p_addr: 'Calle Secreta 7', p_unit: 'Puerta 9F', p_cad: '1234567YH0000X0001AB', ow1_name: 'Owner Private', ow1_id: 'X1234567Z', ow1_phone: '+40700000000', ow_iban: 'ES0000000000', a_code: '4821', a_portal: '9977', e_pass: 'wifi-secret', a_park: 'plaza 33 secreta' };
const data = {
  web_name: { t: 'Casa Prueba' }, web_area: { t: 'Playa de Levante' }, web_price: { t: '95' }, p_town: { t: 'Benidorm' },
  s_type: { t: '2-bed' }, s_m2: { t: '70' }, s_max: { t: '4' }, b_rooms: { t: '2' }, h_rooms: { t: '1' },
  p_vtstat: { t: 'Granted / Acordată' }, p_vt: { t: 'VT-000001-A' }, o_view: { t: 'Partial sea / Parțial mare' }, g_beach: { t: 'Levante, 4 min' },
  e_router: { s: 'ok' }, l_ac: { s: 'ok' }, a_lift: { s: 'no' }, a_pool: { s: 'ok', t: 'No, closed' }, a_access: { s: 'ok', t: '3 steps' }, w_iron: { s: 'ok' }, a_method: { t: 'Lockbox / Cutie cu cod' },
  living_ph: { ph: ['PHOTO-LIVING-ID'] }, entry_ph: { ph: ['PHOTO-METER-ID'] }, kitchen_ph: { ph: ['VIDEO-ID'] }
};
for (const k in PRIVATE) data[k] = { s: 'ok', t: PRIVATE[k] };
let forms = [{ id: 'h03', data: { name: 'Coruña 9F', pct: 60, data } }];

const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const cors = { 'access-control-allow-origin': '*' }, asked = [];
await ctx.route('https://script.google.com/**', r => { const q = JSON.parse(r.request().postData()); return r.fulfill({ headers: cors, json: q.k !== 'TEAMKEY' ? { error: 'wrong key' } : { docs: forms } }); });
const jpg = await (await fetch(BASE + 'assets/properties/casa-poniente/casa-poniente-01.jpg')).arrayBuffer();
await ctx.route('https://lh3.googleusercontent.com/**', r => { asked.push(r.request().url()); return /VIDEO/.test(r.request().url()) ? r.fulfill({ headers: cors, contentType: 'video/mp4', body: 'x' }) : r.fulfill({ headers: cors, contentType: 'image/jpeg', body: Buffer.from(jpg) }); });
const page = await ctx.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.goto(BASE + 'admin/index.html');
await page.evaluate(async BASE => {
  const root = await navigator.storage.getDirectory(), c = await root.getDirectoryHandle('content', { create: true });
  for (const f of ['properties.json', 'site.json', 'reviews.json']) { const w = await (await c.getFileHandle(f, { create: true })).createWritable(); await w.write(await (await fetch(BASE + 'content/' + f)).blob()); await w.close(); }
  window.showDirectoryPicker = async () => root;
}, BASE);
const files = () => page.evaluate(async () => {
  let all = ''; const read = async (dir, p) => { for await (const [n, h] of dir.entries()) { all += p + n + '\n'; if (h.kind === 'directory') await read(h, p + n + '/'); else if (/\.(json|html|xml)$/.test(n)) all += await (await h.getFile()).text(); } };
  const root = await navigator.storage.getDirectory(); await read(root, '');
  return { all, homes: JSON.parse(await (await (await (await root.getDirectoryHandle('content')).getFileHandle('properties.json')).getFile()).text()).properties };
});
const save = async () => { await page.click('#editor button[type=submit]'); await page.waitForFunction(() => /^(Saved|Could not)/.test(document.querySelector('#toast').textContent)); await page.waitForSelector('#forms'); await page.evaluate(() => { document.querySelector('#toast').textContent = ''; }); };

await page.click('[data-act=pick]');
await page.fill('#forms-link', 'https://domiastays.es/tracker/'); await page.click('#forms-login button');
ok('a link without the key is refused', await page.locator('#forms-login').isVisible());
await page.fill('#forms-link', 'https://domiastays.es/tracker/?k=WRONG&s=AKfycb_test_deployment_id'); await page.click('#forms-login button');
await page.waitForSelector('#forms .err');
await page.fill('#forms-link', 'https://domiastays.es/tracker/?k=TEAMKEY&s=AKfycb_test_deployment_id'); await page.click('#forms-login button');
await page.click('[data-act=form-use]');
await page.waitForFunction(() => /1 of 2 photos/.test(document.querySelector('#from-form').textContent));
if (process.env.SHOTS) await page.screenshot({ path: process.env.SHOTS + '/form-add.png' });
ok('meter photos are never asked for', !asked.some(u => /METER/.test(u)));
await save();
let f = await files(), h = f.homes.find(x => x.id === 'casa-prueba');
ok('the facts arrive', h && h.priceFrom === 95 && h.guests === 4 && h.bedrooms === 2 && h.size === 70 && h.licence === 'VT-000001-A' && h.type === 'apartment' && h.area === 'Playa de Levante' && h.status === 'published', JSON.stringify(h));
ok('amenities follow the answers', h.amenities.slice().sort().join() === 'ac,beach-5min,parking,self-checkin,wifi', h.amenities.join());
ok('there is a first description in three languages', /2 bedrooms and 1 bathroom/.test(h.description.en) && /2 dormitorios y 1 baño/.test(h.description.es) && /2 dormitoare și 1 baie/.test(h.description.ro), JSON.stringify(h.description));
for (const k in PRIVATE) ok('private answer stays out of the website: ' + k, !f.all.includes(PRIVATE[k]));
ok('photo links and the team key stay out of the website', !/PHOTO-|VIDEO-ID|TEAMKEY/.test(f.all));
ok('the form now counts as on the website', (await page.textContent('#forms')).includes('Same as the website'));

// the person rewrites the English text; later the form changes
await page.click('.homes .home:last-child [data-act=edit]'); await page.fill('[data-f="description.en"]', 'My own words.'); await save();
data.s_max.t = '5'; data.a_lift = { s: 'ok' }; data.web_price.t = '';
await page.click('[data-act=forms-load]');
await page.waitForFunction(() => /The form has new answers/.test(document.querySelector('#forms').textContent));
await page.click('#forms [data-act=form-use][data-id=h03]');
await page.waitForSelector('#from-form');
if (process.env.SHOTS) await page.screenshot({ path: process.env.SHOTS + '/form-update.png' });
await save();
f = await files(); h = f.homes.find(x => x.id === 'casa-prueba');
ok('changed answers reach the home, an emptied one does not clear it', h.guests === 5 && h.amenities.includes('lift') && h.priceFrom === 95);
ok('own words are kept, automatic text is refreshed', h.description.en === 'My own words.' && /5 huéspedes/.test(h.description.es));
ok('photos are not brought in twice', h.photos.length === 1);

// no licence yet: stays hidden. Internal name is never used as the public one.
forms = [{ id: 'h04', data: { name: 'Eagle Tower 12-23 B', pct: 10, data: { p_name: { t: 'Eagle Tower 12-23 B' }, p_vtstat: { t: 'Applied / Depusă' }, p_vt: { t: 'VT-9' } } } }];
await page.click('[data-act=forms-load]'); await page.waitForFunction(() => /Eagle/.test(document.querySelector('#forms').textContent)); await page.click('[data-act=form-use]');
ok('a home without a granted licence starts hidden and without a public name', (await page.inputValue('[data-f=status]')) === 'hidden' && (await page.inputValue('[data-f=name]')) === '' && (await page.inputValue('[data-f=licence]')) === '');

// the form page itself shows the new section and saves on the device
const p2 = await ctx.newPage(); p2.on('pageerror', e => errors.push(e.message));
await p2.setViewportSize({ width: 390, height: 844 });
await p2.addInitScript(() => localStorage.setItem('domia-lang', 'es,en'));
await p2.goto(BASE + 'tracker/form.html#h03');
await p2.selectOption('#web_area', 'Cala de Finestrat');
ok('the form has the website section, in Spanish too', (await p2.textContent('#sec-web')).includes('Para la web') && (await p2.locator('#sec-web input[type=file]').count()) === 0);
if (process.env.SHOTS) await p2.locator('#sec-web').screenshot({ path: process.env.SHOTS + '/form-section.png' });
ok('no script errors', !errors.length, errors.join(' | '));
await browser.close();
