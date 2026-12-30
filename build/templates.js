/*
 * Domia Stays website generator: the HTML of every page.
 * Each function returns a string. Nothing here touches files or the network.
 */
(function (g) {
  'use strict';
  var L = g.DomiaLib, esc = L.esc, tx = L.tx, icon = L.icon, fill = L.fill, money = L.money;

  // Bump when css/site.css or js/site.js change, so browsers fetch the new files.
  var ASSET_VERSION = '20261230a';

  // Site photography in assets/img (name: [width, height] of the large file).
  var IMG = {
    'benidorm-dusk': [1800, 1200], 'levante-balcon': [1800, 1126], 'levante-summer': [1600, 1200],
    'poniente-aerial': [1600, 1066], 'old-town-balcon': [1600, 1067], 'bay-from-hills': [1000, 1500],
    'bay-aerial': [1400, 933], 'cove': [1400, 933], 'palms': [1050, 1400], 'golden-hour': [933, 1400],
    'sailboats': [1400, 934], 'towers': [787, 1400], 'bay-night': [1800, 1200]
  };
  // 2026 platform fees, as in Domia's owner calculator: Airbnb host-only fee, Booking.com 15% plus payments, VRBO, card fees on direct
  var CHANNELS = [['Airbnb', 15.5], ['Booking.com', 16.5], ['direct', 3], ['VRBO', 12]];
  // typical Benidorm nightly rate (VAT included), occupancy % and nights per stay, studio to villa with pool, from the same calculator
  // [typical nightly rate, occupancy %, nights per booking, Domia commission %]: villas 24%, apartments 20%
  var HOMES = [[95, 65, 5, 20], [115, 65, 5, 20], [140, 65, 5, 20], [185, 65, 6, 20], [240, 60, 7, 24], [320, 60, 7, 24]];

  // Hand-drawn map of the bay: where each area sits, in % of the map, and whether its name goes above or below the pin.
  var MAP = {
    'Sierra Cortina': [22, 29, 'up'], 'Cala de Finestrat': [21, 70, 'down'], 'Playa de Poniente': [40, 54, 'up'],
    'Casco Antiguo': [53.5, 72, 'down'], 'Playa de Levante': [63.5, 46, 'up'], 'Rincón de Loix': [87, 66, 'up']
  };
  // Owner pages by area (owners-<id>.html): [area, photo]. Their words are ownerAreas.<id> in build/copy.js.
  var OWNER_AREAS = {
    levante: ['Playa de Levante', 'levante-summer'], poniente: ['Playa de Poniente', 'poniente-aerial'],
    'old-town': ['Casco Antiguo', 'old-town-balcon'], 'cala-de-finestrat': ['Cala de Finestrat', 'cove']
  };

  // what changes with the language besides the words in build/copy.js
  var LOC = {
    en: { og: 'en_GB', date: 'en-GB', country: 'Spain', crumbs: 'Breadcrumb', comma: false },
    es: { og: 'es_ES', date: 'es-ES', country: 'España', crumbs: 'Ruta de navegación', comma: true },
    ro: { og: 'ro_RO', date: 'ro-RO', country: 'Spania', crumbs: 'Fir de navigare', comma: true }
  };
  function loc(ctx) { return LOC[ctx.lang] || LOC.en; }
  /* "Domia Stays Group S.L." already ends with a full stop: never print two */
  function sentence(x) { x = String(x || '').trim(); return /[.!?]$/.test(x) ? x : x + '.'; }
  // The header logo: the shapes and golds of assets/brand/monogram-gold.svg, unchanged, placed inline so its parts can move.
  var PANES = ['M98.14 135.1h7.33v7.33h-7.33z', 'M108.66 135.1h7.33v7.33h-7.33z', 'M108.66 145.62h7.33v7.33h-7.33z', 'M98.14 145.62h7.33v7.33h-7.33z'];
  var MARK = '<svg class="mk" viewBox="0 0 233.34 214.95" width="40" height="37" aria-hidden="true"><defs><linearGradient id="mk-gold" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="180.47" y2="42.23"><stop offset="0" stop-color="#b38a4e"/><stop offset="1" stop-color="#fadca5"/></linearGradient><linearGradient id="mk-shine"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="mk-glow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>'
    + '<path id="mk-d" pathLength="1" d="m180.21 80.57c-14.6-40.97-58.54-43.76-77.16-43.76h-54.08v2.64h8.21c3.25 0 5.88 2.63 5.88 5.88v81.45l11.69-9.57v-77.92h27.53c11.62 0 29.21.27 48.69 17.02 21.15 18.18 28.36 62.28 10.76 92.46-5.62 9.64-12.46 15.99-19.17 20.19v-39.84l5.93 5.22 2.34-2.66-42.13-37.1-54.23 44.41 2.24 2.74 6.35-5.2v32.7c0 3.93-3.16 7.13-7.09 7.18l-4.1.05c-.29 0-.52.24-.52.52 0 .29.23.53.52.53h34.48c.29 0 .53-.23.53-.52s-.23-.52-.52-.52l-4.52-.05c-3.93-.04-7.09-3.24-7.09-7.17v-42.27l33.86-27.73 30.41 26.78v44.99c-11.23 5.87-21.38 6.06-23.86 6.02-.32 0-.57.25-.57.57s.26.58.58.57c55.53-.68 79.59-56.75 65.04-97.57z"/><path id="mk-w" d="' + PANES.join('') + '"/><clipPath id="mk-clip"><use href="#mk-d"/><use href="#mk-w"/></clipPath></defs>'
    + '<circle class="mk__glow" cx="107" cy="144" r="36" fill="url(#mk-glow)"/><g class="mk__gold" fill="url(#mk-gold)"><use href="#mk-d"/><use href="#mk-w"/></g><g class="mk__panes">' + PANES.map(function (d, i) { return '<path style="--i:' + i + '" d="' + d + '"/>'; }).join('') + '</g>'
    + '<g clip-path="url(#mk-clip)"><rect class="mk__shine" width="80" height="215" fill="url(#mk-shine)"/></g><use class="mk__line" href="#mk-d"/></svg>';

  // Small gold drawings above the Benidorm numbers on the home page, in the order of the numbers: beach, sun, the two bays, the flight.
  var STAT_PICS = [
    '<path class="dr" pathLength="1" d="M52 74 L64 26"/><path class="dr" pathLength="1" style="--d:3" d="M36 38 C 42 16, 74 6, 98 34 C 88 30, 84 32, 80 37 C 74 30, 64 29, 59 35 C 52 31, 44 33, 36 38Z"/><path class="dr" pathLength="1" style="--d:5" d="M66 74 L92 74 L108 60 M72 74 v8 M90 74 v8"/><path class="dr" pathLength="1" style="--d:2" d="M6 84 H118 C 130 84 136 78 154 78"/><path class="soft wave" d="M8 94 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0"/>',
    '<g class="rays"><path class="dr" pathLength="1" style="--d:3" d="M109.0 64.0L122.0 64.0"/><path class="dr" pathLength="1" style="--d:3.4" d="M106.8 75.1L114.2 78.2"/><path class="dr" pathLength="1" style="--d:3.8" d="M100.5 84.5L109.7 93.7"/><path class="dr" pathLength="1" style="--d:4.2" d="M91.1 90.8L94.2 98.2"/><path class="dr" pathLength="1" style="--d:4.6" d="M80.0 93.0L80.0 106.0"/><path class="dr" pathLength="1" style="--d:5" d="M68.9 90.8L65.8 98.2"/><path class="dr" pathLength="1" style="--d:5.4" d="M59.5 84.5L50.3 93.7"/><path class="dr" pathLength="1" style="--d:5.8" d="M53.2 75.1L45.8 78.2"/><path class="dr" pathLength="1" style="--d:6.2" d="M51.0 64.0L38.0 64.0"/><path class="dr" pathLength="1" style="--d:6.6" d="M53.2 52.9L45.8 49.8"/><path class="dr" pathLength="1" style="--d:7" d="M59.5 43.5L50.3 34.3"/><path class="dr" pathLength="1" style="--d:7.4" d="M68.9 37.2L65.8 29.8"/><path class="dr" pathLength="1" style="--d:7.8" d="M80.0 35.0L80.0 22.0"/><path class="dr" pathLength="1" style="--d:8.2" d="M91.1 37.2L94.2 29.8"/><path class="dr" pathLength="1" style="--d:8.6" d="M100.5 43.5L109.7 34.3"/><path class="dr" pathLength="1" style="--d:9" d="M106.8 52.9L114.2 49.8"/></g><circle class="dr" pathLength="1" cx="80" cy="64" r="21"/><path class="bg" stroke="none" d="M10 78h140v34H10z"/><path class="dr" pathLength="1" style="--d:2" d="M12 78 H148"/><path class="soft wave" d="M34 88 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0"/><path class="soft wave w2" d="M56 97 q8 -5 16 0 t16 0 t16 0"/>',
    '<path class="dr" pathLength="1" d="M4 44 C 8 82, 58 88, 68 56 L72 46 H90 L94 56 C 104 88, 150 82, 156 44"/><path class="dr" pathLength="1" style="--d:5" d="M72 46 V34 h7 V46 M79 34 V26 a5 5 0 0 1 10 0 V46 M84 21 v-6 M82 17.500 h4"/><path class="soft wave" d="M22 68 q5 -4 10 0 t10 0 t10 0"/><path class="soft wave w2" d="M106 52 q6 -4 12 0 t12 0 t12 0"/><path class="soft wave w2" d="M112 63 q6 -4 12 0 t12 0"/><g class="boat"><path class="bg" d="M28 60 h16 l-3 5 h-10z"/><path d="M35 60 V45 L44 57 H35"/></g>',
    '<path class="dr" pathLength="1" d="M66 74 C 88 70, 102 50, 118 36 C 124 31, 131 35, 134 46 C 137 58, 140 68, 148 74"/><path class="dr" pathLength="1" style="--d:4" d="M112 42 C 114 52, 110 60, 114 68 M127 42 C 126 50, 130 58, 128 66"/><path class="soft" stroke-dasharray="1 6" d="M50 65 H66"/><path class="soft wave" d="M10 76 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0"/><path class="soft wave w2" d="M42 87 q8 -5 16 0 t16 0 t16 0 t16 0"/><g class="boat"><path class="bg" d="M28 60 h16 l-3 5 h-10z"/><path d="M35 60 V45 L44 57 H35"/></g>',
    '<path class="dr" pathLength="1" d="M8 86 L38 58 L47 63 L77 20 L90 36 V47 H97 V39 L104 35 L123 61 L132 57 L152 86"/><path class="dr" pathLength="1" style="--d:3" d="M4 86 H156"/><path class="soft" d="M77 20 L72 42 L80 54 M104 35 L101 56 L108 66 M47 63 L52 74"/>',
    '<path class="soft" stroke-dasharray="1 6" d="M10 82 C 40 14, 104 8, 146 58"/><path class="dr" pathLength="1" d="M4 88 H156"/><path class="dr" pathLength="1" style="--d:2" d="M7 88 V74 h6 V88 M3 74 h14 l-2 -7 h-10z"/><g class="pin"><path class="dr" pathLength="1" style="--d:4" d="M137 88 V64 h7 a12 12 0 0 1 0 24"/><path class="dr" pathLength="1" style="--d:6" d="M134 80 L144 71 L154 80"/></g><path class="plane f" d="M13 0 C13 -1.500 11 -2 9 -2 L4 -2 L-2 -10 L-5 -10 L-2 -2 L-7 -2 L-10 -5 L-12 -5 L-10.500 0 L-12 5 L-10 5 L-7 2 L-2 2 L-5 10 L-2 10 L4 2 L9 2 C11 2 13 1.500 13 0Z"/>'
  ];

  // Closing section: the Benidorm skyline (Intempo, Gran Hotel Bali, old town church, Puig Campana, the island). WINS are its lit windows, "x,y", in the order they come on.
  var WINS = '502.9,145 618.9,130 397.1,140 768.5,172 912.1,151 521.0,112 405.4,127 493.8,123 967.2,172 606.7,149 711.5,64 744.5,154 711.5,136 427.6,159 637.2,171 315.4,145 306.1,167 704.5,73 511.9,189 647.6,160 668.3,125 493.8,68 704.5,163 606.7,182 143.4,178 324.7,134 457.9,178 134.1,139 543.2,145 182.1,157 199.4,146 704.5,100 306.1,145 1127,156 1184,152 190.7,157 25.1,175 69.9,136 502.9,90 190.7,179 688.3,168 967.2,150 346.3,175 597.4,160 877.7,146 315.4,167 869.4,157 521.0,90 502.9,189 711.5,91 637.2,149 921.4,184 315.4,178 751.5,181 744.5,91 25.1,162 511.9,90 704.5,64 427.6,170 744.5,73 711.5,154 789.2,152 704.5,172 744.5,190 806.1,170 457.9,139 597.4,182 877.7,168 1204,152 609.9,104 1005.1,163 445.2,148 306.1,156 751.5,163 577.6,158 751.5,46 842.5,126 751.5,100 436.4,137 688.3,157 511.9,156 893.1,155 190.7,146 493.8,101 379.6,162 369.2,173 930.7,173 1021.7,163 711.5,55 502.9,101 33.4,149 261.6,180 466.9,126 711.5,145 606.7,127 815.4,170 711.5,163 521.0,123 877.7,124 397.1,127 405.4,153 199.4,168 912.1,173 521.0,68 1165,150 281.4,148 751.5,91 553.6,145 143.4,139 427.6,137 647.6,171 744.5,127 588.1,149 107.4,186 324.7,189 78.9,175 680.5,157 511.9,134 744.5,46 768.5,139 511.9,79 744.5,118 647.6,149 704.5,154 806.1,181 606.7,171 543.2,189 711.5,190 967.2,139 921.4,173 543.2,156 1021.7,174 637.2,160 346.3,123 861.1,168 502.9,123 789.2,113 751.5,127 553.6,178 744.5,136 751.5,172 1165,136 379.6,151 618.9,143 751.5,145 588.1,127 588.1,160 1147,160 711.5,118 1223,157 281.4,135 511.9,178 711.5,73 618.9,156 618.9,117 521.0,101 521.0,178 521.0,79 502.9,112 815.4,181 704.5,118 273.1,161 369.2,151 511.9,123 346.3,188 799.6,113 199.4,157 261.6,147 751.5,118 606.7,160 977.6,139 668.3,151 751.5,154 511.9,167 711.5,82 711.5,127 543.2,178 33.4,188 134.1,178 511.9,101 711.5,109 824.7,170 877.7,157 436.4,181 1195,152 493.8,189 704.5,181 261.6,158 954.9,170';
  var SKY = '<svg class="sky" viewBox="0 0 1440 232" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle class="sun" cx="1010" cy="120" r="46"/><path class="mt" d="M0 170L90 128L150 142L250 74L292 98V114H312V100L340 92L420 142L520 124L640 158L760 134L900 162L1060 146L1100 160M1300 196C1336 190 1360 164 1384 152C1396 147 1404 152 1410 166C1416 180 1424 192 1440 196"/><g class="blds"><path class="bk" pathLength="1" style="--x:0" d="M20 200V140H50V200"/><path class="bk" pathLength="1" style="--x:1" d="M64 200V114H88V200"/><path class="bk" pathLength="1" style="--x:2" d="M128 200V130H162V200"/><path class="bk" pathLength="1" style="--x:3" d="M214 200V102H240V200"/><path class="bk" pathLength="1" style="--x:4" d="M268 200V126H298V200"/><path class="bk" pathLength="1" style="--x:5" d="M330 200V88H356V200"/><path class="bk" pathLength="1" style="--x:6" d="M392 200V118H422V200"/><path class="bk" pathLength="1" style="--x:7" d="M452 200V104H476V200"/><path class="bk" pathLength="1" style="--x:8" d="M560 200V110H588V200"/><path class="bk" pathLength="1" style="--x:9" d="M604 200V82H628V200"/><path class="bk" pathLength="1" style="--x:10" d="M652 200V116H678V200"/><path class="bk" pathLength="1" style="--x:11" d="M782 200V104H810V200"/><path class="bk" pathLength="1" style="--x:12" d="M836 200V78H862V200"/><path class="bk" pathLength="1" style="--x:13" d="M888 200V120H918V200"/><path class="bk" pathLength="1" style="--x:14" d="M940 200V96H964V200"/><path class="fr" pathLength="1" style="--x:15" d="M702 200V36H758V200M718 200V36M742 200V36M718 36L728 78H732L742 36"/><path class="fr" pathLength="1" style="--x:16" d="M40 200V156H68V200"/><path class="fr" pathLength="1" style="--x:0" d="M94 200V144H124V200"/><path class="fr" pathLength="1" style="--x:1" d="M168 200V140C168 124 188.0 120 208 120V200"/><path class="fr" pathLength="1" style="--x:2" d="M244 200V138H272V200"/><path class="fr" pathLength="1" style="--x:3" d="M300 200V122H309.5V108H324.5V122H334V200"/><path class="fr" pathLength="1" style="--x:4" d="M362 200V142H390V200"/><path class="fr" pathLength="1" style="--x:5" d="M422 200V128H454V200M438.0 128v-14"/><path class="fr" pathLength="1" style="--x:6" d="M488 200V56H499.8V42H518.2V56H530V200"/><path class="fr" pathLength="1" style="--x:7" d="M536 200V136H564V200"/><path class="fr" pathLength="1" style="--x:8" d="M582 200V118H616V200"/><path class="fr" pathLength="1" style="--x:9" d="M630 200V140H658V200"/><path class="fr" pathLength="1" style="--x:10" d="M676 200V126H696V200"/><path class="fr" pathLength="1" style="--x:11" d="M764 200V130H784V200"/><path class="fr" pathLength="1" style="--x:12" d="M800 200V142C800 126 817.0 122 834 122V200"/><path class="fr" pathLength="1" style="--x:13" d="M856 200V104H886V200M871.0 104v-14"/><path class="fr" pathLength="1" style="--x:14" d="M906 200V142H940V200"/><path class="fr" pathLength="1" style="--x:15" d="M960 200V130H988V200"/><path class="fr" pathLength="1" style="--x:16" d="M1000 200V154H1030V200"/><path class="fr" pathLength="1" style="--x:9" d="M1086 200C1100 176 1120 168 1140 168H1236C1258 168 1274 184 1284 200M1120 170V150H1140V168M1140 156H1158V168M1160 168V128h14V168M1158 128h18l-9 -12zM1167 116v-8M1163 111h8M1178 168V146H1212V168M1178 146C1180 126 1210 126 1212 146M1195 131v-9M1216 168V152H1234V168"/></g><g class="wins">' + WINS.split(' ').map(function (w, i) { w = w.split(','); return '<rect x="' + w[0] + '" y="' + w[1] + '" width="3.2" height="4.4" style="--i:' + i % 60 + '"' + (i % 9 ? '' : ' class="tw"') + '/>'; }).join('') + '</g><path class="palms" d="M74 200q-3 -15 1 -30M75 170q-9 -8 -16 1M75 170q-5 -12 -13 -9M75 170q3 -12 11 -10M75 170q9 -9 17 0M75 170q8 -1 11 8M75 170q-8 0 -10 8M154 200q-3 -18 1 -36M155 164q-9 -8 -16 1M155 164q-5 -12 -13 -9M155 164q3 -12 11 -10M155 164q9 -9 17 0M155 164q8 -1 11 8M155 164q-8 0 -10 8M284 200q-3 -14 1 -28M285 172q-9 -8 -16 1M285 172q-5 -12 -13 -9M285 172q3 -12 11 -10M285 172q9 -9 17 0M285 172q8 -1 11 8M285 172q-8 0 -10 8M404 200q-3 -17 1 -34M405 166q-9 -8 -16 1M405 166q-5 -12 -13 -9M405 166q3 -12 11 -10M405 166q9 -9 17 0M405 166q8 -1 11 8M405 166q-8 0 -10 8M566 200q-3 -19 1 -38M567 162q-9 -8 -16 1M567 162q-5 -12 -13 -9M567 162q3 -12 11 -10M567 162q9 -9 17 0M567 162q8 -1 11 8M567 162q-8 0 -10 8M690 200q-3 -13 1 -26M691 174q-9 -8 -16 1M691 174q-5 -12 -13 -9M691 174q3 -12 11 -10M691 174q9 -9 17 0M691 174q8 -1 11 8M691 174q-8 0 -10 8M780 200q-3 -17 1 -34M781 166q-9 -8 -16 1M781 166q-5 -12 -13 -9M781 166q3 -12 11 -10M781 166q9 -9 17 0M781 166q8 -1 11 8M781 166q-8 0 -10 8M894 200q-3 -15 1 -30M895 170q-9 -8 -16 1M895 170q-5 -12 -13 -9M895 170q3 -12 11 -10M895 170q9 -9 17 0M895 170q8 -1 11 8M895 170q-8 0 -10 8M1046 200q-3 -18 1 -36M1047 164q-9 -8 -16 1M1047 164q-5 -12 -13 -9M1047 164q3 -12 11 -10M1047 164q9 -9 17 0M1047 164q8 -1 11 8M1047 164q-8 0 -10 8M1066 200q-3 -13 1 -26M1067 174q-9 -8 -16 1M1067 174q-5 -12 -13 -9M1067 174q3 -12 11 -10M1067 174q9 -9 17 0M1067 174q8 -1 11 8M1067 174q-8 0 -10 8"/><path class="shore" d="M0 200H1290"/><g class="boat"><path d="M0 0h26l-5 8h-16zM12 0V-24L26 -4H12M9 0V-18L0 -4H9"/></g><path class="sea" d="M-40 212' + new Array(39).join('q10 -6 20 0t20 0') + '"/><path class="sea s2" d="M-60 222' + new Array(29).join('q14 -6 28 0t28 0') + '"/></svg>';

  // "300+" or "45 min" as rolling digits, with the plain text for screen readers. Anything else is shown as written.
  function statFigure(text) {
    var m = /^(\d+)(\+?)\s*(\D*)$/.exec(text);
    if (!m) return '<span class="num">' + esc(text) + '</span>';
    var reels = m[1].split('').map(function (c, i) {
      var s = '', n = +c + 11;
      for (var k = 0; k < n; k++) s += '<b>' + k % 10 + '</b>';
      return '<span class="reel" style="--d:' + i + '"><i style="--n:' + n + '">' + s + '</i></span>';
    }).join('');
    return '<span class="num"><span class="sr">' + esc(text) + '</span><span class="num__in" aria-hidden="true">' + reels + (m[2] ? '<span class="num__plus">+</span>' : '') + (m[3] ? '<span class="num__unit">' + esc(m[3]) + '</span>' : '') + '</span></span>';
  }

  function siteImg(name, alt, sizes, opts) {
    opts = opts || {};
    var d = IMG[name], sw = Math.min(900, d[0]);
    return '<img' + (opts.cls ? ' class="' + opts.cls + '"' : '') + ' src="assets/img/' + name + '.jpg" srcset="assets/img/' + name + '-sm.jpg ' + sw + 'w, assets/img/' + name + '.jpg ' + d[0] + 'w" sizes="' + sizes + '" width="' + d[0] + '" height="' + d[1] + '" alt="' + esc(alt) + '"' +
      (opts.eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"') + '>';
  }

  function homePhoto(home, photo, alt, sizes, opts) {
    opts = opts || {};
    var w = photo.w || 1600, h = photo.h || 1200, sw = Math.min(800, w);
    return '<img' + (opts.cls ? ' class="' + opts.cls + '"' : '') + ' src="' + esc(L.photoPath(home, photo, !!opts.small)) + '" srcset="' + esc(L.photoPath(home, photo, true)) + ' ' + sw + 'w, ' + esc(L.photoPath(home, photo)) + ' ' + w + 'w" sizes="' + sizes + '" width="' + w + '" height="' + h + '" alt="' + esc(alt) + '"' +
      (opts.eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"') + '>';
  }

  function photoAlt(ctx, home, photo, i) {
    return tx(photo.alt, ctx.lang) || (home.name + ', ' + fill(ctx.t.homePage.photoN, { i: i + 1, n: home.photos.length }).toLowerCase());
  }

  function bedsText(ctx, home) {
    var f = ctx.t.facts;
    if (!home.bedrooms) return f.studio;
    return fill(home.bedrooms === 1 ? f.bed1 : f.bedN, { n: home.bedrooms });
  }
  function bathsText(ctx, home) { var f = ctx.t.facts; return fill(home.bathrooms === 1 ? f.bath1 : f.bathN, { n: home.bathrooms }); }
  function sleepsText(ctx, home) { return fill(ctx.t.facts.sleeps, { n: home.guests }); }

  function priceHtml(ctx, home, cls) {
    if (!home.priceFrom) return '';
    return '<p class="' + (cls || 'price') + '"><span>' + ctx.t.price.from + '</span> <b>' + money(home.priceFrom) + '</b> <span>' + ctx.t.price.night + '</span></p>';
  }

  function wa(ctx, text) { return esc(L.waLink(ctx.site, text)); }

  /* ---------- page shell ---------- */

  function head(ctx, o) {
    var site = ctx.site, t = ctx.t, s = '';
    var canonical = L.abs(site, ctx.file);
    var ogImage = o.image || 'assets/brand/share-card.jpg';
    s += '<!doctype html>\n<html lang="' + ctx.lang + '">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="color-scheme" content="only light">\n<meta name="darkreader-lock">\n';
    s += '<title>' + esc(o.title) + '</title>\n<meta name="description" content="' + esc(o.desc || '') + '">\n';
    if (o.noindex) s += '<meta name="robots" content="noindex">\n';
    if (canonical && !o.noindex) {
      s += '<link rel="canonical" href="' + esc(canonical) + '">\n';
      L.LANGS.forEach(function (l) { s += '<link rel="alternate" hreflang="' + l + '" href="' + esc(L.abs(site, ctx.alt[l])) + '">\n'; });
      s += '<link rel="alternate" hreflang="x-default" href="' + esc(L.abs(site, ctx.alt.en)) + '">\n';
    }
    s += '<meta property="og:type" content="website">\n<meta property="og:site_name" content="' + esc(site.name) + '">\n';
    s += '<meta property="og:title" content="' + esc(o.title) + '">\n<meta property="og:description" content="' + esc(o.desc || '') + '">\n';
    s += '<meta property="og:locale" content="' + loc(ctx).og + '">\n';
    if (canonical) s += '<meta property="og:url" content="' + esc(canonical) + '">\n';
    s += '<meta property="og:image" content="' + esc(L.abs(site, ogImage) || ogImage) + '">\n' + (o.image ? '' : '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n') + '<meta name="twitter:card" content="summary_large_image">\n';
    s += '<meta name="theme-color" content="#0F2740">\n';
    s += '<link rel="icon" href="assets/brand/monogram-tile.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png">\n';
    s += '<link rel="preload" href="assets/fonts/cormorant-garamond-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>\n';
    s += '<link rel="preload" href="assets/fonts/dm-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>\n';
    (o.preloads || (o.preloadImage ? [o.preloadImage] : [])).forEach(function (pl) {
      s += '<link rel="preload" as="image" href="' + esc(pl.src) + '"' + (pl.srcset ? ' imagesrcset="' + esc(pl.srcset) + '" imagesizes="' + esc(pl.sizes) + '"' : '') + (pl.media ? ' media="' + esc(pl.media) + '"' : '') + '>\n';
    });
    s += '<link rel="stylesheet" href="css/site.css?v=' + ASSET_VERSION + '">\n';
    var ld = (o.jsonld || []).slice();
    if (canonical && !o.noindex && ctx.file.indexOf('index.') !== 0) {
      ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: site.name, item: L.abs(site, L.pageFile('index', ctx.lang)) }, { '@type': 'ListItem', position: 2, name: o.title.split(' | ')[0], item: canonical }] });
    }
    ld.forEach(function (j) { s += '<script type="application/ld+json">' + JSON.stringify(j).replace(/</g, '\\u003c') + '</script>\n'; });
    s += '</head>\n';
    return s;
  }

  function header(ctx) {
    var t = ctx.t, s = '';
    var items = [['properties', t.nav.homes], ['benidorm', t.nav.benidorm], ['owners', t.nav.owners], ['about', t.nav.about], ['contact', t.nav.contact]];
    function cur(key) { return ctx.section === key ? ' aria-current="page"' : ''; }
    var links = items.map(function (it) { return '<a href="' + ctx.href(it[0]) + '"' + cur(it[0]) + '>' + esc(it[1]) + '</a>'; }).join('');
    var langs = L.LANGS.map(function (l) {
      return '<a href="' + esc(ctx.alt[l]) + '" lang="' + l + '" hreflang="' + l + '"' + (l === ctx.lang ? ' aria-current="true"' : '') + '>' + l.toUpperCase() + '</a>';
    }).join('');
    s += '<a class="skip" href="#main">' + esc(t.skip) + '</a>\n';
    s += '<header class="hdr">\n<div class="wrap hdr__in">\n';
    s += '<a class="brand" href="' + ctx.href('index') + '" aria-label="' + esc(ctx.site.name) + '">' + MARK + '<span>' + esc(ctx.site.name) + '</span></a>\n';
    s += '<nav class="nav" aria-label="' + esc(t.nav.main) + '">' + links + '</nav>\n';
    s += '<div class="hdr__tools"><div class="lang" role="group" aria-label="' + esc(t.nav.language) + '">' + langs + '</div>';
    s += '<a class="btn btn--ghost btn--sm hdr__wa" href="' + wa(ctx, t.wa.general) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(t.wa.short) + '</a>';
    s += '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><span class="menu-btn__open">' + icon('menu') + '<span class="sr">' + esc(t.nav.menu) + '</span></span><span class="menu-btn__close">' + icon('close') + '<span class="sr">' + esc(t.nav.close) + '</span></span></button></div>\n';
    s += '</div>\n';
    s += '<div class="menu" id="menu" hidden>\n<div class="wrap menu__in">\n<nav class="menu__nav" aria-label="' + esc(t.nav.menu) + '">' + links + '<a href="' + ctx.href('guest-info') + '"' + cur('guest-info') + '>' + esc(t.nav.guest) + '</a></nav>\n';
    s += '<div class="menu__foot"><a class="btn btn--gold" href="' + wa(ctx, t.wa.general) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(t.wa.cta) + '</a><a class="menu__tel" href="' + esc(L.telLink(ctx.site)) + '">' + esc(ctx.site.phone) + '</a><div class="lang" role="group" aria-label="' + esc(t.nav.language) + '">' + langs + '</div></div>\n';
    s += '</div>\n</div>\n</header>\n';
    return s;
  }

  function footer(ctx) {
    var t = ctx.t, site = ctx.site, s = '';
    function a(key, label) { return '<li><a href="' + ctx.href(key) + '">' + esc(label) + '</a></li>'; }
    s += '<footer class="ftr">\n<div class="wrap">\n<div class="ftr__top">\n';
    s += '<div class="ftr__brand"><a href="' + ctx.href('index') + '"><img src="assets/brand/logo-gold.svg" alt="' + esc(sentence(site.legalName) + ' ' + site.tagline) + '" width="208" height="143" loading="lazy"></a><p>' + esc(t.footer.blurb) + '</p></div>\n';
    s += '<div class="ftr__col"><h2>' + esc(t.footer.stay) + '</h2><ul>' + a('properties', t.nav.homes) + a('benidorm', t.nav.benidorm) + a('guest-info', t.nav.guest) + '</ul></div>\n';
    s += '<div class="ftr__col"><h2>' + esc(t.footer.owners) + '</h2><ul>' + a('owners', t.footer.management) + a('owner-calculator', t.nav.calc) + '</ul></div>\n';
    s += '<div class="ftr__col"><h2>' + esc(t.footer.company) + '</h2><ul>' + a('about', t.nav.about) + a('contact', t.nav.contact) + '</ul></div>\n';
    s += '<div class="ftr__col ftr__contact"><h2>' + esc(t.footer.contact) + '</h2><ul>';
    s += '<li><a href="' + wa(ctx, t.wa.general) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(site.phone) + '</a></li>';
    s += '<li><a href="mailto:' + esc(site.email) + '">' + icon('mail') + esc(site.email) + '</a></li>';
    s += '<li><span>' + icon('pin') + esc(site.locality + ', ' + site.postalCode + ', ' + loc(ctx).country) + '</span></li>';
    [['instagram', 'Instagram'], ['facebook', 'Facebook']].forEach(function (x) {
      if (L.webUrl(site[x[0]])) s += '<li><a href="' + esc(L.webUrl(site[x[0]])) + '" target="_blank" rel="noopener">' + icon('external') + x[1] + '</a></li>';
    });
    s += '</ul></div>\n</div>\n';
    s += '<div class="ftr__bar"><span>© ' + ctx.year + ' ' + esc(sentence(site.legalName)) + ' ' + esc(t.footer.rights) + '.</span><span class="ftr__legal"><a href="' + ctx.href('legal') + '">' + esc(t.footer.legal) + '</a><a href="' + ctx.href('privacy') + '">' + esc(t.footer.privacy) + '</a></span><span class="ftr__tag">' + esc(site.tagline) + '</span></div>\n';
    s += '</div>\n</footer>\n';
    return s;
  }

  function page(ctx, o, body) {
    var s = head(ctx, o);
    s += '<body class="' + (o.bodyClass || '') + (o.bar ? ' has-bar' : '') + '">\n' + header(ctx);
    s += '<main id="main">\n' + body + '</main>\n' + footer(ctx);
    if (o.bar) s += o.bar;
    else if (o.fab !== false) s += '<a class="fab" href="' + wa(ctx, ctx.t.wa.general) + '" target="_blank" rel="noopener" aria-label="' + esc(ctx.t.wa.cta) + '">' + icon('whatsapp') + '</a>\n';
    s += '<script src="js/site.js?v=' + ASSET_VERSION + '" defer></script>\n</body>\n</html>\n';
    return s;
  }

  /* ---------- shared pieces ---------- */

  function card(ctx, home, opts) {
    opts = opts || {};
    var cover = home.photos[0], s = '';
    var tag = home.example ? ctx.t.homes.exampleTag : tx(home.tag, ctx.lang);
    s += '<li class="card" data-area="' + esc(home.area) + '" data-guests="' + home.guests + '" data-beds="' + home.bedrooms + '" data-price="' + home.priceFrom + '" data-order="' + opts.index + '">';
    s += '<a class="card__link" href="' + ctx.homeHref(home) + '">';
    s += '<div class="card__media">' + (cover ? homePhoto(home, cover, photoAlt(ctx, home, cover, 0), opts.sizes || '(min-width: 1000px) 30vw, (min-width: 640px) 46vw, 88vw', { small: true, eager: opts.eager }) : '<span class="card__nophoto">' + icon('home') + '</span>');
    // a second photo that fades in when the pointer rests on the card (decorative: the cover already has the description)
    if (cover && home.photos[1]) s += homePhoto(home, home.photos[1], '', opts.sizes || '(min-width: 1000px) 30vw, (min-width: 640px) 46vw, 88vw', { small: true, cls: 'card__alt' });
    if (tag) s += '<span class="card__tag">' + esc(tag) + '</span>';
    s += '</div>';
    s += '<div class="card__body"><div class="card__row"><' + (opts.h || 'h3') + ' class="card__name">' + esc(home.name) + '</' + (opts.h || 'h3') + '>' + priceHtml(ctx, home, 'card__price') + '</div>';
    s += '<p class="card__meta">' + esc(home.area) + '</p>';
    s += '<p class="card__facts">' + esc(bedsText(ctx, home) + ', ' + sleepsText(ctx, home).toLowerCase()) + '</p>';
    if (opts.summary && tx(home.summary, ctx.lang)) s += '<p class="card__sum">' + esc(tx(home.summary, ctx.lang)) + '</p>';
    s += '</div></a></li>';
    return s;
  }

  function closing(ctx, title, text, waText) {
    var t = ctx.t;
    return '<section class="closing">\n<div class="wrap">\n<h2 class="h2">' + esc(title || t.cta.title) + '</h2>\n' +
      '<p class="lead">' + esc(text || t.cta.text) + '</p><p class="btns"><a class="btn btn--navy" href="' + wa(ctx, waText || t.wa.general) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(t.wa.cta) + '</a><a class="btn btn--ghost" href="' + ctx.href('contact') + '">' + esc(t.cta.contact) + '</a></p>\n</div>\n' + SKY + '\n</section>\n';
  }

  function stars(ctx, n) {
    n = Math.max(1, Math.min(5, Math.round(Number(n) || 5)));
    var s = '<span class="stars" role="img" aria-label="' + esc(fill(ctx.t.reviews.stars, { n: n })) + '">';
    for (var i = 0; i < n; i++) s += icon('star');
    return s + '</span>';
  }

  function reviewList(ctx, list) {
    return '<ul class="reviews">' + list.map(function (r) {
      var meta = [r.origin, r.source ? fill(ctx.t.reviews.via, { source: r.source }) : '', r.date].filter(Boolean).join(', ');
      return '<li class="review"><figure>' + stars(ctx, r.rating) + '<blockquote><p>' + esc(tx(r.text, ctx.lang)) + '</p></blockquote><figcaption><b>' + esc(r.author) + '</b>' + (meta ? '<span>' + esc(meta) + '</span>' : '') + '</figcaption></figure></li>';
    }).join('') + '</ul>';
  }

  function pageHead(ctx, o) {
    var s = '<section class="phead' + (o.navy ? ' navy' : '') + '">\n<div class="wrap">\n';
    if (o.crumb) s += '<nav class="crumbs" aria-label="' + loc(ctx).crumbs + '"><a href="' + o.crumb.href + '">' + esc(o.crumb.label) + '</a><span aria-hidden="true">/</span><span>' + esc(o.crumbHere) + '</span></nav>\n';
    s += '<h1 class="h1">' + esc(o.h1) + '</h1>\n' + (o.lead ? '<p class="lead phead__lead">' + esc(o.lead) + '</p>\n' : '') + (o.extra || '') + '</div>\n</section>\n';
    return s;
  }

  function areaInfo(ctx, area) {
    var list = ctx.t.benidorm.areas;
    for (var i = 0; i < list.length; i++) if (list[i].key === area) return list[i];
    return null;
  }

  // pins: [area, visible name, pill HTML, opening tag, closing tag]
  function bayMap(ctx, pins) {
    return '<div class="map"><svg class="map__art" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path class="map__land" d="M0 0H100V57C93 56 89 51 85 46C83 43 81 42 80 40C75 29 62 27 57 37L55.500 43L52 43.500L50.500 38C46 28 35 29 30 41C29 45.500 27.500 45.500 26.500 43C25 37.500 18 37 15.500 42C11 46 5 43 0 45Z"/><path class="map__hill" d="M0 9L8 6L13 8L24 2L28 4.500V7H31V5.500L43 10L57 6L70 10L84 5L100 9V13C84 17 70 14 56 16C40 18 28 14 14 17C8 18 4 16 0 17ZM100 26V50C96 46 93 42 93 37C93 32 96 28 100 26Z"/><path class="map__sand" d="M80 40C75 29 62 27 57 37M50.500 38C46 28 35 29 30 41M26.500 43C25 37.500 18 37 15.500 42"/><path class="map__isle" d="M61 56.500L64 52.500L68 56.500Z"/><path class="map__wave" d="M36 52q1.500-1 3 0t3 0t3 0M67 45q1.500-1 3 0t3 0t3 0M6 55q1.500-1 3 0t3 0t3 0"/></svg>'
      + '<span class="map__isl" aria-hidden="true">' + esc(ctx.t.homes.mapIsland) + '</span>'
      + pins.map(function (p) { var m = MAP[p[0]]; return p[3].replace('>', ' class="pin pin--' + m[2] + '" style="left:' + m[0] + '%;top:' + m[1] + '%">') + '<span class="pin__name">' + esc(p[1]) + '</span><span class="pin__pill">' + p[2] + '</span>' + p[4]; }).join('') + '</div>\n';
  }

  /* ---------- the guest and owner app: phones with real screens, example data ---------- */

  var APP_SCREENS = { g: ['stay', 'home', 'explore', 'help'], o: ['month', 'money', 'dates'] };
  // On the home page two plain radio buttons switch between guests and owners (site.css shows the chosen list, so
  // it works without scripts). The owners page shows only the owner screens.
  function appShow(ctx, ownersOnly) {
    var a = ctx.t.app;
    function phones(k) {
      return '<ul class="phones phones--' + k + '" tabindex="0" aria-label="' + esc(k === 'g' ? a.guests : a.owners) + '">' + a[k].map(function (it, i) {
        return '<li><div class="phone"><img src="assets/app/' + k + '-' + APP_SCREENS[k][i] + '-' + ctx.lang + '.webp" width="640" height="1313" alt="" loading="lazy" decoding="async"></div><h3 class="h3">' + esc(it[0]) + '</h3><p>' + esc(it[1]) + '</p></li>';
      }).join('') + '</ul>\n';
    }
    var s = '<section class="sec navy appshow" id="app">\n<div class="wrap">\n<div class="sechead sechead--stack"><span class="appshow__soon">' + esc(a.soon) + '</span><h2 class="h2">' + esc(ownersOnly ? a.ownersTitle : a.title) + '</h2><p class="lead">' + esc(ownersOnly ? a.ownersLead : a.lead) + '</p></div>\n';
    if (!ownersOnly) {
      s += '<fieldset class="appshow__pick"><legend class="sr">' + esc(a.who) + '</legend>' + [['g', a.guests], ['o', a.owners]].map(function (x, i) {
        return '<label><input class="sr" type="radio" name="app-for" value="' + x[0] + '"' + (i ? '' : ' checked') + '><b>' + esc(x[1]) + '</b></label>';
      }).join('') + '</fieldset>\n' + phones('g');
    }
    return s + phones('o') + '<p class="small muted">' + esc(a.note) + '</p>\n</div>\n</section>\n';
  }

  /* ---------- home ---------- */

  // A small pause / play button on the home page video: anyone can stop the moving picture, and it starts the
  // video where the phone does not start it by itself (data saver, iPhone Low Power Mode).
  function videoToggle(ctx) {
    var h = ctx.t.home;
    return '<button type="button" class="vctl" data-video-toggle aria-label="' + esc(h.videoPause) + '" data-label-pause="' + esc(h.videoPause) + '" data-label-play="' + esc(h.videoPlay) + '">'
      + '<svg class="i-pause" viewBox="0 0 14 14" aria-hidden="true"><rect x="3" y="2" width="2.6" height="10" rx=".8" fill="currentColor"/><rect x="8.4" y="2" width="2.6" height="10" rx=".8" fill="currentColor"/></svg>'
      + '<svg class="i-play" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 2.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L4.9 1.7a.6.6 0 0 0-.9.5z" fill="currentColor"/></svg></button>\n';
  }

  function home(ctx) {
    var t = ctx.t, h = t.home, site = ctx.site, homes = ctx.homes, s = '';
    var cine = site.heroStyle === 'cinematic';
    var featured = homes.filter(function (x) { return x.featured; }).slice(0, 6);
    if (!featured.length) featured = homes.slice(0, 6);
    var areas = ctx.areas;

    var buttons = '<p class="btns"><a class="btn btn--gold" href="' + ctx.href('properties') + '">' + esc(h.browse) + '</a><a class="btn btn--ghost" href="' + wa(ctx, t.wa.general) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(t.wa.cta) + '</a></p>\n';

    var includesList = '<dl class="deflist">' + h.includes.map(function (it) {
      return '<div><dt>' + esc(it[0]) + '</dt><dd>' + esc(fill(it[1], { from: site.checkInFrom })) + '</dd></div>';
    }).join('') + '</dl>';
    var guestLink = '<a class="tlink" href="' + ctx.href('guest-info') + '">' + esc(h.includesMore) + icon('arrow') + '</a>';

    var homesSec = '';
    if (featured.length) {
      homesSec += '<section class="sec sec--homes">\n<div class="wrap">\n<div class="sechead"><h2 class="h2">' + esc(h.homesTitle) + '</h2><a class="tlink" href="' + ctx.href('properties') + '">' + esc(fill(h.homesAll, { n: homes.length })) + icon('arrow') + '</a></div>\n';
      homesSec += '<ul class="cards cards--rail">' + featured.map(function (x, i) { return card(ctx, x, { index: i, eager: false }); }).join('') + '</ul>\n</div>\n</section>\n';
    }
    var statsSec = '<section class="sec sec--stats">\n<div class="wrap">\n<dl class="stats">' + h.stats.map(function (st, i) { return '<div style="--c:' + i + '"><dt>' + (STAT_PICS[i] ? '<svg class="stats__pic" viewBox="0 0 160 104" aria-hidden="true">' + STAT_PICS[i] + '</svg>' : '') + statFigure(st[0]) + '</dt><dd>' + esc(st[1]) + '</dd></div>'; }).join('') + '</dl>\n</div>\n</section>\n';
    var reviews = ctx.reviews.slice(0, 3);
    var reviewsSec = reviews.length ? '<section class="sec sec--line">\n<div class="wrap">\n<div class="sechead"><h2 class="h2">' + esc(h.reviewsTitle) + '</h2></div>\n' + reviewList(ctx, reviews) + '\n</div>\n</section>\n' : '';
    var ownersSec = '<section class="sec navy owners-teaser">\n<div class="wrap owners-teaser__in">\n<div>\n<h2 class="h2">' + esc(h.ownersTitle) + '</h2>\n<p class="lead">' + esc(h.ownersText) + '</p>\n<p class="btns"><a class="btn btn--gold" href="' + ctx.href('owners') + '">' + esc(h.ownersCta) + '</a><a class="btn btn--ghost" href="' + ctx.href('owner-calculator') + '">' + esc(h.ownersCalc) + '</a></p>\n</div>\n' +
      '<p class="dfig"><b data-countup>' + esc(h.ownersFigure) + '</b><span>' + esc(h.ownersFigureLabel) + '</span></p>\n</div>\n</section>\n';

    // Headline: two lines that rise into place; the gold words carry a slow shine and one small glint.
    var c = h.cine;
    var spark = '<svg class="spark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.7 6.5 4.9 10.7 12 12-7.1 1.3-11.3 5.5-12 12-.7-6.5-4.9-10.7-12-12c7.1-1.3 11.3-5.5 12-12z"/></svg>';
    var headline = '<span class="ln"><span>' + esc(c.pre) + ' <em class="shim">' + esc(c.gold) + '</em> ' + esc(c.post) + '</span></span> <span class="ln ln--2"><span><em class="shim">' + esc(c.line2) + '</em>' + spark + '</span></span>';
    var words = [site.tagline, 'Benidorm', 'Costa Blanca'].concat(areas);
    var strip = words.map(function (w) { return '<span>' + esc(w) + '</span><i>◆</i>'; }).join('');
    var marquee = '<div class="marquee" aria-hidden="true"><div class="marquee__track">' + strip + strip + '</div></div>\n';

    var preloads;
    if (cine) {
      // Full-screen video behind the headline.
      s += '<section class="cine navy">\n<div class="cine__stage">\n';
      s += '<picture class="cine__media"><source media="(max-width: 700px)" srcset="assets/video/benidorm-tall-poster.jpg"><img src="assets/video/benidorm-wide-poster.jpg" width="1600" height="900" alt="' + esc(h.videoLabel) + '" fetchpriority="high"></picture>\n';
      s += '<video data-hero-video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-src="assets/video/benidorm-wide.mp4" data-src-sm="assets/video/benidorm-tall.mp4"></video>\n<div class="cine__shade"></div>\n';
      s += '<div class="wrap cine__in">\n<h1 class="hl">' + headline + '</h1>\n<p class="lead">' + esc(c.lead) + '</p>\n' + buttons + '</div>\n';
      s += videoToggle(ctx) + '<span class="cine__cue" aria-hidden="true">' + esc(c.scroll) + '</span>\n</div>\n' + marquee + '</section>\n';
      preloads = [{ src: 'assets/video/benidorm-wide-poster.jpg', media: '(min-width: 701px)' }, { src: 'assets/video/benidorm-tall-poster.jpg', media: '(max-width: 700px)' }];
    } else {
      // The video plays inside a D-shaped window, the shape of the monogram, with a gold line drawn around it.
      var sealText = site.tagline + ' · ' + site.tagline + ' · ';
      var seal = '<div class="seal" aria-hidden="true"><svg viewBox="0 0 120 120"><path id="seal-arc" fill="none" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/><text><textPath href="#seal-arc" textLength="286" lengthAdjust="spacing">' + esc(sealText) + '</textPath></text></svg><img src="assets/brand/monogram-gold.svg" width="46" height="42" alt=""></div>\n';
      s += '<section class="hero navy">\n<div class="wrap hero__in">\n';
      s += '<div class="hero__copy">\n<h1 class="hl">' + headline + '</h1>\n<p class="lead">' + esc(c.lead) + '</p>\n' + buttons + '</div>\n';
      // the gold line round the whole D, with a small gold diamond set on each corner of the straight side
      var stageOpen = '<div class="hero__stage" data-tilt>\n<span class="hero__ring" aria-hidden="true"></span><i class="hero__gem hero__gem--t" aria-hidden="true"></i><i class="hero__gem hero__gem--b" aria-hidden="true"></i>\n<div class="hero__window">\n<div class="hero__media">\n';
      var stageClose = '</div>\n' + videoToggle(ctx) + '</div>\n' + seal + '</div>\n';
      s += stageOpen + '<img src="assets/video/levante-loop-poster.jpg" srcset="assets/video/levante-loop-poster-sm.jpg 640w, assets/video/levante-loop-poster.jpg 1068w" sizes="(min-width: 900px) 48vw, 100vw" width="1068" height="900" alt="' + esc(h.videoLabel) + '" fetchpriority="high">\n';
      s += '<video data-hero-video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-src="assets/video/levante-loop.mp4" data-src-sm="assets/video/levante-loop-sm.mp4"></video>\n' + stageClose + '</div>\n' + marquee + '</section>\n';
      preloads = [{ src: 'assets/video/levante-loop-poster.jpg', srcset: 'assets/video/levante-loop-poster-sm.jpg 640w, assets/video/levante-loop-poster.jpg 1068w', sizes: '(min-width: 900px) 48vw, 100vw' }];
    }

    s += homesSec;
    // not lazy: the photo is fetched quietly after the first screen, so it is already there when the visitor scrolls to it
    s += '<section class="sec intro">\n<div class="wrap intro__in">\n<div class="intro__d">\n<div class="intro__media"><img src="assets/img/bay-from-hills-d.webp" srcset="assets/img/bay-from-hills-d-sm.webp 640w, assets/img/bay-from-hills-d.webp 1000w" sizes="(min-width: 900px) 460px, min(80vw, 340px)" width="1000" height="1300" alt="' + esc(c.introAlt) + '" fetchpriority="low"></div>\n<span class="intro__ring" aria-hidden="true"></span>\n</div>\n';
    s += '<div class="intro__text"><h2 class="h2">' + esc(c.introTitle) + '</h2>\n<p class="lead">' + esc(c.introText) + '</p>\n' + includesList + '\n' + guestLink + '</div>\n</div>\n</section>\n';
    s += appShow(ctx);
    var quote = ('“' + site.tagline + '”').split(' ').map(function (w, i) { return '<span class="w" style="--i:' + i + '"><span>' + esc(w) + '</span></span>'; }).join(' ');
    s += '<section class="band band--tall" data-parallax>\n' + siteImg('benidorm-dusk', h.benidormAlt, '100vw', { cls: 'band__img' }) + '\n<div class="band__shade"></div>\n<div class="wrap band__in">\n<p class="band__quote" lang="en">' + quote + '</p>\n<h2 class="h2">' + esc(h.benidormTitle) + '</h2>\n<p class="lead">' + esc(h.benidormText) + '</p>\n<a class="btn btn--gold" href="' + ctx.href('benidorm') + '">' + esc(h.benidormLink) + '</a>\n</div>\n</section>\n';
    s += statsSec + reviewsSec + ownersSec;

    s += closing(ctx);

    var ld = [{
      '@context': 'https://schema.org', '@type': 'LodgingBusiness', name: site.name, legalName: site.registeredName || site.legalName,
      description: h.desc, slogan: site.tagline, email: site.email, telephone: String(site.phone).replace(/\s/g, ''),
      priceRange: '€€', areaServed: 'Benidorm, Costa Blanca, Spain',
      address: { '@type': 'PostalAddress', addressLocality: site.locality, postalCode: site.postalCode, addressRegion: site.region, addressCountry: site.country }
    }];
    if (site.taxId) ld[0].taxID = site.taxId;
    // the name Google shows above the search result
    if (site.url) ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, alternateName: 'Domia', url: L.abs(site, 'index.html') });
    if (site.url) { ld[0].url = L.abs(site, 'index.html'); ld[0].image = L.abs(site, 'assets/brand/share-card.jpg'); ld[0].logo = L.abs(site, 'assets/brand/icon-512.png'); }
    return page(ctx, { title: h.title, desc: h.desc, bodyClass: 'p-home' + (cine ? ' p-home--cine' : ' p-home--window'), jsonld: ld, preloads: preloads }, s);
  }

  /* ---------- the collection ---------- */

  function collection(ctx) {
    var t = ctx.t, c = t.homes, homes = ctx.homes, s = '';
    var maxGuests = 0, maxBeds = 0;
    homes.forEach(function (x) { maxGuests = Math.max(maxGuests, x.guests); maxBeds = Math.max(maxBeds, x.bedrooms); });
    s += pageHead(ctx, { h1: c.h1, lead: c.lead });
    s += '<section class="sec sec--flush">\n<div class="wrap">\n';
    if (homes.length) {
      s += '<form class="filters" data-filters aria-label="' + esc(c.filters) + '">\n';
      s += '<label><span>' + esc(c.area) + '</span><select name="area"><option value="">' + esc(c.allAreas) + '</option>' + ctx.areas.map(function (a) { return '<option>' + esc(a) + '</option>'; }).join('') + '</select></label>\n';
      s += '<label><span>' + esc(c.guests) + '</span><select name="guests"><option value="">' + esc(c.anyGuests) + '</option>';
      for (var gN = 2; gN <= maxGuests; gN += 2) s += '<option value="' + gN + '">' + esc(fill(c.guestsN, { n: gN })) + '</option>';
      s += '</select></label>\n<label><span>' + esc(c.beds) + '</span><select name="beds"><option value="">' + esc(c.anyBeds) + '</option>';
      for (var bN = 1; bN <= maxBeds; bN++) s += '<option value="' + bN + '">' + esc(fill(c.bedsN, { n: bN })) + '</option>';
      s += '</select></label>\n<label><span>' + esc(c.sort) + '</span><select name="sort"><option value="">' + esc(c.sortRec) + '</option><option value="low">' + esc(c.sortLow) + '</option><option value="high">' + esc(c.sortHigh) + '</option></select></label>\n';
      s += '<p class="filters__count" data-count data-one="' + esc(c.count1) + '" data-many="' + esc(c.countN) + '" aria-live="polite">' + esc(homes.length === 1 ? c.count1 : fill(c.countN, { n: homes.length })) + '</p>\n</form>\n';
      var pins = ctx.areas.filter(function (a) { return MAP[a]; }).map(function (a) {
        var here = homes.filter(function (x) { return x.area === a; }), prices = here.map(function (x) { return x.priceFrom; }).filter(Boolean);
        var low = prices.length ? money(Math.min.apply(null, prices)) : '', count = here.length === 1 ? c.count1 : fill(c.countN, { n: here.length });
        return [a, a.replace(/^Playa de /, ''), low || String(here.length), '<button type="button" data-pin="' + esc(a) + '" aria-pressed="false" aria-label="' + esc(low ? fill(c.mapPin, { area: a, homes: count, price: low }) : a + ': ' + count) + '">', '</button>'];
      });
      if (pins.length > 1) s += '<div class="homesmap">\n<div class="homesmap__txt"><h2 class="h3">' + esc(c.mapTitle) + '</h2><p class="small muted">' + esc(c.mapNote) + '</p>' + (homes.some(function (x) { return x.example; }) ? '<p class="small map__ex"><span class="pill pill--example">' + esc(c.exampleTag) + '</span> ' + esc(c.mapExample) + '</p>' : '') + '</div>\n' + bayMap(ctx, pins) + '</div>\n';
      s += '<ul class="cards cards--grid" data-cards>' + homes.map(function (x, i) { return card(ctx, x, { index: i, summary: true, eager: i < 3, h: 'h2' }); }).join('') + '</ul>\n';
      s += '<div class="empty" data-empty hidden><p class="h3">' + esc(c.empty) + '</p><p>' + esc(c.emptyHelp) + '</p><p class="btns"><button class="btn btn--navy" type="button" data-clear>' + esc(c.clear) + '</button><a class="btn btn--ghost" href="' + wa(ctx, t.wa.general) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(t.wa.cta) + '</a></p></div>\n';
    } else {
      s += '<div class="empty"><p class="h3">' + esc(c.none) + '</p><p class="btns"><a class="btn btn--navy" href="' + wa(ctx, t.wa.general) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(t.wa.cta) + '</a></p></div>\n';
    }
    s += '</div>\n</section>\n' + closing(ctx);
    var ld = [];
    if (ctx.site.url && homes.some(function (x) { return !x.example; })) ld.push({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: homes.filter(function (x) { return !x.example; }).map(function (x, i) { return { '@type': 'ListItem', position: i + 1, name: x.name, url: L.abs(ctx.site, L.homeFile(x.id, ctx.lang)) }; }) });
    return page(ctx, { title: c.title, desc: c.desc, bodyClass: 'p-homes', jsonld: ld }, s);
  }

  /* ---------- one home ---------- */

  function homePage(ctx, home) {
    var t = ctx.t, p = t.homePage, site = ctx.site, s = '';
    var n = home.photos.length, shown = Math.min(n, 5);
    var summary = tx(home.summary, ctx.lang), desc = tx(home.description, ctx.lang), tag = home.example ? t.homes.exampleTag : tx(home.tag, ctx.lang);
    var where = [home.area, home.town].filter(Boolean).join(', ');
    var waText = fill(t.wa.home, { name: home.name, area: home.area });

    s += '<section class="hhead">\n<div class="wrap">\n';
    s += '<nav class="crumbs" aria-label="' + loc(ctx).crumbs + '"><a href="' + ctx.href('properties') + '">' + esc(p.crumb) + '</a><span aria-hidden="true">/</span><span>' + esc(home.name) + '</span></nav>\n';
    s += '<div class="hhead__row"><div><h1 class="h1">' + esc(home.name) + '</h1><p class="hhead__where">' + icon('pin') + esc(where) + (tag ? '<span class="pill' + (home.example ? ' pill--example' : '') + '">' + esc(tag) + '</span>' : '') + '</p>' + (home.example ? '<p class="hhead__example">' + esc(p.example) + '</p>' : '') + '</div></div>\n';
    if (n) {
      s += '<div class="gal gal--' + shown + '" data-gallery aria-label="' + esc(fill(p.photos, { name: home.name })) + '">\n<div class="gal__track" data-gal-track>\n';
      home.photos.forEach(function (ph, i) {
        var alt = photoAlt(ctx, home, ph, i);
        s += '<a class="gal__item' + (i >= shown ? ' gal__item--more' : '') + '" href="' + esc(L.photoPath(home, ph)) + '" data-w="' + (ph.w || '') + '" data-h="' + (ph.h || '') + '" data-alt="' + esc(alt) + '">' +
          homePhoto(home, ph, alt, i === 0 ? '(min-width: 900px) 56vw, 88vw' : '(min-width: 900px) 28vw, 88vw', { eager: i === 0, small: i > 0 }) + '</a>\n';
      });
      s += '</div>\n';
      if (n > 1) s += '<span class="gal__count" aria-hidden="true"><b data-gal-i>1</b> / ' + n + '</span>\n';
      if (n > 1) s += '<button class="gal__all" type="button" data-gal-open>' + icon('grid') + esc(fill(p.showAll, { n: n })) + '</button>\n';
      s += '</div>\n';
    }
    s += '</div>\n</section>\n';

    s += '<section class="sec sec--home">\n<div class="wrap hgrid">\n<div class="hgrid__main">\n';
    s += '<ul class="facts">';
    s += '<li>' + icon('bed') + esc(bedsText(ctx, home)) + '</li>';
    if (home.bathrooms) s += '<li>' + icon('bath') + esc(bathsText(ctx, home)) + '</li>';
    if (home.guests) s += '<li>' + icon('users') + esc(sleepsText(ctx, home)) + '</li>';
    if (home.size) s += '<li>' + icon('size') + esc(fill(t.facts.size, { n: home.size })) + '</li>';
    s += '</ul>\n';
    if (desc || summary) {
      s += '<h2 class="h3">' + esc(p.about) + '</h2>\n<div class="prose">';
      if (summary) s += '<p class="lead">' + esc(summary) + '</p>';
      String(desc).split(/\n\s*\n/).forEach(function (par) { if (par.trim()) s += '<p>' + esc(par.trim()).replace(/\n/g, '<br>') + '</p>'; });
      s += '</div>\n';
    }
    var am = L.amenityList(home, ctx.lang);
    if (am.length) s += '<h2 class="h3">' + esc(p.inside) + '</h2>\n<ul class="amen">' + am.map(function (a) { return '<li>' + icon(a.icon) + esc(a.label) + '</li>'; }).join('') + '</ul>\n';

    s += '<h2 class="h3">' + esc(p.know) + '</h2>\n<dl class="know">';
    s += '<div><dt>' + esc(p.checkIn) + '</dt><dd>' + esc(fill(p.checkInVal, { from: site.checkInFrom })) + '</dd></div>';
    s += '<div><dt>' + esc(p.checkOut) + '</dt><dd>' + esc(fill(p.checkOutVal, { out: site.checkOutBy })) + '</dd></div>';
    if (home.minNights) s += '<div><dt>' + esc(p.minStay) + '</dt><dd>' + esc(fill(home.minNights === 1 ? p.nights1 : p.nightsN, { n: home.minNights })) + '</dd></div>';
    s += '<div><dt>' + esc(p.rules) + '</dt><dd>' + esc(p.rulesVal) + '</dd></div>';
    if (home.licence) s += '<div><dt>' + esc(p.licence) + '</dt><dd>' + esc(home.licence) + '</dd></div>';
    s += '</dl>\n';

    var info = areaInfo(ctx, home.area);
    s += '<h2 class="h3">' + esc(p.where) + '</h2>\n<div class="prose"><p><b>' + esc(where) + '.</b> ' + (info ? esc(info.text) : '') + '</p><p><a class="tlink" href="' + esc(L.mapsLink(where + ', Spain')) + '" target="_blank" rel="noopener">' + esc(fill(p.map, { area: home.area })) + icon('external') + '</a></p></div>\n';

    var revs = ctx.reviews.filter(function (r) { return r.home === home.id; });
    if (revs.length) s += '<h2 class="h3">' + esc(p.reviews) + '</h2>\n' + reviewList(ctx, revs) + '\n';
    s += '</div>\n';

    // enquiry card: dates and guests feed both the Lodgify booking page and the WhatsApp message
    var book = L.bookingLink(home, ctx.lang);
    s += '<aside class="enq" id="enquire" aria-label="' + esc(p.enquire) + '">\n' + priceHtml(ctx, home, 'enq__price') + '\n';
    s += '<form class="enq__form" action="' + esc(L.waLink(site, '')) + '" method="get" target="_blank" data-enquiry data-wa="' + esc(L.waLink(site, '')) + '" data-msg="' + esc(fill(p.msg, { name: home.name, area: home.area })) + '" data-msg-dates="' + esc(p.msgDates) + '" data-msg-guests="' + esc(p.msgGuests) + '" data-msg-end="' + esc(p.msgEnd) + '" data-error="' + esc(p.dateError) + '" data-locale="' + loc(ctx).date + '">\n';
    s += '<input type="hidden" name="text" value="' + esc(waText) + '">\n';
    s += '<div class="enq__dates"><label><span>' + esc(p.arrive) + '</span><input type="date" name="in" data-skip></label><label><span>' + esc(p.depart) + '</span><input type="date" name="out" data-skip></label></div>\n';
    s += '<label><span>' + esc(p.guests) + '</span><select name="guests" data-skip>';
    for (var gI = 1; gI <= Math.max(1, home.guests); gI++) s += '<option value="' + gI + '"' + (gI === Math.min(2, home.guests) ? ' selected' : '') + '>' + esc(fill(gI === 1 ? p.guest1 : p.guestN, { n: gI })) + '</option>';
    s += '</select></label>\n<p class="enq__err" data-err role="alert" hidden></p>\n';
    if (book.dates) s += '<a class="btn btn--gold btn--block" href="' + esc(book.url) + '" data-book>' + esc(p.bookDates) + icon('arrow') + '</a>\n<p class="enq__note">' + esc(p.bookNote) + '</p>\n<p class="enq__or">' + esc(p.orAsk) + '</p>\n';
    else if (book.url) s += '<a class="btn btn--gold btn--block" href="' + esc(book.url) + '" target="_blank" rel="noopener">' + esc(p.book) + icon('external') + '</a>\n<p class="enq__or">' + esc(p.orAsk) + '</p>\n';
    s += '<button class="btn ' + (book.url ? 'btn--ghost' : 'btn--gold') + ' btn--block" type="submit">' + icon('whatsapp') + esc(p.ask) + '</button>\n</form>\n';
    s += '<p class="enq__note">' + esc(p.note) + ' ' + privacyLine(ctx) + '</p>\n' + (book.dates ? '' : '<p class="enq__note">' + esc(p.rate) + '</p>\n');
    s += '<ul class="enq__alt">';
    s += '<li><a href="mailto:' + esc(site.email) + '?subject=' + encodeURIComponent(fill(p.emailSubject, { name: home.name })) + '">' + esc(p.email) + '</a></li>';
    if (L.webUrl(home.airbnbUrl)) s += '<li><a href="' + esc(L.webUrl(home.airbnbUrl)) + '" target="_blank" rel="noopener">' + esc(p.onAirbnb) + icon('external') + '</a></li>';
    if (L.webUrl(home.bookingComUrl)) s += '<li><a href="' + esc(L.webUrl(home.bookingComUrl)) + '" target="_blank" rel="noopener">' + esc(p.onBooking) + icon('external') + '</a></li>';
    s += '</ul>\n</aside>\n</div>\n</section>\n';

    var others = ctx.homes.filter(function (x) { return x.id !== home.id; });
    var same = others.filter(function (x) { return x.area === home.area; });
    var more = same.concat(others.filter(function (x) { return x.area !== home.area; })).slice(0, 3);
    if (more.length) {
      s += '<section class="sec sec--line">\n<div class="wrap">\n<div class="sechead"><h2 class="h2">' + esc(p.more) + '</h2><a class="tlink" href="' + ctx.href('properties') + '">' + esc(p.back) + icon('arrow') + '</a></div>\n';
      s += '<ul class="cards cards--rail">' + more.map(function (x, i) { return card(ctx, x, { index: i }); }).join('') + '</ul>\n</div>\n</section>\n';
    }

    // full-screen photo viewer (filled in by js/site.js)
    s += '<dialog class="lb" data-lightbox aria-label="' + esc(fill(p.photos, { name: home.name })) + '">\n<button class="lb__close" type="button" data-lb-close aria-label="' + esc(p.closeGallery) + '">' + icon('close') + '</button>\n<button class="lb__nav lb__nav--prev" type="button" data-lb-prev aria-label="' + esc(p.prev) + '">' + icon('chev-l') + '</button>\n<figure class="lb__fig"><img alt="" data-lb-img><figcaption><span data-lb-cap></span><span data-lb-n></span></figcaption></figure>\n<button class="lb__nav lb__nav--next" type="button" data-lb-next aria-label="' + esc(p.next) + '">' + icon('chev-r') + '</button>\n</dialog>\n';

    var bar = '<div class="bar" data-bar data-watch="#enquire">' + (priceHtml(ctx, home, 'bar__price') || '<span></span>') + '<a class="btn btn--gold" href="#enquire">' + esc(book.url ? p.bookShort : p.askShort) + '</a></div>\n';

    var title = fill(p.title, { name: home.name, area: home.area });
    // Google shows about 160 characters: where it is and its size first, then as many amenities as fit, then the price
    function cap(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
    var metaDesc = summary + ' ' + [home.area, home.town].filter(Boolean).join(', ') + ': ' + [bedsText(ctx, home), bathsText(ctx, home), sleepsText(ctx, home)].map(function (x) { return x.toLowerCase(); }).join(', ') + '.';
    var priceTxt = home.priceFrom ? ' ' + cap(ctx.t.price.from) + ' ' + money(home.priceFrom) + ' ' + ctx.t.price.night + '.' : '';
    for (var amN = Math.min(3, am.length); amN > 0; amN--) {
      var amTxt = ' ' + am.slice(0, amN).map(function (a, i) { return i ? a.label.charAt(0).toLowerCase() + a.label.slice(1) : a.label; }).join(', ') + '.';
      if ((metaDesc + amTxt + priceTxt).length <= 160) { metaDesc += amTxt; break; }
    }
    metaDesc += priceTxt;
    var ld = [{
      '@context': 'https://schema.org', '@type': 'Accommodation', name: home.name, description: summary || desc,
      address: { '@type': 'PostalAddress', addressLocality: home.town || site.locality, addressRegion: site.region, addressCountry: site.country },
      numberOfBedrooms: home.bedrooms, numberOfBathroomsTotal: home.bathrooms || undefined,
      occupancy: { '@type': 'QuantitativeValue', maxValue: home.guests },
      floorSize: home.size ? { '@type': 'QuantitativeValue', value: home.size, unitCode: 'MTK' } : undefined,
      amenityFeature: am.map(function (a) { return { '@type': 'LocationFeatureSpecification', name: a.label, value: true }; }),
      identifier: home.licence || undefined
    }];
    if (site.url) {
      ld[0].url = L.abs(site, L.homeFile(home.id, ctx.lang));
      ld[0].image = home.photos.map(function (ph) { return L.abs(site, L.photoPath(home, ph)); });
      ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: p.crumb, item: L.abs(site, L.pageFile('properties', ctx.lang)) },
        { '@type': 'ListItem', position: 2, name: home.name, item: L.abs(site, L.homeFile(home.id, ctx.lang)) }] });
    }
    var cover = home.photos[0];
    // an example home is kept out of Google and out of the structured data until it is a real listing
    return page(ctx, { title: title, desc: metaDesc.slice(0, 300), bodyClass: 'p-home-detail', jsonld: home.example ? [] : ld, noindex: !!home.example, bar: bar,
      image: cover ? L.photoPath(home, cover) : null,
      preloadImage: cover ? { src: L.photoPath(home, cover), srcset: L.photoPath(home, cover, true) + ' ' + Math.min(800, cover.w || 800) + 'w, ' + L.photoPath(home, cover) + ' ' + (cover.w || 1600) + 'w', sizes: '(min-width: 900px) 56vw, 88vw' } : null }, s);
  }

  /* ---------- questions and answers: the section and its search-engine data ---------- */

  function faqSec(q, vars) {
    return '<section class="sec sec--line">\n<div class="wrap split">\n<div class="split__head"><h2 class="h2">' + esc(q.faqTitle) + '</h2></div>\n<div class="faq split__body">' + q.faq.map(function (it, i) {
      return '<details' + (i === 0 ? ' open' : '') + '><summary>' + esc(it[0]) + icon('chev-d') + '</summary><p>' + esc(fill(it[1], vars)) + '</p></details>';
    }).join('') + '</div>\n</div>\n</section>\n';
  }
  function faqLd(q, vars) {
    return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: q.faq.map(function (it) { return { '@type': 'Question', name: it[0], acceptedAnswer: { '@type': 'Answer', text: fill(it[1], vars) } }; }) };
  }

  /* ---------- owners ---------- */

  function ownersBar(ctx, text, watch) {
    return '<div class="bar bar--single" data-bar data-watch="' + watch + '"><a class="btn btn--gold btn--block" href="' + wa(ctx, text) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(ctx.t.owners.cta) + '</a></div>\n';
  }

  function ownerAreaMap(ctx, current, title, text) {
    var w = ctx.t.ownerAreas;
    return '<section class="sec sec--line">\n<div class="wrap split">\n<div class="split__head"><h2 class="h2">' + esc(title) + '</h2><p class="muted">' + esc(text) + '</p></div>\n<nav class="split__body" aria-label="' + esc(title) + '">' + bayMap(ctx, Object.keys(OWNER_AREAS).map(function (id) {
      return [OWNER_AREAS[id][0], w[id].name, icon('home'), '<a href="' + ctx.href('owners-' + id) + '"' + (id === current ? ' aria-current="page"' : '') + '>', '</a>'];
    })) + '</nav>\n</div>\n</section>\n';
  }

  function ownerArea(id) {
    return function (ctx) {
      var t = ctx.t, w = t.ownerAreas, a = w[id], s = '', waText = fill(w.wa, { area: a.name });
      function list(title, items, note, cls) {
        return '<section class="sec ' + cls + '">\n<div class="wrap split">\n<div class="split__head"><h2 class="h2">' + esc(title) + '</h2>' + (note ? '<p class="small muted">' + esc(note) + '</p>' : '') + '</div>\n<dl class="deflist deflist--one split__body">' + items.map(function (it) { return '<div><dt>' + esc(it[0]) + '</dt><dd>' + esc(it[1]) + '</dd></div>'; }).join('') + '</dl>\n</div>\n</section>\n';
      }
      s += '<section class="ohero navy">\n<div class="wrap">\n<nav class="crumbs" aria-label="' + loc(ctx).crumbs + '"><a href="' + ctx.href('owners') + '">' + esc(w.crumb) + '</a><span aria-hidden="true">/</span><span>' + esc(a.name) + '</span></nav>\n<div class="ohero__in">\n<div>\n<h1 class="h1">' + esc(a.h1) + '</h1>\n<p class="lead">' + esc(a.lead) + '</p>\n<p class="btns"><a class="btn btn--gold" href="' + wa(ctx, waText) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(t.owners.cta) + '</a><a class="btn btn--ghost" href="' + ctx.href('owner-calculator') + '">' + esc(t.owners.calc) + '</a></p>\n</div>\n';
      s += '<div class="story__media">' + siteImg(OWNER_AREAS[id][1], a.alt, '(min-width: 900px) 460px, 340px', { eager: true }) + '</div>\n</div>\n</div>\n</section>\n';
      s += list(w.guests, a.guests, '', '');
      s += list(w.legal, a.legal, w.legalNote, 'navy');
      s += list(w.run, a.run, '', '');
      s += '<section class="sec sec--line">\n<div class="wrap split">\n<div class="split__head"><h2 class="h2">' + esc(w.cost) + '</h2></div>\n<div class="split__body">\n<p class="lead">' + esc(w.costText) + '</p>\n<p class="btns"><a class="btn btn--navy" href="' + ctx.href('owner-calculator') + '">' + esc(t.owners.calc) + '</a><a class="btn btn--ghost" href="' + ctx.href('owners') + '">' + esc(w.all) + '</a></p>\n</div>\n</div>\n</section>\n';
      s += faqSec({ faqTitle: w.faqTitle, faq: a.faq }, {});
      s += ownerAreaMap(ctx, id, w.where, w.whereText);
      s += closing(ctx, w.end, w.endText, waText);
      return page(ctx, { title: a.title, desc: a.desc, bodyClass: 'p-owners p-oarea', jsonld: [faqLd({ faq: a.faq }, {})] }, s);
    };
  }

  function owners(ctx) {
    var t = ctx.t, o = t.owners, s = '';
    s += '<section class="ohero navy">\n<div class="wrap ohero__in">\n<div>\n<h1 class="h1">' + esc(o.h1) + '</h1>\n<p class="lead">' + esc(o.lead) + '</p>\n<p class="btns"><a class="btn btn--gold" href="' + wa(ctx, t.wa.evaluation) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(o.cta) + '</a><a class="btn btn--ghost" href="' + ctx.href('owner-calculator') + '">' + esc(o.calc) + '</a></p>\n</div>\n';
    s += '<p class="dfig"><b data-countup>' + esc(o.figure) + '</b><span>' + esc(o.figureLabel) + '</span><small>' + esc(o.figureNote) + '</small></p>\n</div>\n</section>\n';

    s += '<section class="sec">\n<div class="wrap split">\n<div class="split__head"><h2 class="h2">' + esc(o.earnTitle) + '</h2></div>\n<div class="split__body">\n';
    s += '<p class="lead">' + esc(o.earnNote) + '</p>\n<p class="btns"><a class="btn btn--navy" href="' + ctx.href('owner-calculator') + '">' + esc(o.calc) + '</a></p>\n</div>\n</div>\n</section>\n';

    s += '<section class="sec sec--line">\n<div class="wrap cmp">\n';
    s += '<div class="cmp__col"><h2 class="h3">' + esc(o.realityTitle) + '</h2><ul class="ticks ticks--minus">' + o.reality.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p class="small muted">' + esc(o.realityNote) + '</p></div>\n';
    s += '<div class="cmp__col cmp__col--yes"><h2 class="h3">' + esc(o.oppTitle) + '</h2><ul class="ticks">' + o.opp.map(function (x) { return '<li>' + icon('check') + esc(x) + '</li>'; }).join('') + '</ul><p class="small muted">' + esc(o.oppNote) + '</p></div>\n';
    s += '</div>\n</section>\n';

    s += '<section class="sec sec--line">\n<div class="wrap split">\n<div class="split__head"><h2 class="h2">' + esc(o.priceTitle) + '</h2></div>\n<div class="split__body">\n<p class="lead">' + esc(o.priceText) + '</p>\n<ul class="ticks">' + o.pricePoints.map(function (x) { return '<li>' + icon('check') + esc(x) + '</li>'; }).join('') + '</ul>\n<p class="small muted">' + esc(o.priceNote) + '</p>\n<p class="btns"><a class="btn btn--navy" href="' + wa(ctx, t.wa.owner) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(o.talk) + '</a><a class="btn btn--ghost" href="' + ctx.href('owner-calculator') + '">' + esc(o.calc) + '</a></p>\n</div>\n</div>\n</section>\n';

    s += '<section class="sec navy">\n<div class="wrap">\n<div class="sechead sechead--stack"><h2 class="h2">' + esc(o.doTitle) + '</h2><p class="lead">' + esc(o.doLead) + '</p></div>\n<div class="svc">';
    o.groups.forEach(function (grp) {
      s += '<section class="svc__group"><h3 class="svc__title">' + esc(grp[0]) + '</h3><dl>' + grp[1].map(function (it) { return '<div><dt>' + esc(it[0]) + '</dt><dd>' + esc(it[1]) + '</dd></div>'; }).join('') + '</dl></section>';
    });
    s += '</div>\n</div>\n</section>\n';

    s += '<section class="sec">\n<div class="wrap split">\n<div class="split__head"><h2 class="h2">' + esc(o.legalTitle) + '</h2><p class="muted">' + esc(o.legalLead) + '</p></div>\n<div class="split__body">\n<ul class="chips">' + o.legalChips.map(function (c) { return '<li>' + icon('shield') + esc(c) + '</li>'; }).join('') + '</ul>\n';
    s += '<dl class="rows">' + o.legal.map(function (it) { return '<div><dt>' + esc(it[0]) + '</dt><dd>' + esc(it[1]) + '</dd></div>'; }).join('') + '</dl>\n<p class="legal-end">' + esc(o.legalEnd) + '</p>\n</div>\n</div>\n</section>\n';

    s += appShow(ctx, true);

    s += '<section class="sec">\n<div class="wrap split">\n<div class="split__head"><h2 class="h2">' + esc(o.stepsTitle) + '</h2></div>\n<ol class="steps split__body">' + o.steps.map(function (it) { return '<li><h3>' + esc(it[0]) + '</h3><p>' + esc(it[1]) + '</p></li>'; }).join('') + '</ol>\n</div>\n</section>\n';

    s += '<section class="sec sec--line">\n<div class="wrap split">\n<div class="split__head"><h2 class="h2">' + esc(o.fitTitle) + '</h2></div>\n<ul class="ticks ticks--grid split__body">' + o.fit.map(function (x) { return '<li>' + icon('check') + esc(x) + '</li>'; }).join('') + '</ul>\n</div>\n</section>\n';

    s += ownerAreaMap(ctx, '', t.ownerAreas.more, t.ownerAreas.moreText);

    s += faqSec(o, {});

    s += '<section class="sec navy oend">\n<div class="wrap closing__in">\n<h2 class="h2">' + esc(o.endTitle) + '</h2>\n<div class="closing__side"><p class="lead">' + esc(o.endText) + '</p><p class="btns"><a class="btn btn--gold" href="' + wa(ctx, t.wa.evaluation) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(o.endCta) + '</a><a class="btn btn--ghost" href="' + ctx.href('owner-calculator') + '">' + esc(o.calc) + '</a></p></div>\n</div>\n</section>\n';

    var site = ctx.site;
    // tells search engines and AI answers what the management service is, where, and from whom
    var ld = [{
      '@context': 'https://schema.org', '@type': 'Service', name: o.title.split(' | ')[0], serviceType: 'Holiday rental management',
      description: o.desc, areaServed: 'Benidorm, Costa Blanca, Spain',
      provider: { '@type': 'LocalBusiness', name: site.name, legalName: site.registeredName || site.legalName, telephone: String(site.phone).replace(/\s/g, ''), email: site.email,
        address: { '@type': 'PostalAddress', addressLocality: site.locality, postalCode: site.postalCode, addressRegion: site.region, addressCountry: site.country } }
    }];
    if (site.url) { ld[0].url = L.abs(site, ctx.file); ld[0].provider.url = L.abs(site, 'index.html'); }
    ld.push(faqLd(o, {}));
    return page(ctx, { title: o.title, desc: o.desc, bodyClass: 'p-owners', jsonld: ld, bar: ownersBar(ctx, t.wa.evaluation, '.ohero .btns, .oend .btns') }, s);
  }

  function calculator(ctx) {
    var t = ctx.t, c = t.calc, s = '';
    function start(h) { return { price: Math.round(h[0] * h[2] / 50) * 50, nights: Math.round(h[1] / 100 * 30.4), rate: h[0] }; }
    var st = start(HOMES[2]), price = st.price, nights = st.nights, rate = st.rate;
    function chName(x) { return x[0] === 'direct' ? c.direct : x[0]; }
    function pctTxt(n) { return loc(ctx).comma ? String(n).replace('.', ',') : String(n); }
    // guests pay 10% VAT inside the price; the platform fee is on the full price; Domia's commission is on what is left without VAT, and carries 21% VAT
    var com = HOMES[2][3] / 100;
    function payout(p, fee) { return (p / 1.1 - p * fee / 100) * (1 - com * 1.21); }
    var fee0 = CHANNELS[0][1], vat = price / 11, feeAmt = price * fee0 / 100, net = price - vat - feeAmt, domia = net * com, domiaVat = domia * 0.21, you = net - domia - domiaVat;
    function neg(n) { return Math.round(n) === 0 ? '€0' : '−' + money(n); }

    s += '<section class="calc navy">\n<div class="wrap">\n';
    s += '<nav class="crumbs" aria-label="' + loc(ctx).crumbs + '"><a href="' + ctx.href('owners') + '">' + esc(c.crumb) + '</a><span aria-hidden="true">/</span><span>' + esc(c.h1) + '</span></nav>\n';
    s += '<h1 class="h1">' + esc(c.h1) + '</h1>\n<p class="lead phead__lead">' + esc(c.lead) + '</p>\n';
    s += '<div class="calc__grid" data-calc data-fee-label="' + esc(c.flowFee) + '" data-domia-label="' + esc(c.flowDomia) + '">\n';

    s += '<div class="calc__panel calc__panel--main">\n<div class="calc__inputs">\n';
    s += '<fieldset class="chan"><legend>' + esc(c.home) + '</legend><div class="chan__opts">' + HOMES.map(function (h, i) {
      var v = start(h);
      return '<label><input type="radio" name="home" value="' + i + '" data-price="' + v.price + '" data-nights="' + v.nights + '" data-rate="' + v.rate + '" data-com="' + h[3] + '"' + (i === 2 ? ' checked' : '') + '><span>' + esc(c.homes[i]) + '</span></label>';
    }).join('') + '</div></fieldset>\n';
    s += '<div class="range"><label for="c-price">' + esc(c.price) + '</label><output for="c-price" data-out="price">' + money(price) + '</output><input id="c-price" type="range" min="300" max="4000" step="50" value="' + price + '" data-in="price"></div>\n';
    s += '<fieldset class="chan"><legend>' + esc(c.channel) + '</legend><div class="chan__opts">' + CHANNELS.map(function (x, i) {
      return '<label><input type="radio" name="channel" value="' + i + '" data-fee="' + x[1] + '" data-pct="' + pctTxt(x[1]) + '" data-name="' + esc(chName(x)) + '"' + (i === 0 ? ' checked' : '') + '><span>' + esc(chName(x)) + ' <small>' + pctTxt(x[1]) + '%</small></span></label>';
    }).join('') + '</div></fieldset>\n</div>\n';
    s += '<ol class="flow">';
    s += '<li><span>' + esc(c.flowPrice) + '</span><b data-flow="price">' + money(price) + '</b></li>';
    s += '<li class="flow__minus"><span>' + esc(c.flowVat) + '</span><b data-flow="vat">' + neg(vat) + '</b></li>';
    s += '<li class="flow__minus"><span data-flow="feeLabel">' + esc(fill(c.flowFee, { channel: chName(CHANNELS[0]), pct: pctTxt(fee0) })) + '</span><b data-flow="fee">' + neg(feeAmt) + '</b></li>';
    s += '<li><span>' + esc(c.flowNet) + '</span><b data-flow="net">' + money(net) + '</b></li>';
    s += '<li class="flow__minus"><span data-flow="domiaLabel">' + esc(fill(c.flowDomia, { pct: HOMES[2][3] })) + '</span><b data-flow="domia">' + neg(domia) + '</b></li>';
    s += '<li class="flow__minus"><span>' + esc(c.flowDomiaVat) + '</span><b data-flow="domiaVat">' + neg(domiaVat) + '</b></li>';
    s += '<li class="flow__total"><span>' + esc(c.flowYou) + '</span><b data-flow="you" aria-live="polite">' + money(you) + '</b></li></ol>\n';
    s += '<h2 class="calc__h">' + esc(c.split) + '</h2>\n<div class="splitbar" aria-hidden="true"><span class="splitbar__you" data-split="you" style="width:' + (you / price * 100).toFixed(1) + '%"></span><span class="splitbar__domia" data-split="domia" style="width:' + (domia / price * 100).toFixed(1) + '%"></span><span class="splitbar__fee" data-split="fee" style="width:' + (feeAmt / price * 100).toFixed(1) + '%"></span><span class="splitbar__vat" data-split="vat" style="width:' + ((vat + domiaVat) / price * 100).toFixed(1) + '%"></span></div>\n';
    s += '<ul class="legend"><li class="legend__you">' + esc(c.splitYou) + ' <b data-legend="you">' + money(you) + ' (' + Math.round(you / price * 100) + '%)</b></li><li class="legend__domia">' + esc(c.splitDomia) + ' <b data-legend="domia">' + money(domia) + ' (' + Math.round(domia / price * 100) + '%)</b></li><li class="legend__fee"><span data-legend="feeName">' + esc(chName(CHANNELS[0])) + '</span> <b data-legend="fee">' + money(feeAmt) + ' (' + Math.round(feeAmt / price * 100) + '%)</b></li><li class="legend__vat">' + esc(c.splitVat) + ' <b data-legend="vat">' + money(vat + domiaVat) + ' (' + Math.round((vat + domiaVat) / price * 100) + '%)</b></li></ul>\n</div>\n';

    s += '<div class="calc__panel">\n<h2 class="calc__h">' + esc(c.byChannel) + '</h2>\n<ul class="chbars">' + CHANNELS.map(function (x, i) {
      var v = payout(price, x[1]);
      return '<li><span>' + esc(chName(x)) + '</span><div class="chbars__track"><span data-chbar="' + i + '" style="width:' + (v / (price / 1.1 * (1 - com * 1.21)) * 100).toFixed(1) + '%"></span></div><b data-chval="' + i + '">' + money(v) + '</b></li>';
    }).join('') + '</ul>\n</div>\n';

    s += '<div class="calc__panel">\n<h2 class="calc__h">' + esc(c.year) + '</h2>\n<div class="calc__inputs">\n';
    s += '<div class="range"><label for="c-nights">' + esc(c.nights) + '</label><output for="c-nights"><span data-out="nights">' + nights + '</span> ' + esc(c.nightsUnit) + '</output><input id="c-nights" type="range" min="4" max="28" step="1" value="' + nights + '" data-in="nights"></div>\n';
    s += '<div class="range"><label for="c-rate">' + esc(c.rate) + '</label><output for="c-rate"><span data-out="rate">' + money(rate) + '</span> ' + esc(c.rateUnit) + '</output><input id="c-rate" type="range" min="50" max="400" step="5" value="' + rate + '" data-in="rate"></div>\n</div>\n';
    s += '<p class="annual"><span>' + esc(c.annual) + '</span><b><span data-out="annual" aria-live="polite">' + money(payout(nights * rate * 12, fee0)) + '</span> <small>' + esc(c.perYear) + '</small></b></p>\n<p class="small calc__note">' + esc(c.note) + '</p>\n</div>\n';

    s += '</div>\n<p class="btns calc__btns"><a class="btn btn--gold" href="' + wa(ctx, t.wa.calc) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(c.cta) + '</a><a class="btn btn--ghost" href="' + ctx.href('owners') + '">' + esc(c.back) + '</a></p>\n</div>\n</section>\n';
    return page(ctx, { title: c.title, desc: c.desc, bodyClass: 'p-calc', bar: ownersBar(ctx, t.wa.calc, '.calc__btns') }, s);
  }

  /* ---------- Benidorm guide ---------- */

  function benidorm(ctx) {
    var t = ctx.t, b = t.benidorm, s = '';
    s += '<section class="ghero" data-parallax>\n' + siteImg('levante-balcon', b.heroAlt, '100vw', { cls: 'ghero__img', eager: true }) + '\n<div class="ghero__shade"></div>\n<div class="wrap ghero__in"><h1 class="h1">' + esc(b.h1) + '</h1><p class="lead">' + esc(b.lead) + '</p></div>\n</section>\n';
    function areaLink(a) {
      var count = ctx.homes.filter(function (x) { return x.area === a.key; }).length;
      if (!count) return '';
      return '<a class="tlink" href="' + ctx.href('properties') + '?area=' + encodeURIComponent(a.key) + '">' + esc(fill(count === 1 ? b.homesIn1 : b.homesInN, { n: count, area: a.key })) + icon('arrow') + '</a>';
    }
    function goodFor(a) { return '<p class="area__good"><span>' + esc(b.goodFor) + '</span> ' + esc(a.good.charAt(0).toLowerCase() + a.good.slice(1)) + '</p>'; }
    var pictured = b.areas.filter(function (a) { return a.img; }), plain = b.areas.filter(function (a) { return !a.img; });
    s += '<section class="sec">\n<div class="wrap">\n<div class="sechead"><h2 class="h2">' + esc(b.areasTitle) + '</h2></div>\n<ul class="areas">';
    pictured.forEach(function (a) {
      s += '<li class="area"><div class="area__media">' + siteImg(a.img, a.key, '(min-width: 900px) 44vw, 92vw') + '</div>';
      s += '<div class="area__body"><h3 class="h3">' + esc(a.key) + '</h3><p>' + esc(a.text) + '</p>' + goodFor(a) + areaLink(a) + '</div></li>';
    });
    s += '</ul>\n';
    if (plain.length) s += '<dl class="deflist areas-more">' + plain.map(function (a) { return '<div><dt>' + esc(a.key) + '</dt><dd>' + esc(a.text) + goodFor(a) + areaLink(a) + '</dd></div>'; }).join('') + '</dl>\n';
    s += '</div>\n</section>\n';
    s += '<section class="sec sec--line">\n<div class="wrap split">\n<div class="split__head"><h2 class="h2">' + esc(b.doTitle) + '</h2></div>\n<dl class="deflist split__body">' + b.todo.map(function (it) { return '<div><dt>' + esc(it[0]) + '</dt><dd>' + esc(it[1]) + '</dd></div>'; }).join('') + '</dl>\n</div>\n</section>\n';
    s += '<section class="sec sec--line">\n<div class="wrap">\n<div class="sechead"><h2 class="h2">' + esc(b.picsTitle) + '</h2></div>\n<ul class="pics">' + b.pics.map(function (pc) {
      var d = IMG[pc[0]];
      return '<li class="' + (d[1] > d[0] ? 'pics__tall' : 'pics__wide') + '"><figure>' + siteImg(pc[0], pc[1], '(min-width: 900px) 30vw, 46vw') + '<figcaption>' + esc(pc[1]) + '</figcaption></figure></li>';
    }).join('') + '</ul>\n</div>\n</section>\n';
    s += closing(ctx, b.endTitle);
    return page(ctx, { title: b.title, desc: b.desc, bodyClass: 'p-benidorm', image: 'assets/img/levante-balcon.jpg',
      preloadImage: { src: 'assets/img/levante-balcon.jpg', srcset: 'assets/img/levante-balcon-sm.jpg 900w, assets/img/levante-balcon.jpg 1800w', sizes: '100vw' } }, s);
  }

  /* ---------- about ---------- */

  function about(ctx) {
    var t = ctx.t, a = t.about, s = '';
    s += pageHead(ctx, { h1: a.h1, lead: a.lead });
    s += '<section class="sec sec--flush">\n<div class="wrap story">\n<div class="story__media">' + siteImg('old-town-balcon', a.imgAlt, '(min-width: 900px) 42vw, 92vw') + '</div>\n';
    s += '<div class="story__text"><h2 class="h2 story__tag" lang="en">' + esc(a.storyTitle) + '</h2><div class="prose">' + a.story.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</div></div>\n</div>\n</section>\n';
    s += '<section class="sec sec--line">\n<div class="wrap split">\n<div class="split__head"><h2 class="h2">' + esc(a.valuesTitle) + '</h2></div>\n<dl class="deflist deflist--one split__body">' + a.values.map(function (it) { return '<div><dt>' + esc(it[0]) + '</dt><dd>' + esc(it[1]) + '</dd></div>'; }).join('') + '</dl>\n</div>\n</section>\n';
    s += closing(ctx, a.endTitle);
    return page(ctx, { title: a.title, desc: a.desc, bodyClass: 'p-about' }, s);
  }

  /* ---------- guest information ---------- */

  function guest(ctx) {
    var t = ctx.t, q = t.guest, site = ctx.site, s = '';
    var vars = { from: site.checkInFrom, out: site.checkOutBy, phone: site.phone, email: site.email };
    s += pageHead(ctx, { h1: q.h1, lead: q.lead });
    s += '<section class="sec sec--flush">\n<div class="wrap split">\n<div class="split__head"><h2 class="h2">' + esc(q.everyTitle) + '</h2></div>\n<dl class="deflist split__body">' + q.every.map(function (it) { return '<div><dt>' + esc(it[0]) + '</dt><dd>' + esc(it[1]) + '</dd></div>'; }).join('') + '</dl>\n</div>\n</section>\n';
    s += faqSec(q, vars);
    s += '<section class="sec sec--line">\n<div class="wrap split">\n<div class="split__head"><h2 class="h2">' + esc(q.knowTitle) + '</h2></div>\n<dl class="deflist deflist--one split__body">' + q.know.map(function (it) { return '<div><dt>' + esc(it[0]) + '</dt><dd>' + esc(it[1]) + '</dd></div>'; }).join('') + '</dl>\n</div>\n</section>\n';
    s += closing(ctx, q.endTitle);
    var ld = [faqLd(q, vars)];
    return page(ctx, { title: q.title, desc: q.desc, bodyClass: 'p-guest', jsonld: ld }, s);
  }

  /* ---------- contact ---------- */

  function contact(ctx) {
    var t = ctx.t, c = t.contact, site = ctx.site, s = '';
    s += pageHead(ctx, { h1: c.h1, lead: c.lead });
    s += '<section class="sec sec--flush">\n<div class="wrap contact">\n<div class="contact__ways">\n<ul class="ways">';
    s += '<li><a href="' + wa(ctx, t.wa.general) + '" target="_blank" rel="noopener">' + icon('whatsapp') + '<span><small>' + esc(c.waLabel) + '</small><b>' + esc(site.phone) + '</b></span></a></li>';
    s += '<li><a href="mailto:' + esc(site.email) + '">' + icon('mail') + '<span><small>' + esc(c.emailLabel) + '</small><b>' + esc(site.email) + '</b></span></a></li>';
    s += '<li><a href="' + esc(L.telLink(site)) + '">' + icon('phone') + '<span><small>' + esc(c.phoneLabel) + '</small><b>' + esc(site.phone) + '</b></span></a></li>';
    s += '<li><div>' + icon('pin') + '<span><small>' + esc(c.based) + '</small><b>' + esc(site.locality + ', ' + site.postalCode + ', ' + loc(ctx).country) + '</b></span></div></li>';
    s += '</ul>\n<p class="contact__owner">' + esc(c.owner) + ' <a class="tlink" href="' + ctx.href('owners') + '">' + esc(c.ownerLink) + icon('arrow') + '</a></p>\n</div>\n';
    s += '<form class="form" action="' + esc(L.waLink(site, '')) + '" method="get" target="_blank" data-contact data-wa="' + esc(L.waLink(site, '')) + '" data-email="' + esc(site.email) + '" data-subject="' + esc(c.subject) + '" data-intro="' + esc(c.msgIntro) + '" data-l-name="' + esc(c.msgName) + '" data-l-dates="' + esc(c.msgDates) + '" data-l-guests="' + esc(c.msgGuests) + '" data-l-looking="' + esc(c.msgLooking) + '">\n<h2 class="h3">' + esc(c.formTitle) + '</h2>\n';
    s += '<input type="hidden" name="text" value="' + esc(c.msgIntro) + '">\n';
    s += '<label><span>' + esc(c.name) + '</span><input type="text" name="name" autocomplete="name" placeholder="' + esc(c.namePh) + '" required data-skip></label>\n';
    s += '<div class="form__two"><label><span>' + esc(c.dates) + '</span><input type="text" name="dates" placeholder="' + esc(c.datesPh) + '" data-skip></label><label><span>' + esc(c.guests) + '</span><select name="guests" data-skip>' + c.guestOpts.map(function (g2, i) { return '<option' + (i === 1 ? ' selected' : '') + '>' + esc(g2) + '</option>'; }).join('') + '</select></label></div>\n';
    s += '<label><span>' + esc(c.message) + '</span><textarea name="message" rows="4" placeholder="' + esc(c.messagePh) + '" data-skip></textarea></label>\n';
    s += '<p class="btns"><button class="btn btn--navy" type="submit" data-send="wa">' + icon('whatsapp') + esc(c.send) + '</button><button class="btn btn--ghost" type="submit" data-send="email">' + icon('mail') + esc(c.sendEmail) + '</button></p>\n<p class="small muted">' + esc(c.note) + ' ' + privacyLine(ctx) + '</p>\n</form>\n';
    s += '</div>\n</section>\n';
    return page(ctx, { title: c.title, desc: c.desc, bodyClass: 'p-contact', fab: false }, s);
  }

  /* ---------- legal notice and privacy policy ---------- */

  // One line under every form: what the details are used for, with a link to the privacy policy.
  function privacyLine(ctx) {
    return esc(ctx.t.privacy.formNote) + ' <a href="' + ctx.href('privacy') + '">' + esc(ctx.t.footer.privacy) + '</a>.';
  }

  // The company's details, from Settings. While the company is being incorporated (no registry details yet)
  // its name says so and the tax number is marked provisional, as on the tax card.
  function companyFacts(ctx) {
    var site = ctx.site, l = ctx.t.legal, f = l.f, forming = !String(site.registryDetails || '').trim();
    var name = (site.registeredName || site.legalName) + (forming ? ' (' + l.inFormation + ')' : '');
    var rows = [[f.company, esc(name)], [f.trade, esc(site.name)]];
    if (site.taxId) rows.push([f.taxId, esc(site.taxId) + (forming ? ' (' + esc(l.provisional) + ')' : '')]);
    if (site.registeredAddress) rows.push([f.address, esc(site.registeredAddress) + ', ' + loc(ctx).country]);
    rows.push([f.email, '<a href="mailto:' + esc(site.email) + '">' + esc(site.email) + '</a>']);
    rows.push([f.phone, '<a href="' + esc(L.telLink(site)) + '">' + esc(site.phone) + '</a>']);
    rows.push([f.registry, forming ? esc(l.registryPending) : esc(site.registryDetails)]);
    if (site.url) rows.push([f.web, esc(site.url.replace(/^https?:\/\//, ''))]);
    return { name: name, html: '<dl class="legal__facts">' + rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>' };
  }

  // Legal text: paragraphs, and lists (a list item is plain text, or [lead, text]). {tokens} become links or details.
  function legalBody(ctx, sections, vars) {
    function text(x) { return esc(x).replace(/\{(\w+)\}/g, function (m, k) { return vars[k] == null ? m : vars[k]; }); }
    return sections.map(function (sec) {
      var body = sec[1].map(function (part) {
        if (Array.isArray(part)) return '<ul>' + part.map(function (it) { return '<li>' + (Array.isArray(it) ? '<b>' + esc(it[0]) + '.</b> ' + text(it[1]) : text(it)) + '</li>'; }).join('') + '</ul>';
        var out = text(part);
        return out ? '<p>' + out + '</p>' : '';
      }).join('');
      return '<section><h2>' + esc(sec[0]) + '</h2>' + body + '</section>';
    }).join('\n');
  }

  function legalPage(ctx, copy, cardHtml, vars, bodyClass) {
    var s = pageHead(ctx, { h1: copy.h1, lead: copy.lead });
    s += '<section class="sec sec--flush">\n<div class="wrap legal">\n<aside class="legal__card"><h2 class="h3">' + esc(copy.cardTitle) + '</h2>' + cardHtml + '</aside>\n';
    s += '<div class="legal__body">\n' + legalBody(ctx, copy.sections, vars) + '\n</div>\n</div>\n</section>\n';
    return page(ctx, { title: copy.title, desc: copy.desc, bodyClass: bodyClass }, s);
  }

  function legalVars(ctx, name) {
    var site = ctx.site, l = ctx.t.legal;
    var mail = '<a href="mailto:' + esc(site.email) + '">' + esc(site.email) + '</a>';
    var booking = site.bookingSite ? esc(fill(l.booking, { booking: String(site.bookingSite).replace(/^https?:\/\//, '') })) : esc(l.bookingNoSite);
    return {
      site: esc(site.url ? site.url.replace(/^https?:\/\//, '') : site.name), name: esc(name), email: mail, booking: booking,
      // only claimed once every published home has its licence number filled in
      licences: ctx.homes.length && ctx.homes.every(function (h) { return String(h.licence || '').trim(); }) ? esc(l.licences) : '',
      privacy: '<a href="' + ctx.href('privacy') + '">' + esc(ctx.t.footer.privacy.charAt(0).toLowerCase() + ctx.t.footer.privacy.slice(1)) + '</a>',
      aepd: '<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>'
    };
  }

  function legal(ctx) {
    var co = companyFacts(ctx);
    return legalPage(ctx, ctx.t.legal, co.html, legalVars(ctx, co.name), 'p-legal');
  }

  function privacy(ctx) {
    var co = companyFacts(ctx), p = ctx.t.privacy, v = legalVars(ctx, co.name);
    var card = co.html + '<p class="small muted legal__note">' + esc(p.cardNote).replace('{email}', v.email) + '</p>';
    return legalPage(ctx, p, card, v, 'p-privacy');
  }

  function notFound(ctx) {
    var n = ctx.t.notFound;
    var s = '<section class="phead nf">\n<div class="wrap">\n<h1 class="h1">' + esc(n.h1) + '</h1>\n<p class="lead phead__lead">' + esc(n.text) + '</p>\n<p class="btns"><a class="btn btn--navy" href="' + ctx.href('index') + '">' + esc(n.home) + '</a><a class="btn btn--ghost" href="' + ctx.href('properties') + '">' + esc(n.homes) + '</a></p>\n</div>\n</section>\n';
    return page(ctx, { title: n.title, desc: '', bodyClass: 'p-404', noindex: true }, s);
  }

  var api = {
    ASSET_VERSION: ASSET_VERSION, IMG: IMG, MAP: MAP,
    pages: { index: home, properties: collection, owners: owners, 'owner-calculator': calculator, benidorm: benidorm, about: about, 'guest-info': guest, contact: contact, legal: legal, privacy: privacy },
    homePage: homePage, notFound: notFound
  };
  Object.keys(OWNER_AREAS).forEach(function (id) { api.pages['owners-' + id] = ownerArea(id); });
  g.DomiaTemplates = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
