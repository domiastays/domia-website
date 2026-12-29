/*
 * Turns the answers of an onboarding form (tracker/form.html) into a home for the website.
 * Only the answers named below are ever read. This repository is public, so owner details, addresses,
 * door numbers, codes and WiFi passwords must never be added here.
 */
(function (g) {
  'use strict';
  var L = g.DomiaLib;

  // form photo sections that show the home itself (not meters, keys, documents)
  var PHOTO_SECTIONS = ['photos', 'living', 'kitchen', 'bed', 'bath', 'out'];
  // answers that help to write the text but are never copied into it
  var HINTS = [['g_best', 'Three best features'], ['g_beach', 'Nearest beach'], ['g_super', 'Supermarket'], ['g_rest', 'Restaurants'], ['g_centre', 'Distance to the centre'], ['b_sizes', 'Beds']];
  var EXTRAS = [
    ['w_dryer', { en: 'Tumble dryer', es: 'Secadora', ro: 'Uscător de rufe' }],
    ['w_iron', { en: 'Iron', es: 'Plancha', ro: 'Fier de călcat' }],
    ['h_hair', { en: 'Hairdryer', es: 'Secador de pelo', ro: 'Uscător de păr' }]
  ];

  function mark(id) { // short one-way mark for a photo already offered; the photo's own link must not be public
    var h = 2166136261;
    for (var i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
    return (h >>> 0).toString(36);
  }

  function read(form) {
    var d = (form && form.data) || {};
    function text(k) { return String((d[k] || {}).t || '').trim(); }
    function option(k) { return text(k).split(' / ')[0]; } // choices are saved as "English / Romanian"
    function num(k) { var n = Number(text(k)); return n > 0 ? n : 0; }
    // true = there, false = not there, null = not answered. Typing details ticks the item, so "no" as detail means no.
    function has(k) {
      var s = (d[k] || {}).s;
      if (s === 'no' || s === 'na') return false;
      return s === 'ok' ? !/^(no|nu|0)\b/i.test(text(k)) : null;
    }
    function any(a, b) { return a || b ? true : a === false && b === false ? false : null; }
    function both(a, b) { return a && b ? true : a === false || b === false ? false : null; }
    function is(k, re) { return text(k) ? re.test(option(k)) : null; }

    var kind = option('s_type');
    var type = !kind ? '' : /^Studio/.test(kind) ? 'studio' : /^Villa/.test(kind) ? 'villa' : /^Penthouse/.test(kind) ? 'penthouse' : /^Townhouse/.test(kind) ? 'house' : 'apartment';
    var area = option('web_area'), town = option('p_town');
    var walk = /(\d+)\s*(?:min|m[ií]n|'|$)/i.exec(text('g_beach'));
    var status = option('p_vtstat');
    var step = has('a_access');

    var facts = {
      name: text('web_name'), area: area === 'Other' ? '' : area, town: town === 'Other' ? '' : town, type: type,
      priceFrom: num('web_price'), bedrooms: num('b_rooms'), bathrooms: num('h_rooms'), guests: num('s_max'), size: num('s_m2'),
      licence: !status || status === 'Granted' ? text('p_vt') : ''
    };
    var amenities = {
      'sea-view': is('o_view', /^Sea$/), 'beach-5min': walk ? Number(walk[1]) <= 5 : null,
      'pool-shared': has('a_pool'), 'pool-private': has('o_ppool'), garden: has('o_garden'),
      wifi: has('e_router'), ac: has('l_ac'), heating: has('l_heat'), lift: has('a_lift'), parking: any(has('a_park'), has('a_garage')),
      kitchen: both(has('k_hob'), has('k_fridge')), coffee: has('k_coffee'), washer: has('w_wash'), dishwasher: has('k_dish'),
      tv: has('l_smart'), workspace: has('l_work'), 'self-checkin': is('a_method', /^(Lockbox|Smart lock|Keypad)$/),
      family: has('b_cot'), pets: is('g_pets', /^Yes$/), gym: has('a_gym'),
      'step-free': step && /\d/.test(text('a_access')) ? false : step // "3 steps" typed as detail is not step-free
    };
    var extras = EXTRAS.filter(function (x) { return has(x[0]); }).map(function (x) { return x[1]; });
    var photos = [];
    PHOTO_SECTIONS.forEach(function (s) { ((d[s + '_ph'] || {}).ph || []).forEach(function (id) { if (photos.indexOf(id) < 0) photos.push(id); }); });
    var hints = HINTS.filter(function (x) { return text(x[0]); }).map(function (x) { return [x[1], text(x[0])]; });
    // a balcony and a terrace are one question in the form, so the person picks which it is
    if (has('o_terr')) hints.push(['Balcony / terrace', (text('o_terr') ? text('o_terr') + ' m², ' : '') + 'tick "Private terrace" or "Balcony" below']);
    return { facts: facts, amenities: amenities, extras: extras, photos: photos, hints: hints };
  }

  var WORDS = {
    en: { bed: ['bedroom', 'bedrooms'], bath: ['bathroom', 'bathrooms'], guest: ['guest', 'guests'], short: '{type} for {guests} in {place}.', long: '{type}{with} in {place}, for up to {guests}.', w: ' with ', and: ' and ', has: 'What you will find: ' },
    es: { bed: ['dormitorio', 'dormitorios'], bath: ['baño', 'baños'], guest: ['huésped', 'huéspedes'], short: '{type} para {guests} en {place}.', long: '{type}{with} en {place}, para un máximo de {guests}.', w: ' con ', and: ' y ', has: 'Qué encontrarás: ' },
    ro: { bed: ['dormitor', 'dormitoare'], bath: ['baie', 'băi'], guest: ['oaspete', 'oaspeți'], short: '{type} pentru {guests} în {place}.', long: '{type}{with} în {place}, pentru cel mult {guests}.', w: ' cu ', and: ' și ', has: 'Ce vei găsi: ' }
  };
  // Plain first text built only from the home's own facts, so it can be rebuilt when they change.
  function autoText(home, lang) {
    if (!home.guests || !(home.area || home.town)) return { summary: '', description: '' };
    var w = WORDS[lang], t = L.HOME_TYPES.filter(function (x) { return x.key === home.type; })[0] || L.HOME_TYPES[0];
    function count(n, k) { return n + ' ' + w[k][n === 1 ? 0 : 1]; }
    var rooms = [home.bedrooms ? count(home.bedrooms, 'bed') : '', home.bathrooms ? count(home.bathrooms, 'bath') : ''].filter(Boolean);
    var v = { type: t[lang], guests: count(home.guests, 'guest'), place: [home.area, home.town].filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(', '), 'with': rooms.length ? w.w + rooms.join(w.and) : '' };
    var list = L.amenityList(home, lang).map(function (a) { return a.label.charAt(0).toLowerCase() + a.label.slice(1); });
    return { summary: L.fill(w.short, v), description: L.fill(w.long, v) + (list.length ? '\n\n' + w.has + list.join(', ') + '.' : '') };
  }

  // Lays the form over a home (changes it). Returns what changed, new photo ids and writing hints.
  // Empty answers never clear anything. Text the person wrote is kept; only the automatic text is rebuilt.
  function apply(home, formId, form) {
    var r = read(form), changes = [], before = {};
    L.LANGS.forEach(function (l) { before[l] = autoText(home, l); });
    Object.keys(r.facts).forEach(function (k) {
      var v = r.facts[k];
      if (!v || home[k] === v) return;
      changes.push([k, home[k] || '', v]); home[k] = v;
    });
    var am = home.amenities;
    L.AMENITIES.forEach(function (a) {
      var v = r.amenities[a.key], at = am.indexOf(a.key);
      if (v === true && at < 0) { am.push(a.key); changes.push(['amenity', '', a.en]); }
      if (v === false && at >= 0) { am.splice(at, 1); changes.push(['amenity', a.en, '']); }
    });
    r.extras.forEach(function (x) {
      if (home.amenitiesExtra.some(function (y) { return y.en === x.en; })) return;
      home.amenitiesExtra.push({ en: x.en, es: x.es, ro: x.ro }); changes.push(['amenity', '', x.en]);
    });
    L.LANGS.forEach(function (l) {
      var now = autoText(home, l);
      ['summary', 'description'].forEach(function (k) {
        if (!home[k] || typeof home[k] !== 'object') home[k] = { en: home[k] || '' };
        if (!home[k][l] || home[k][l] === before[l][k]) home[k][l] = now[k];
      });
    });
    var seen = (home.form && home.form.photos) || [];
    var fresh = r.photos.filter(function (id) { return seen.indexOf(mark(id)) < 0; });
    home.form = { id: formId, photos: seen.concat(fresh.map(mark)) };
    return { changes: changes, photos: fresh, hints: r.hints };
  }

  // Would the form change anything on this home?
  function differs(home, form) {
    var c = JSON.parse(JSON.stringify(home)), r = apply(c, home.form.id, form);
    return r.changes.length > 0 || r.photos.length > 0;
  }

  g.DomiaForm = { read: read, apply: apply, differs: differs, autoText: autoText };
  if (typeof module !== 'undefined' && module.exports) module.exports = g.DomiaForm;
})(typeof globalThis !== 'undefined' ? globalThis : this);
