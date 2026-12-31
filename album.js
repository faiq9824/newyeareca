// ===== ALBUM SCRAPBOOK =====
// Dipencet dari menu "Album": ada animasi buku scrapbook lucu dulu, lalu 5 halaman album muncul berurutan.
// Geser kiri/kanan atau pencet panah kiri/kanan -> halaman terbuka seperti buku. Setelah halaman terakhir (atau pencet X) kembali ke menu.
(function () {
    const W = 360, H = 640;   // ukuran dasar satu halaman (otomatis diskalakan ke layar)

    // ====== GANTI FOTO DI SINI ======
    // Isi dengan alamat foto, urut sesuai nomor slot di halaman (kiri-kanan, atas-bawah). Kosong "" = kotak contoh.
    // Ukuran slot: halaman 1 = [1:1, 1:1, 16:9]; 2 = [1:1, 1:1, 16:9, 16:9]; 3 = [16:9, 16:9, 1:1, 16:9, 16:9, 16:9];
    //              4 = [1:1, 16:9, 4:3, 4:3]; 5 = [16:9, 16:9, 16:9]
    const PHOTOS = {
        met:    ["images/wen1.jpg", "images/wen2.jpg", "images/wen3.jpg"],
        date:   ["images/wen4.jpg", "images/wen5.jpg", "images/wen6.jpg", "images/wen7.jpg"],
        school: ["images/wen10.jpg", "images/wen9.jpg", "images/1wen8.jpg", "images/wen11.jpg", "images/wen12.jpg", "images/wen13.jpg"],
        cats:   ["images/1wen15.jpg", "images/wem17.jpg", "images/wen19.jpg", "images/wen18.jpg"],
        bye:    ["images/wen20.jpg", "images/wen21.jpg", "images/wen22.jpg"]
    };
    const ROOT_BG = "images/pinkbg.png";   // background halaman album (sama seperti halaman lain)

    const font = document.createElement("link");
    font.rel = "stylesheet"; font.href = "https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap";
    document.head.appendChild(font);

    // ====== alat bantu ======
    function rng(seed) { let a = Math.floor(seed) >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function torn(w, h, seed, amp) {                    // tepi kertas sobek (clip-path)
        const r = rng(seed * 13 + 7), p = [], st = 11;
        for (let x = 0; x <= w; x += st) p.push([x, r() * amp]);
        for (let y = st; y <= h; y += st) p.push([w - r() * amp, y]);
        for (let x = w - st; x >= 0; x -= st) p.push([x, h - r() * amp]);
        for (let y = h - st; y >= st; y -= st) p.push([r() * amp, y]);
        return p.map(q => q[0].toFixed(1) + "px " + q[1].toFixed(1) + "px").join(",");
    }
    const abs = (cls, x, y, w, h, rot, inner, st) => '<div class="' + cls + '" style="left:' + x + 'px;top:' + y + 'px;' + (w ? 'width:' + w + 'px;' : '') + (h ? 'height:' + h + 'px;' : '') + 'transform:rotate(' + (rot || 0) + 'deg);' + (st || '') + '">' + (inner || '') + '</div>';
    const patch = (x, y, w, h, rot, css, seed) => abs("pa", x, y, w, h, rot, "", css + ';clip-path:polygon(' + torn(w, h, seed || x + y, 5) + ')');
    const note = (x, y, w, h, rot, html, o) => { o = o || {}; return abs("nw", x, y, w, h, rot, '<div class="nt" style="background:' + (o.bg || 'var(--paper)') + ';clip-path:polygon(' + torn(w, h, o.seed || x * 3 + y, o.amp || 3.5) + ');' + (o.fs ? 'font-size:' + o.fs + 'px;' : '') + (o.st || '') + '">' + html + '</div>' + (o.tape ? '<span class="tp t-' + o.tape + '" style="left:' + (o.tl || 40) + '%;top:-8px"></span>' : '')); };
    const sk = (x, y, w, rot, svg, h) => abs("sk", x, y, w, h || w, rot, svg);
    const svg = inner => '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
    const CAM = '<svg viewBox="0 0 24 24"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

    // polaroid: pw x ph = ukuran foto (sesuai rasio), frame ditambah otomatis
    function pol(pg, i, x, y, pw, ph, rot, tape, label) {
        const fw = pw + 16, fh = ph + 8 + 30, src = (PHOTOS[pg] || [])[i];
        const inner = src ? '<img src="' + src + '" alt="" draggable="false">' : '<span class="phd">' + CAM + '<b>' + label + '</b></span>';
        return abs("pol", x, y, fw, fh, rot, '<div class="ph' + (src ? ' has' : '') + '" style="width:' + pw + 'px;height:' + ph + 'px"' + (src ? ' data-src="' + src + '"' : '') + '>' + inner + '</div><span class="pheart">♡</span><span class="tp t-' + tape + '" style="left:calc(50% - 25px);top:-10px;transform:rotate(' + ((i % 2 ? 3 : -4)) + 'deg)"></span>');
    }

    // ====== stiker (SVG) ======
    const ST = (c, s, w) => 'fill="' + c + '" stroke="' + s + '" stroke-width="' + (w || 3.4) + '" stroke-linejoin="round" stroke-linecap="round"';
    const heart = (c, s) => svg('<path d="M50 86 C8 56 16 20 50 38 C84 20 92 56 50 86Z" ' + ST(c, s, 4) + '/>');
    const heartO = s => svg('<path d="M50 86 C8 56 16 20 50 38 C84 20 92 56 50 86Z" fill="none" stroke="' + s + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>');
    const star = (c, s) => svg('<path d="M50 8 L61 38 L93 40 L68 60 L77 92 L50 74 L23 92 L32 60 L7 40 L39 38Z" ' + ST(c, s, 4) + '/>');
    const spark = s => svg('<path d="M50 8 V30 M50 70 V92 M8 50 H30 M70 50 H92 M22 22 L34 34 M66 66 L78 78 M78 22 L66 34 M34 66 L22 78" stroke="' + s + '" stroke-width="6" stroke-linecap="round"/>');
    const dash = s => svg('<path d="M14 70 Q40 20 60 50 T90 30" fill="none" stroke="' + s + '" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round"/>');
    const paw = (c) => svg('<g fill="' + c + '"><ellipse cx="50" cy="66" rx="20" ry="17"/><ellipse cx="20" cy="42" rx="9" ry="12" transform="rotate(-20 20 42)"/><ellipse cx="38" cy="26" rx="9" ry="12" transform="rotate(-6 38 26)"/><ellipse cx="62" cy="26" rx="9" ry="12" transform="rotate(6 62 26)"/><ellipse cx="80" cy="42" rx="9" ry="12" transform="rotate(20 80 42)"/></g>');
    const bow = (c, d, s) => svg('<g ' + ST(c, s) + '><path d="M50 50 C28 16 4 24 8 50 C4 76 28 84 50 50Z"/><path d="M50 50 C72 16 96 24 92 50 C96 76 72 84 50 50Z"/><path d="M44 58 L26 94 L42 88 L50 98Z" fill="' + d + '"/><path d="M56 58 L74 94 L58 88 L50 98Z" fill="' + d + '"/><ellipse cx="50" cy="50" rx="10" ry="12" fill="' + d + '"/></g>');
    const stamp = (c, h) => svg('<rect x="8" y="8" width="84" height="84" fill="#fff4f2" stroke="' + c + '" stroke-width="7" stroke-dasharray="6 4"/><rect x="20" y="20" width="60" height="60" fill="' + c + '" opacity=".35" stroke="' + h + '" stroke-width="2.4"/><path d="M50 72 C26 54 32 36 50 46 C68 36 74 54 50 72Z" fill="' + h + '"/>');
    const bubble = (t, c) => svg('<path d="M12 14 H88 Q96 14 96 24 V56 Q96 66 88 66 H58 L40 86 L42 66 H12 Q4 66 4 56 V24 Q4 14 12 14Z" fill="#fff4e6" stroke="' + c + '" stroke-width="3.6" stroke-linejoin="round"/><text x="50" y="52" text-anchor="middle" font-size="30" font-weight="700" font-family="Caveat,cursive" fill="' + c + '">' + t + '</text>');
    const smile = c => svg('<path d="M18 40 Q50 98 82 40" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="30" r="4" fill="' + c + '"/><circle cx="66" cy="30" r="4" fill="' + c + '"/>');
    const frog = (c) => svg('<g ' + ST(c, '#3f5b2e', 3) + '><ellipse cx="50" cy="64" rx="40" ry="27"/><circle cx="28" cy="38" r="15"/><circle cx="72" cy="38" r="15"/></g><circle cx="28" cy="38" r="7" fill="#fff" stroke="#3f5b2e" stroke-width="2"/><circle cx="72" cy="38" r="7" fill="#fff" stroke="#3f5b2e" stroke-width="2"/><circle cx="29" cy="39" r="3.4" fill="#2f3f25"/><circle cx="71" cy="39" r="3.4" fill="#2f3f25"/><ellipse cx="22" cy="68" rx="7" ry="5" fill="#f4a9a0" opacity=".85"/><ellipse cx="78" cy="68" rx="7" ry="5" fill="#f4a9a0" opacity=".85"/><path d="M42 68 Q50 76 58 68" fill="none" stroke="#3f5b2e" stroke-width="3" stroke-linecap="round"/>');
    const frogHands = c => svg('<g ' + ST(c, '#3f5b2e', 3) + '><ellipse cx="50" cy="64" rx="40" ry="27"/><circle cx="28" cy="38" r="15"/><circle cx="72" cy="38" r="15"/><ellipse cx="24" cy="92" rx="12" ry="8"/><ellipse cx="76" cy="92" rx="12" ry="8"/></g><circle cx="28" cy="38" r="7" fill="#fff" stroke="#3f5b2e" stroke-width="2"/><circle cx="72" cy="38" r="7" fill="#fff" stroke="#3f5b2e" stroke-width="2"/><circle cx="29" cy="39" r="3.4" fill="#2f3f25"/><circle cx="71" cy="39" r="3.4" fill="#2f3f25"/><ellipse cx="22" cy="66" rx="7" ry="5" fill="#f4a9a0" opacity=".85"/><ellipse cx="78" cy="66" rx="7" ry="5" fill="#f4a9a0" opacity=".85"/><path d="M42 66 Q50 74 58 66" fill="none" stroke="#3f5b2e" stroke-width="3" stroke-linecap="round"/>');
    const books = () => svg('<g stroke="#44603a" stroke-width="3" stroke-linejoin="round"><rect x="10" y="64" width="80" height="22" rx="3" fill="#8fb07a"/><path d="M16 70 H84 M16 80 H84" stroke="#f3ecd2" stroke-width="3"/><rect x="16" y="42" width="72" height="22" rx="3" fill="#b9cf9c"/><path d="M22 48 H82 M22 58 H82" stroke="#f3ecd2" stroke-width="3"/><rect x="22" y="20" width="62" height="22" rx="3" fill="#7da266"/><path d="M28 26 H78 M28 36 H78" stroke="#f3ecd2" stroke-width="3"/></g>');
    const sprout = () => svg('<g stroke="#44603a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M50 92 V52" fill="none"/><path d="M50 56 C28 54 20 36 24 24 C44 24 52 38 50 56Z" fill="#a9c98a"/><path d="M50 62 C70 60 80 46 76 34 C58 34 48 46 50 62Z" fill="#8fb872"/></g>');
    const cat = (c, o) => { o = o || {}; const eyes = o.open ? '<circle cx="34" cy="54" r="5" fill="#2e2118"/><circle cx="66" cy="54" r="5" fill="#2e2118"/><circle cx="35.5" cy="52.5" r="1.6" fill="#fff"/><circle cx="67.5" cy="52.5" r="1.6" fill="#fff"/>' : o.yellow ? '<circle cx="34" cy="54" r="7" fill="#f2d44b"/><circle cx="66" cy="54" r="7" fill="#f2d44b"/><circle cx="34" cy="54" r="3.4" fill="#222"/><circle cx="66" cy="54" r="3.4" fill="#222"/>' : '<path d="M28 54 Q34 60 40 54 M60 54 Q66 60 72 54" fill="none" stroke="#5b3c29" stroke-width="3" stroke-linecap="round"/>'; return svg('<g ' + ST(c, o.line || '#6b4a36', 3) + '><path d="M16 46 L20 8 L44 26Z"/><path d="M84 46 L80 8 L56 26Z"/></g><path d="M23 36 L24 17 L37 27Z M77 36 L76 17 L63 27Z" fill="#f3b0b6"/><ellipse cx="50" cy="56" rx="38" ry="32" ' + ST(c, o.line || '#6b4a36', 3) + '/>' + (o.patch ? '<path d="M50 25 C30 24 18 40 20 56 C34 50 40 38 50 25Z" fill="' + o.patch + '"/>' : '') + (o.stripe ? '<path d="M44 26 V36 M50 25 V38 M56 26 V36" stroke="' + o.stripe + '" stroke-width="3.4" stroke-linecap="round"/>' : '') + eyes + '<path d="M46 63 L54 63 L50 68Z" fill="#e58a8a"/><path d="M50 68 Q44 74 39 70 M50 68 Q56 74 61 70" fill="none" stroke="' + (o.line || '#6b4a36') + '" stroke-width="2.4" stroke-linecap="round"/><path d="M12 60 L28 64 M12 70 L28 68 M88 60 L72 64 M88 70 L72 68" stroke="' + (o.line || '#6b4a36') + '" stroke-width="2" stroke-linecap="round"/><ellipse cx="28" cy="66" rx="6" ry="4" fill="#f5a9a9" opacity=".7"/><ellipse cx="72" cy="66" rx="6" ry="4" fill="#f5a9a9" opacity=".7"/>'); };
    const catPaws = (c, o) => cat(c, o).replace('</svg>', '<g ' + ST('#fff8ee', '#6b4a36', 3) + '><ellipse cx="30" cy="92" rx="11" ry="7"/><ellipse cx="70" cy="92" rx="11" ry="7"/></g></svg>');
    const camera = () => svg('<g stroke="#5e3f27" stroke-width="3.2" stroke-linejoin="round"><rect x="8" y="30" width="84" height="56" rx="10" fill="#b58a62"/><path d="M32 30 L38 16 H62 L68 30Z" fill="#9a7048"/><circle cx="50" cy="58" r="21" fill="#6b4a30"/><circle cx="50" cy="58" r="14" fill="#8db0c9"/><circle cx="45" cy="52" r="4" fill="#fff" stroke="none" opacity=".8"/><rect x="72" y="36" width="12" height="8" rx="2" fill="#e8d4b0"/></g>');
    const fish = () => svg('<g stroke="#4d5f6b" stroke-width="3" stroke-linejoin="round"><path d="M14 50 C30 22 66 22 80 50 C66 78 30 78 14 50Z" fill="#9fb4bf"/><path d="M78 50 L96 32 V68Z" fill="#8aa0ac"/><circle cx="30" cy="46" r="4" fill="#33424b" stroke="none"/><path d="M50 32 V68" fill="none" opacity=".5"/></g>');
    const fishbone = () => svg('<g stroke="#6b4a36" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="#e9dcc3"><path d="M22 50 H78 M34 50 L30 34 M46 50 L42 32 M58 50 L54 33 M34 50 L30 66 M46 50 L42 68 M58 50 L54 67" fill="none"/><path d="M80 50 L96 36 V64Z"/><circle cx="20" cy="50" r="9"/></g>');
    const yarn = () => svg('<g stroke="#a04654" stroke-width="3" stroke-linecap="round"><circle cx="46" cy="52" r="32" fill="#e98a9a"/><path d="M20 40 Q44 58 70 36 M18 58 Q44 78 74 54 M32 26 Q56 48 76 70" fill="none"/><path d="M66 78 Q86 92 98 80" fill="none" stroke="#e98a9a" stroke-width="4"/></g>');
    const santa = () => svg('<g stroke="#7a2a2a" stroke-width="3" stroke-linejoin="round"><circle cx="50" cy="62" r="30" fill="#f8d9c4"/><path d="M18 64 C20 70 30 92 50 92 C70 92 80 70 82 64 C66 74 34 74 18 64Z" fill="#fff"/><path d="M16 46 C18 14 60 2 74 22 C78 30 80 38 84 46 C62 34 38 34 16 46Z" fill="#d1343b"/><rect x="12" y="42" width="76" height="14" rx="7" fill="#fff"/><circle cx="82" cy="18" r="9" fill="#fff"/></g><circle cx="38" cy="64" r="3" fill="#4a2a2a"/><circle cx="62" cy="64" r="3" fill="#4a2a2a"/><ellipse cx="50" cy="70" rx="5" ry="4" fill="#f09a8c"/><ellipse cx="30" cy="70" rx="5" ry="3.4" fill="#f3a39a" opacity=".8"/><ellipse cx="70" cy="70" rx="5" ry="3.4" fill="#f3a39a" opacity=".8"/>');
    const snowman = () => svg('<g stroke="#8a4b3a" stroke-width="3" stroke-linejoin="round"><circle cx="50" cy="70" r="26" fill="#fff"/><circle cx="50" cy="34" r="19" fill="#fff"/><rect x="34" y="8" width="32" height="14" fill="#3a2a2a"/><rect x="28" y="20" width="44" height="6" rx="3" fill="#3a2a2a"/><rect x="34" y="16" width="32" height="4" fill="#c63a3a" stroke="none"/><path d="M34 50 Q50 60 66 50 L66 58 Q50 68 34 58Z" fill="#c63a3a"/><path d="M46 38 L64 41 L46 44Z" fill="#f2862e"/></g><circle cx="43" cy="31" r="2.4" fill="#2e2118"/><circle cx="57" cy="31" r="2.4" fill="#2e2118"/><circle cx="50" cy="72" r="3" fill="#5a3a2a"/><circle cx="50" cy="82" r="3" fill="#5a3a2a"/><path d="M26 62 L8 50 M74 62 L92 50" stroke="#6b4a36" stroke-width="4" stroke-linecap="round"/>');
    const tree = () => svg('<g stroke="#2f5a30" stroke-width="3" stroke-linejoin="round"><path d="M50 8 L72 34 H62 L82 58 H68 L90 86 H10 L32 58 H18 L38 34 H28Z" fill="#4f8a4c"/><rect x="42" y="86" width="16" height="10" fill="#7a4a2a" stroke="#4f2f1a"/></g><path d="M50 4 L53 13 H62 L55 18 L58 27 L50 21 L42 27 L45 18 L38 13 H47Z" fill="#f5c542" stroke="#b08a1a" stroke-width="2"/><circle cx="40" cy="52" r="5" fill="#d1343b"/><circle cx="62" cy="68" r="5" fill="#f5c542"/><circle cx="34" cy="76" r="5" fill="#d1343b"/><circle cx="52" cy="40" r="4" fill="#f5c542"/>');
    const gift = (c, r) => svg('<g stroke="#5a2a2a" stroke-width="3" stroke-linejoin="round"><rect x="12" y="40" width="76" height="52" rx="4" fill="' + c + '"/><rect x="8" y="30" width="84" height="16" rx="3" fill="' + c + '"/><rect x="43" y="30" width="14" height="62" fill="' + r + '"/><path d="M50 30 C30 4 14 14 26 28Z M50 30 C70 4 86 14 74 28Z" fill="' + r + '"/></g>');
    const cane = () => svg('<path d="M64 94 V38 C64 10 28 10 28 38" fill="none" stroke="#5a2a2a" stroke-width="20" stroke-linecap="round"/><path d="M64 94 V38 C64 10 28 10 28 38" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M64 94 V38 C64 10 28 10 28 38" fill="none" stroke="#d1343b" stroke-width="14" stroke-dasharray="7 9" stroke-linecap="butt"/>');
    const wreath = () => svg('<circle cx="50" cy="52" r="34" fill="none" stroke="#2f5a30" stroke-width="22"/><circle cx="50" cy="52" r="34" fill="none" stroke="#4f8a4c" stroke-width="16"/><g fill="#d1343b" stroke="#7a2a2a" stroke-width="2"><circle cx="22" cy="60" r="5"/><circle cx="78" cy="58" r="5"/><circle cx="50" cy="86" r="5"/><circle cx="34" cy="30" r="4"/></g><path d="M50 22 C34 4 22 14 34 26Z M50 22 C66 4 78 14 66 26Z" fill="#d1343b" stroke="#7a2a2a" stroke-width="3"/><circle cx="50" cy="24" r="6" fill="#b52a30" stroke="#7a2a2a" stroke-width="2.4"/>');
    const holly = () => svg('<g stroke="#2f5a30" stroke-width="3" stroke-linejoin="round" fill="#4f8a4c"><path d="M50 56 C34 28 10 40 12 62 C30 60 40 66 50 56Z"/><path d="M50 56 C66 28 90 40 88 62 C70 60 60 66 50 56Z"/></g><g fill="#d1343b" stroke="#7a2a2a" stroke-width="2.4"><circle cx="42" cy="64" r="8"/><circle cx="58" cy="64" r="8"/><circle cx="50" cy="52" r="8"/></g>');
    const flake = s => svg('<g stroke="' + s + '" stroke-width="5" stroke-linecap="round"><path d="M50 8 V92 M14 29 L86 71 M14 71 L86 29"/><path d="M40 16 L50 26 L60 16 M40 84 L50 74 L60 84" fill="none" stroke-width="4"/></g>');
    function breath(w, h, seed, c1, c2) {                 // buket bunga kecil (baby's breath)
        const r = rng(seed); let s = '<g stroke="#8a7a52" stroke-width="1.6" fill="none">'; const fl = [];
        for (let i = 0; i < 9; i++) { const x0 = w * (0.3 + r() * 0.4), x1 = w * (0.08 + r() * 0.84), y1 = h * (0.06 + r() * 0.5); s += '<path d="M' + x0.toFixed(0) + ' ' + h + ' Q' + ((x0 + x1) / 2).toFixed(0) + ' ' + (h * 0.55).toFixed(0) + ' ' + x1.toFixed(0) + ' ' + y1.toFixed(0) + '"/>'; for (let k = 0; k < 4; k++) fl.push([x1 + (r() - .5) * 34, y1 + (r() - .3) * 36 + k * 6]); }
        s += '</g>'; fl.forEach((p, i) => { const R = 5 + r() * 4; s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + R.toFixed(1) + '" fill="' + (i % 2 ? c1 : c2) + '" stroke="#d9728f" stroke-width="1"/><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="1.8" fill="#f5c542"/>'; });
        return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    // ====== isi 5 halaman ======
    const UL = '<svg class="ul" viewBox="0 0 200 10" preserveAspectRatio="none"><path d="M2 6 Q50 0 100 5 T198 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
    const gingham = (c, s) => 'background-image:linear-gradient(90deg,' + c + ' 50%,transparent 50%),linear-gradient(' + c + ' 50%,transparent 50%);background-size:' + (s || 22) + 'px ' + (s || 22) + 'px';
    const plaid = (a, b) => 'background-image:repeating-linear-gradient(90deg,' + a + ' 0 6px,transparent 6px 26px),repeating-linear-gradient(0deg,' + a + ' 0 6px,transparent 6px 26px),repeating-linear-gradient(90deg,' + b + ' 0 2px,transparent 2px 13px),repeating-linear-gradient(0deg,' + b + ' 0 2px,transparent 2px 13px)';
    const sc = (t, fs, extra) => '<span class="sc" style="font-size:' + fs + 'px;' + (extra || '') + '">' + t + '</span>';
    const check = (lines, fs) => '<div class="ck" style="font-size:' + fs + 'px">' + lines.map(l => '<p><i></i>' + l + '</p>').join('') + '</div>';

    function pgMet() {
        const g = gingham('rgba(233,120,160,.42)');
        return patch(-12, -12, 170, 124, -6, g + ';background-color:#fde3ea', 3) + patch(258, 318, 130, 180, 8, g + ';background-color:#fde3ea', 5) + patch(-10, 400, 210, 250, 4, 'background:#fbe0e6', 9) +
            patch(190, 180, 190, 150, -5, 'background:#fcd9e1', 11) + patch(130, 530, 250, 120, 3, g + ';background-color:#fde3ea', 14) +
            sk(-18, 460, 175, 0, breath(170, 190, 3, '#ffe0e7', '#f8b0c4'), 195) + sk(292, 86, 80, 8, breath(80, 90, 8, '#ffe0e7', '#f8b0c4'), 90) +
            pol('met', 0, 24, 140, 140, 140, -4, 'pk', '1:1') + pol('met', 1, 196, 132, 140, 140, 3, 'gi', '1:1') + pol('met', 2, 30, 332, 280, 158, -1.2, 'dt', '16:9') +
            note(14, 14, 332, 74, -1.5, sc('The Day We First Met <i>♡</i>', 31) + UL, { fs: 15 }) + note(178, 88, 168, 46, 2.5, 'A little moment, a beautiful beginning.', { fs: 15, tape: 'pk', tl: 42 }) +
            note(46, 542, 286, 72, -1, 'And somehow, that little moment became a memory worth keeping forever. <i>♡</i>', { fs: 15.5 }) +
            sk(4, 252, 56, -8, stamp('#eaa9ba', '#d9628a'), 66) + sk(300, 560, 52, 10, stamp('#eaa9ba', '#d9628a'), 62) + sk(6, 556, 96, -6, bow('#f5a9c0', '#e0759b', '#c25d82')) + sk(296, 268, 58, 12, bow('#f5a9c0', '#e0759b', '#c25d82')) +
            sk(166, 126, 34, 0, heartO('#d9628a')) + sk(158, 292, 30, 0, star('#f9b4c6', '#d9628a')) + sk(318, 38, 26, 0, star('#f9b4c6', '#d9628a')) + sk(8, 130, 40, -10, spark('#d9628a')) + sk(336, 470, 30, 0, heartO('#d9628a')) + sk(270, 220, 26, 0, heartO('#d9628a')) + sk(120, 500, 24, 0, heartO('#d9628a')) + sk(8, 360, 28, 0, heartO('#d9628a'));
    }

    function pgDate() {
        const g = gingham('rgba(110,72,36,.38)'), lines = 'background:#f2e1c6 repeating-linear-gradient(transparent 0 17px,rgba(106,67,38,.18) 17px 18px)';
        return patch(-10, 300, 130, 190, -6, g + ';background-color:#e6cfa8', 2) + patch(270, 340, 120, 160, 6, g + ';background-color:#e6cfa8', 4) + patch(-6, 560, 140, 100, 2, g + ';background-color:#e6cfa8', 6) +
            patch(180, 60, 190, 140, 5, 'background:#d9bc92', 8) + patch(-10, 170, 160, 150, -4, 'background:#dcc19a', 10) +
            pol('date', 0, 20, 104, 118, 118, -3, 'gi', '1:1') + pol('date', 1, 206, 100, 118, 118, 3, 'gi', '1:1') + pol('date', 2, 112, 268, 222, 125, 1.5, 'pl', '16:9') + pol('date', 3, 14, 420, 222, 125, -1.5, 'gi', '16:9') +
            note(10, 12, 236, 64, -1, '<i class="hole" style="top:8px"></i><i class="hole" style="top:26px"></i><i class="hole" style="top:44px"></i>' + sc('Our First Date <i>♡</i>', 30, 'margin-left:20px'), { bg: lines, fs: 15 }) +
            note(212, 18, 142, 76, 3, 'A first experience, full of questions... and a little bit of cuteness <i>♡</i>', { fs: 13.5, tape: 'gi', tl: 38 }) +
            note(6, 268, 100, 112, -5, 'Our first date... what a funny and memorable day! <i>♡</i>', { fs: 14 }) +
            sk(264, 414, 82, 6, camera()) + sk(258, 494, 92, -4, cat('#e6c79a', { patch: '#cf9a5a', stripe: '#a8743a', open: true, line: '#7a5532' })) +
            note(34, 588, 296, 48, -1, '<span class="oval"></span>' + sc('Thank you for being there <i>♡</i>', 21, 'position:relative'), { bg: 'transparent', amp: 0 }) +
            sk(2, 232, 76, -6, bubble('???', '#7a5532'), 76) + sk(296, 236, 60, 10, bow('#d1a77a', '#a97c4e', '#6a4326')) +
            sk(122, 80, 26, 0, heartO('#7a5532')) + sk(246, 238, 24, 0, star('#d9b383', '#7a5532')) + sk(150, 232, 26, 0, star('#d9b383', '#7a5532')) + sk(270, 380, 46, 0, smile('#7a5532')) + sk(8, 420, 30, 0, heartO('#7a5532')) + sk(298, 126, 40, 0, heartO('#7a5532')) + sk(12, 392, 36, 0, dash('#7a5532'));
    }

    function pgSchool() {
        const g = gingham('rgba(96,140,70,.42)');
        return patch(-10, -10, 150, 140, -4, 'background:#e8dfc0', 2) + patch(250, 150, 130, 190, 6, g + ';background-color:#e1ecc9', 4) + patch(-12, 430, 170, 230, 4, g + ';background-color:#e1ecc9', 6) + patch(160, 560, 230, 100, -3, g + ';background-color:#e1ecc9', 9) +
            patch(120, 30, 260, 120, 3, 'background:#e9e2c2', 12) +
            pol('school', 0, 14, 176, 140, 79, -2, 'gi', '16:9') + pol('school', 1, 188, 172, 140, 79, 2.5, 'gi', '16:9') + pol('school', 2, 22, 304, 104, 104, -2, 'dt', '1:1') + pol('school', 3, 150, 312, 140, 79, 1.5, 'gi', '16:9') + pol('school', 4, 12, 450, 140, 79, -1.5, 'gi', '16:9') + pol('school', 5, 186, 446, 140, 79, 2, 'dt', '16:9') +
            note(12, 22, 338, 86, -1, sc('School Memories<br>with you <i>♡</i>', 30), { fs: 15 }) + note(196, 108, 152, 64, 2.5, check(['study together', 'talk a lot', 'make memories <i>♡</i>'], 15), {}) +
            note(70, 588, 224, 48, -1.5, 'Different classes, Same story <i>♡</i>', { fs: 17 }) +
            sk(2, -2, 88, -4, frogHands('#9cc47c')) + sk(284, 138, 74, 4, frogHands('#a6cb86')) + sk(0, 536, 84, 0, frogHands('#9cc47c')) + sk(262, 562, 98, 0, frog('#a6cb86')) + sk(296, 300, 56, 6, books()) +
            sk(2, 282, 46, -4, bubble(':3', '#47633a'), 46) + sk(300, 392, 50, 8, sprout()) + sk(92, 596, 44, 0, bow('#a8c58a', '#7da266', '#44603a')) + sk(148, 296, 26, 0, star('#b9cf9c', '#47633a')) + sk(22, 130, 28, 0, star('#b9cf9c', '#47633a')) + sk(330, 300, 30, 0, heartO('#47633a')) + sk(128, 430, 28, 0, heartO('#47633a')) + sk(110, 150, 30, 0, spark('#47633a'));
    }

    function pgCats() {
        const gg = gingham('rgba(120,150,95,.4)'), gp = gingham('rgba(224,130,140,.4)');
        return patch(-8, -8, 190, 660, 0, gg + ';background-color:#e4ebd2', 2) + patch(170, -8, 200, 660, 0, gp + ';background-color:#f6dcd6', 4) + patch(120, 140, 160, 120, 3, 'background:#e9dcbc', 6) + patch(-6, 500, 180, 150, 2, 'background:#d3dbbc', 8) + patch(190, 540, 190, 110, -2, 'background:#ecd6a8', 10) +
            pol('cats', 0, 20, 158, 126, 126, -2.5, 'gr', '1:1') + pol('cats', 1, 166, 202, 170, 96, 2, 'rd', '16:9') + pol('cats', 2, 14, 346, 150, 112, -2, 'bl', '4:3') + pol('cats', 3, 184, 352, 150, 112, 2, 'ye', '4:3') +
            note(8, 38, 332, 92, -2, '<span class="wood"></span>' + sc('Good Times', 40, 'position:relative') + '<span class="sc" style="font-size:22px;position:relative">with you <i>♡</i></span>', { bg: 'linear-gradient(#e8cf9f,#d9b97d)', fs: 15, amp: 4 }) +
            note(196, 134, 152, 64, 2, check(['study together', 'talk a lot', 'make memories <i>♡</i>'], 14), {}) +
            note(84, 518, 204, 76, -2, 'Thank you for being a part of our story <i>♡</i>', { fs: 18 }) +
            sk(14, -6, 150, 0, catPaws('#f0b667', { patch: '#fff4e2', stripe: '#d98a2a' }), 112) + sk(-8, 220, 62, 0, cat('#2d2a2e', { yellow: true, line: '#111' }), 62) + sk(294, 262, 70, 6, catPaws('#fff3e6', { open: false, line: '#7a5a46' }), 70) +
            sk(-2, 512, 100, -4, catPaws('#a7a7ad', { stripe: '#6c6c74', line: '#6b6b72' }), 100) + sk(262, 530, 102, 4, catPaws('#f4e1cb', { patch: '#e4b98f', line: '#8a6a52' }), 102) +
            sk(146, 108, 62, 10, fish()) + sk(222, 590, 44, -6, fishbone()) + sk(296, 590, 58, 0, yarn()) + sk(100, 596, 34, 0, paw('#8a5a3a')) + sk(60, 316, 32, 8, paw('#c9908a')) + sk(318, 190, 36, -8, paw('#d98a98')) + sk(338, 444, 30, 0, paw('#d98a98')) +
            sk(6, 480, 26, 0, paw('#8a5a3a')) + sk(160, 332, 28, 0, paw('#8a5a3a')) + sk(330, 100, 30, 0, star('#f5c542', '#b08a1a')) + sk(342, 4, 28, 0, star('#f5c542', '#b08a1a')) + sk(6, 140, 24, 0, star('#f5c542', '#b08a1a')) + sk(318, 330, 30, 0, star('#f5c542', '#b08a1a')) + sk(130, 586, 22, 0, heart('#7a5232', '#4a2f1a'));
    }

    function pgBye() {
        const red = plaid('rgba(255,170,170,.28)', 'rgba(90,10,14,.3)');
        return patch(-8, -8, 380, 660, 0, red + ';background-color:#b23b3b', 2) + patch(-10, 130, 150, 170, -6, 'background:#4f7a46', 4) + patch(250, 280, 130, 200, 5, 'background:#4f7a46', 6) + patch(60, 470, 200, 190, 3, 'background:#4f7a46', 8) +
            patch(210, 30, 160, 110, 4, 'background:#f1e0c4', 10) + patch(-6, 340, 140, 130, 3, 'background:#f1e0c4', 12) + patch(230, 480, 150, 160, -3, 'background:#f1e0c4', 14) +
            pol('bye', 0, 16, 204, 180, 101, -2, 'gr', '16:9') + pol('bye', 1, 146, 330, 180, 101, 2, 'rd', '16:9') + pol('bye', 2, 16, 456, 180, 101, -1.5, 'gr', '16:9') +
            note(12, 24, 336, 98, -1.5, sc('Goodbye 2026', 38, 'color:#b3262d') + '<span class="sc" style="font-size:19px;color:#3f6a3a">Thanks for all the memories <i>♡</i></span>', { fs: 15 }) +
            note(190, 128, 160, 74, 2, check(['study, grow, and learn', 'make more memories', 'see you in 2027 <i>♡</i>'], 13), { st: 'color:#7a2a2a' }) +
            note(64, 592, 276, 44, -1, '<span class="sc" style="font-size:19px;color:#3f6a3a">Farewell to 2026... and hello to new beginnings <i>♡</i></span>', { fs: 15 }) +
            sk(4, -10, 104, -4, santa()) + sk(112, 2, 60, 8, holly()) + sk(292, -4, 70, 10, bow('#d1343b', '#a6232a', '#6d1117')) + sk(256, 212, 96, 4, tree()) + sk(2, 340, 126, -2, snowman(), 126) + sk(250, 478, 56, -6, gift('#c9a46a', '#d1343b')) + sk(298, 504, 60, 6, gift('#4f8a4c', '#d1343b')) +
            sk(318, 340, 40, 12, cane()) + sk(220, 468, 40, 0, flake('#fff')) + sk(120, 140, 30, 0, flake('#fff')) + sk(326, 218, 22, 0, star('#f5c542', '#b08a1a')) + sk(150, 304, 22, 0, star('#f5c542', '#b08a1a')) + sk(8, 128, 26, 0, star('#f5c542', '#b08a1a')) + sk(8, 594, 40, 0, wreath()) + sk(318, 596, 26, 0, star('#f5c542', '#b08a1a')) + sk(232, 330, 30, 0, flake('#fff'));
    }

    const PAGES = [["met", pgMet], ["date", pgDate], ["school", pgSchool], ["cats", pgCats], ["bye", pgBye]];

    // ====== gaya ======
    const css = document.createElement("style");
    css.textContent = `
#al-root { position: fixed; inset: 0; z-index: 200; display: none; opacity: 0; transition: opacity 0.4s ease; overflow: hidden; touch-action: none; user-select: none; -webkit-user-select: none;
  background: url("${ROOT_BG}") center / cover no-repeat, linear-gradient(180deg, #f78fb9, #fbb0d1); font-family: Caveat, cursive; }
#al-root.on { display: block; } #al-root.vis { opacity: 1; }
.al-top { position: absolute; left: 0; right: 0; top: 0; height: 50px; display: flex; align-items: center; justify-content: center; z-index: 5; }
.al-dots { display: flex; gap: 8px; } .al-dots i { width: 9px; height: 9px; border-radius: 50%; background: rgba(255, 255, 255, 0.55); transition: 0.3s; }
.al-dots i.on { background: #fff; transform: scale(1.4); box-shadow: 0 0 8px #fff; }
.al-x { position: absolute; right: 12px; top: 7px; width: 36px; height: 36px; border-radius: 50%; border: 0; background: rgba(255, 255, 255, 0.92); color: #c4568f; font: 700 22px/1 Quicksand, sans-serif; cursor: pointer; box-shadow: 0 3px 10px rgba(180, 60, 110, 0.3); }
.al-main { position: absolute; left: 0; right: 0; top: 50px; bottom: 70px; display: flex; align-items: center; justify-content: center; }
.al-stage { position: relative; width: calc(${W}px * var(--s, 1)); height: calc(${H}px * var(--s, 1)); }
.al-bk { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; transform: scale(var(--s, 1)); transform-origin: 0 0; perspective: 1800px; }
.al-bk.pre { opacity: 0; }
.al-bk.pop { animation: bkpop 0.95s cubic-bezier(0.2, 0.9, 0.3, 1.25) both; }
.al-bk.shrink { animation: bkshrink 0.5s ease-in forwards; }
@keyframes bkpop { from { transform: scale(calc(var(--s, 1) * 0.2)) rotate(-10deg); opacity: 0; } 60% { opacity: 1; } to { transform: scale(var(--s, 1)) rotate(0); opacity: 1; } }
@keyframes bkshrink { to { transform: scale(calc(var(--s, 1) * 0.3)) rotate(8deg); opacity: 0; } }
.leaf { position: absolute; inset: 0; transform-origin: left center; transform-style: preserve-3d; transition: transform 0.95s cubic-bezier(0.5, 0.05, 0.25, 1); will-change: transform; }
.leaf.flipped { transform: rotateY(-168deg); } .leaf.done { visibility: hidden; } .al-bk.notrans .leaf { transition: none !important; }
.leaf.wig { animation: wig 0.55s ease-in-out; } @keyframes wig { 0%,100% { transform: rotate(0); } 25% { transform: rotate(-3deg); } 75% { transform: rotate(3deg); } }
.front, .back { position: absolute; inset: 0; border-radius: 14px; overflow: hidden; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.front { box-shadow: 0 10px 30px rgba(120, 40, 80, 0.38); }
.back { transform: rotateY(180deg); background: linear-gradient(90deg, #e9d8bd, #f6ead3 30%); box-shadow: 0 10px 30px rgba(120, 40, 80, 0.3); }
.front::after { content: ""; position: absolute; inset: 0; pointer-events: none; mix-blend-mode: multiply; opacity: 0.35;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .55 0 0 0 0 .45 0 0 0 0 .4 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
.th-met { --paper: #fdeff1; --ink: #c2477a; --g: rgba(233, 120, 160, 0.45); --ph: #d9a9b9; background: #f6c9d6; }
.th-date { --paper: #f2e1c6; --ink: #6a4326; --g: rgba(110, 72, 36, 0.4); --ph: #a68b6a; background: #cba77d; }
.th-school { --paper: #f4edd6; --ink: #47633a; --g: rgba(96, 140, 70, 0.45); --ph: #9cb585; background: #b5cd97; }
.th-cats { --paper: #f7ecd6; --ink: #5b3c29; --g: rgba(120, 150, 95, 0.45); --ph: #b9ab90; background: #e4dcc2; }
.th-bye { --paper: #f6e7d0; --ink: #a0262c; --g: rgba(150, 28, 34, 0.5); --ph: #b99486; background: #b23b3b; }
.pa { position: absolute; }
.nw { position: absolute; filter: drop-shadow(0 2px 2px rgba(60, 30, 20, 0.28)); }
.nt { position: relative; width: 100%; height: 100%; box-sizing: border-box; padding: 6px 12px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;
  font-family: Caveat, cursive; font-weight: 700; color: var(--ink); line-height: 1.12; }
.nt .sc, .sc { display: block; font-family: Caveat, cursive; font-weight: 700; line-height: 1; color: var(--ink); }
.nt i { font-style: normal; font-family: Quicksand, sans-serif; } .ul { width: 84%; height: 8px; color: var(--ink); margin-top: 2px; }
.sk { position: absolute; filter: drop-shadow(0 0 1.4px #fff) drop-shadow(0 0 1.4px #fff) drop-shadow(0 2px 2px rgba(60, 30, 20, 0.28)); }
.sk svg { width: 100%; height: 100%; overflow: visible; display: block; }
.pol { position: absolute; box-sizing: border-box; padding: 8px 8px 0; background: #fbf4ea; box-shadow: 0 5px 12px rgba(60, 30, 20, 0.32), 0 0 0 1px rgba(120, 90, 70, 0.15); }
.ph { position: relative; overflow: hidden; background: var(--ph); } .ph img { width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; } .ph.has { cursor: zoom-in; }
.phd { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; color: rgba(255, 255, 255, 0.9); background: linear-gradient(135deg, rgba(255, 255, 255, 0.28), rgba(0, 0, 0, 0.14)); }
.phd svg { width: 26px; height: 26px; } .phd b { font: 700 17px Caveat, cursive; }
.pheart { position: absolute; right: 10px; bottom: 5px; color: var(--ink); font: 700 16px Quicksand, sans-serif; opacity: 0.8; }
.tp { position: absolute; width: 50px; height: 17px; opacity: 0.92; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2); }
.t-pk { background: #f4a3bc; } .t-pl { background: #d8bc8c; } .t-gr { background: #a8c58a; } .t-bl { background: #a9bdd6; }
.t-gi { background-color: var(--paper); background-image: linear-gradient(90deg, var(--g) 50%, transparent 50%), linear-gradient(var(--g) 50%, transparent 50%); background-size: 8px 8px; }
.t-dt { background: #f2b6c6 radial-gradient(#fff 1.8px, transparent 2.2px) 0 0 / 9px 9px; } .t-rd { background: #d9534f radial-gradient(#fff 1.8px, transparent 2.2px) 0 0 / 9px 9px; }
.t-ye { background: repeating-linear-gradient(45deg, #f1d27a 0 5px, #e6b94a 5px 10px); }
.hole { position: absolute; left: 9px; width: 10px; height: 10px; border-radius: 50%; background: #c9a87a; box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.4); }
.oval { position: absolute; inset: -2px -4px; border: 2.4px solid var(--ink); border-radius: 50%; transform: rotate(-1deg); }
.oval::after { content: ""; position: absolute; inset: 3px -4px -3px 4px; border: 1.8px solid var(--ink); border-radius: 50%; opacity: 0.7; }
.wood { position: absolute; inset: 0; background: repeating-linear-gradient(0deg, rgba(120, 80, 40, 0.13) 0 2px, transparent 2px 9px); }
.ck p { margin: 2px 0; display: flex; align-items: center; gap: 7px; text-align: left; line-height: 1.1; }
.ck i { flex: none; position: relative; width: 14px; height: 14px; border: 2px solid var(--ink); border-radius: 3px; font-size: 0; }
.ck i::after { content: ""; position: absolute; left: 2px; top: -3px; width: 5px; height: 10px; border: solid var(--ink); border-width: 0 2.6px 2.6px 0; transform: rotate(40deg); }
.cv-f { --paper: #fff9ec; --ink: #c23b57; background: linear-gradient(135deg, #dba35c, #b8782f 55%, #8d5424); }
.cv-spine { position: absolute; left: 0; top: 0; bottom: 0; width: 48px; background: linear-gradient(90deg, #6f4117, #a5642a); border-right: 3px solid #5e3517; }
.cv-spine i { position: absolute; left: 17px; width: 14px; height: 14px; border-radius: 50%; background: #f3d37e; border: 2px solid #8a6420; }
.cv-stitch { position: absolute; left: 64px; right: 18px; top: 18px; bottom: 18px; border: 2.4px dashed #f3d7a8; border-radius: 12px; }
.cv-rib { position: absolute; right: 70px; bottom: -4px; width: 34px; height: 92px; background: #f0678c; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%); filter: drop-shadow(0 2px 2px rgba(0,0,0,.3)); }
.al-arrow { position: absolute; top: 50%; margin-top: -24px; z-index: 6; height: 48px; min-width: 40px; border: 0; background: rgba(255, 255, 255, 0.9); color: #c4568f; font: 700 28px/1 Quicksand, sans-serif; cursor: pointer; box-shadow: 0 4px 12px rgba(180, 60, 110, 0.3); transition: opacity 0.3s; -webkit-tap-highlight-color: transparent; }
.al-arrow.l { left: 0; border-radius: 0 24px 24px 0; padding: 0 6px 0 4px; } .al-arrow.r { right: 0; border-radius: 24px 0 0 24px; padding: 0 4px 0 6px; }
.al-arrow.fin { padding: 0 14px 0 16px; font-size: 17px; } .al-arrow[disabled] { opacity: 0.25; pointer-events: none; }
.bt { position: absolute; left: 50%; top: 50%; font-style: normal; font-size: 26px; pointer-events: none; animation: bt 1.1s ease-out forwards; z-index: 300; }
@keyframes bt { 0% { transform: translate(-50%, -50%) scale(0); opacity: 1; } 25% { opacity: 1; } 100% { transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1.2) rotate(var(--r)); opacity: 0; } }
.al-lb { position: absolute; inset: 0; z-index: 20; background: rgba(60, 20, 40, 0.82); display: none; align-items: center; justify-content: center; padding: 18px; } .al-lb.on { display: flex; }
.al-lb img { max-width: 100%; max-height: 100%; border: 8px solid #fbf4ea; border-radius: 4px; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5); }
@media (prefers-reduced-motion: reduce) { .leaf { transition-duration: 0.01s; } .al-bk.pop { animation: none; } }`;
    document.head.appendChild(css);

    // ====== bangun tampilan ======
    let root, bk, stage, leaves = [], cover, dotsEl, prevB, nextB, lb, cur = 0, busy = false, built = false;
    const N = PAGES.length, sfx = () => { if (window.SFX && SFX.cardFlip) SFX.cardFlip(); };

    function coverHtml() {
        return '<div class="cv-spine"><i style="top:90px"></i><i style="top:312px"></i><i style="top:534px"></i></div><div class="cv-stitch"></div><div class="cv-rib"></div>' +
            note(92, 238, 236, 132, -3, sc('i love you', 52) + '<span class="sc" style="font-size:20px;margin-top:6px">our little scrapbook <i>♡</i></span>', { bg: '#fff9ec', fs: 20, tape: 'pk', tl: 30 }) +
            '<span class="tp t-gr" style="left:262px;top:352px;width:70px;transform:rotate(24deg)"></span>' +
            sk(80, 92, 70, -8, bow('#f5a9c0', '#e0759b', '#c25d82')) + sk(250, 110, 52, 10, star('#fff3c4', '#c9a43a')) + sk(100, 430, 46, -6, heart('#e9506f', '#a82a47')) + sk(212, 470, 64, 8, heart('#ff8fb0', '#d44a74')) + sk(300, 64, 40, 0, spark('#fff3c4')) + sk(76, 520, 36, 0, spark('#fff3c4'));
    }

    function build() {
        root = document.createElement("div"); root.id = "al-root";
        root.innerHTML = '<div class="al-top"><div class="al-dots"></div><button class="al-x" type="button" aria-label="tutup album">✕</button></div><div class="al-main"><div class="al-stage"><div class="al-bk pre"></div></div></div>' +
            '<button class="al-arrow l" type="button" aria-label="halaman sebelumnya">‹</button><button class="al-arrow r" type="button" aria-label="halaman berikutnya">›</button><div class="al-lb"><img alt=""></div>';
        document.body.appendChild(root);
        bk = root.querySelector(".al-bk"); stage = root.querySelector(".al-stage"); dotsEl = root.querySelector(".al-dots"); prevB = root.querySelector(".al-arrow.l"); nextB = root.querySelector(".al-arrow.r"); lb = root.querySelector(".al-lb");
        PAGES.forEach((p, i) => {
            const lf = document.createElement("div"); lf.className = "leaf";
            lf.innerHTML = '<div class="front th-' + p[0] + '">' + p[1]() + '</div><div class="back"></div>';
            bk.appendChild(lf); leaves.push(lf);
            dotsEl.appendChild(document.createElement("i"));
        });
        cover = document.createElement("div"); cover.className = "leaf flipped done";
        cover.innerHTML = '<div class="front cv-f">' + coverHtml() + '</div><div class="back"></div>';
        bk.appendChild(cover); cover.style.zIndex = 200;

        prevB.onclick = () => go(-1); nextB.onclick = () => go(1); root.querySelector(".al-x").onclick = finish;
        let sx = 0, sy = 0, moved = false;
        root.querySelector(".al-main").addEventListener("pointerdown", e => { sx = e.clientX; sy = e.clientY; moved = false; });
        root.querySelector(".al-main").addEventListener("pointerup", e => { const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) { moved = true; go(dx < 0 ? 1 : -1); } });
        bk.addEventListener("click", e => { const ph = e.target.closest(".ph.has"); if (ph && !moved && !busy) { lb.querySelector("img").src = ph.dataset.src; lb.classList.add("on"); } });
        lb.onclick = () => lb.classList.remove("on");
        document.addEventListener("keydown", e => { if (!root.classList.contains("vis")) return; if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); else if (e.key === "Escape") finish(); });
        window.addEventListener("resize", fit);
        built = true;
    }

    function fit() { if (!root) return; const s = Math.min((innerWidth - 16) / W, (innerHeight - 120) / H, 1.3); root.style.setProperty("--s", s.toFixed(3)); }
    function setZ() { leaves.forEach((lf, i) => { lf.style.zIndex = i < cur ? i + 1 : N - i; }); }
    function ui() {
        [...dotsEl.children].forEach((d, i) => d.classList.toggle("on", i === cur));
        prevB.disabled = cur === 0;
        const last = cur === N - 1; nextB.classList.toggle("fin", last); nextB.textContent = last ? "selesai ♡" : "›"; nextB.setAttribute("aria-label", last ? "selesai, kembali ke menu" : "halaman berikutnya");
    }

    // ====== balik halaman seperti buku ======
    function go(dir) {
        if (busy) return;
        if (dir > 0) {
            if (cur === N - 1) return finish();
            busy = true; const lf = leaves[cur]; lf.style.zIndex = 100; lf.classList.add("flipped"); cur++; sfx();
            setTimeout(() => { lf.classList.add("done"); setZ(); busy = false; }, 980);
        } else {
            if (cur === 0) return;
            busy = true; cur--; const lf = leaves[cur]; lf.classList.remove("done"); lf.style.zIndex = 100; void lf.offsetWidth; lf.classList.remove("flipped"); sfx();
            setTimeout(() => { setZ(); busy = false; }, 980);
        }
        ui();
    }

    // ====== buka album: buku scrapbook muncul membal, hati beterbangan, sampul terbuka ======
    function burst() {
        const colors = ["#ff7fae", "#ff4f86", "#fff", "#ffd35a", "#ff9ec7"];
        for (let i = 0; i < 18; i++) {
            const b = document.createElement("i"); b.className = "bt"; b.textContent = i % 4 === 3 ? "✦" : "♥";
            const a = (i / 18) * 6.283 + Math.random() * 0.3, d = 130 + Math.random() * 120;
            b.style.cssText = "--dx:" + Math.cos(a) * d + "px;--dy:" + Math.sin(a) * d + "px;--r:" + (Math.random() * 60 - 30) + "deg;color:" + colors[i % colors.length] + ";font-size:" + (18 + Math.random() * 16) + "px;animation-delay:" + Math.random() * 0.12 + "s";
            stage.appendChild(b); setTimeout(() => b.remove(), 1400);
        }
    }
    function reset() {
        bk.classList.add("notrans"); cur = 0; leaves.forEach(lf => { lf.classList.remove("flipped", "done"); }); cover.classList.add("flipped", "done"); setZ(); void bk.offsetWidth; bk.classList.remove("notrans", "shrink", "pop"); bk.classList.add("pre"); ui();
    }
    function open() {
        if (!built) build();
        reset(); fit(); busy = true;
        document.documentElement.style.overflow = "hidden";
        root.classList.add("on"); void root.offsetWidth; root.classList.add("vis");
        cover.classList.remove("done", "flipped"); void cover.offsetWidth;          // sampul tertutup di atas halaman
        setTimeout(() => { bk.classList.remove("pre"); bk.classList.add("pop"); if (window.SFX && SFX.key) SFX.key(9); }, 380);
        setTimeout(burst, 1050);
        setTimeout(() => { cover.classList.add("wig"); }, 1150);
        setTimeout(() => { cover.classList.remove("wig"); cover.classList.add("flipped"); sfx(); }, 1750);
        setTimeout(() => { cover.classList.add("done"); busy = false; }, 2750);
    }

    // ====== selesai: sampul menutup, buku mengecil, kembali ke menu ======
    function finish() {
        if (busy) return;
        busy = true; lb.classList.remove("on");
        cover.classList.remove("done"); void cover.offsetWidth; cover.classList.remove("flipped"); sfx();
        setTimeout(() => { bk.classList.remove("pop"); bk.classList.add("shrink"); }, 1050);
        setTimeout(() => { root.classList.remove("vis"); }, 1450);
        setTimeout(() => {
            root.classList.remove("on"); document.documentElement.style.overflow = ""; busy = false;
            document.dispatchEvent(new CustomEvent("album:closed"));
        }, 1900);
    }

    document.addEventListener("menu:select", e => { if (e.detail && e.detail.id === "album") open(); });
})();