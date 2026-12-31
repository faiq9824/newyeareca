// ===== BUNGA MENUTUPI LAYAR (versi ringan) =====
// Setelah tombol "lanjut" di halaman lagu dipencet:
// jeda WAIT -> selembar "tirai" bunga pink meluncur dari kanan ke kiri sampai menutupi layar (ARRIVE)
// -> diam (HOLD) -> tirai meluncur keluar ke kiri (LEAVE) -> event "flowers:done" dikirim untuk halaman berikutnya.
//
// Kenapa ringan: semua bunga digambar SEKALI ke satu gambar (canvas) di belakang layar, jadi saat transisi
// HP hanya menggeser satu gambar itu (tidak ada ratusan bunga yang dianimasikan satu per satu).
(function () {
    const WAIT = 700;      // jeda setelah tombol dipencet (ms)
    const ARRIVE = 700;    // animasi tirai bunga datang (ms)
    const HOLD = 900;      // tirai diam menutupi layar (ms)
    const LEAVE = 700;     // animasi tirai menghilang (ms)

    // pilihan: ganti background jadi gambar langit saat tirai menutupi layar (false = tetap pink)
    const USE_SKY = false;
    const SKY_IMG = "images/skybg.jpg";

    const CELL = 72;       // jarak antar bunga lapisan atas (px)
    const CELL_U = 54;     // jarak antar bunga lapisan bawah, penambal celah (px)
    const BASE = "238,122,160"; // warna dasar pink tua (RGB) di bawah semua bunga
    const PEARLS = 26;     // jumlah mutiara kecil di atas bunga
    const DPR_CAP = 2;     // ketajaman gambar; kalau HP masih berat turunkan jadi 1
    const M = 220;         // lebar ekstra tirai di kiri & kanan layar (px)
    const F = 180;         // lebar "tepi acak" tirai: di sini bunga makin jarang & kecil ke arah pinggir, jadi tepinya berbunga (bukan garis lurus)

    // ---- gaya (disisipkan otomatis, tidak perlu edit CSS) ----
    const css = document.createElement("style");
    css.textContent = `
#fl-sheet { position: fixed; top: 0; left: ${-M}px; z-index: 300; pointer-events: none; will-change: transform; transform: translate3d(var(--x0), 0, 0); }
#fl-sheet.in  { transform: translate3d(0, 0, 0); transition: transform ${ARRIVE}ms cubic-bezier(0.2, 0.75, 0.25, 1); }
#fl-sheet.out { transform: translate3d(var(--x1), 0, 0); transition: transform ${LEAVE}ms cubic-bezier(0.7, 0, 0.9, 0.3); }
#sky-page { position: relative; z-index: 2; width: 100%; opacity: 0; transition: opacity 0.3s ease; background: linear-gradient(#1c6fe3, #53b7ff); }
#sky-page[hidden] { display: none; }
#sky-page.show { opacity: 1; }
#sky-page img { display: block; width: 100%; height: auto; }`;
    document.head.appendChild(css);

    let sky = null;
    if (USE_SKY) {
        sky = document.createElement("div");
        sky.id = "sky-page"; sky.hidden = true;
        sky.innerHTML = '<img src="' + SKY_IMG + '" alt="">';
        document.body.appendChild(sky);
    }

    // ---- bentuk bunga: sakura, lily, anggrek kecil, cosmos, dan mutiara (digambar sebagai SVG lalu diubah jadi gambar) ----
    const rot = (a, s) => '<g transform="rotate(' + a + ' 50 50)">' + s + '</g>';
    const pt = (a, r) => [(50 + r * Math.cos(a * Math.PI / 180)).toFixed(1), (50 + r * Math.sin(a * Math.PI / 180)).toFixed(1)];
    const grad = (id, c0, c1, c2) => '<radialGradient id="' + id + '" gradientUnits="userSpaceOnUse" cx="50" cy="50" r="46"><stop offset="0" stop-color="' + c0 + '"/><stop offset=".4" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient>';

    function blossom(g) {
        const PET = "M50 50 C31 41 24 15 38 6 C44 2 48 8 50 11 C52 8 56 2 62 6 C76 15 69 41 50 50Z";
        let s = [0, 72, 144, 216, 288].map(a => rot(a, '<path d="' + PET + '" fill="url(#' + g + ')" stroke="rgba(185,60,105,.3)" stroke-width=".9"/><path d="M50 47 L50 20" stroke="rgba(190,50,100,.22)" stroke-width="1.3"/>')).join("");
        s += '<circle cx="50" cy="50" r="9" fill="#c93c6d" opacity=".5"/>';
        for (let k = 0; k < 18; k++) {
            const a = k * 20 + (k % 3) * 4, r = 15 + (k % 4) * 3, p = pt(a, r);
            s += '<line x1="50" y1="50" x2="' + p[0] + '" y2="' + p[1] + '" stroke="#d98a78" stroke-width=".8"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.4" fill="#b9791f"/>';
        }
        return s + '<circle cx="50" cy="50" r="3.4" fill="#f7d36a"/>';
    }
    function lily() {
        const PET = "M50 50 C37 37 35 15 50 2 C65 15 63 37 50 50Z";
        let s = [36, 156, 276].map(a => rot(a, '<path d="' + PET + '" fill="url(#fl-gl)" opacity=".85" stroke="rgba(170,40,90,.3)" stroke-width=".8"/>')).join("");
        s += [96, 216, 336].map(a => rot(a, '<path d="' + PET + '" fill="url(#fl-gl)" stroke="rgba(170,40,90,.35)" stroke-width=".8"/>' +
            '<path d="M50 46 L50 12" stroke="#b01257" stroke-opacity=".4" stroke-width="2.6" stroke-linecap="round"/><circle cx="46" cy="30" r="1.1" fill="#a5204f" opacity=".5"/><circle cx="54" cy="24" r="1.1" fill="#a5204f" opacity=".5"/>')).join("");
        for (let k = 0; k < 6; k++) {
            const a = 20 + k * 60, p = pt(a, 24), c = pt(a + 25, 12);
            s += '<path d="M50 50 Q' + c[0] + ' ' + c[1] + ' ' + p[0] + ' ' + p[1] + '" stroke="#e7b9a6" stroke-width="1.1" fill="none"/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="3.4" ry="1.7" fill="#9c2b2b" transform="rotate(' + (a + 90) + ' ' + p[0] + ' ' + p[1] + ')"/>';
        }
        return s + '<circle cx="50" cy="50" r="4" fill="#f6e08a"/>';
    }
    function orchid() {
        const E = (x, y, rx, ry, r) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" transform="rotate(' + r + ' ' + x + ' ' + y + ')" fill="url(#fl-go)" stroke="rgba(130,80,160,.3)" stroke-width=".8"/>';
        return E(30, 32, 22, 17, -25) + E(70, 32, 22, 17, 25) + E(27, 66, 14, 12, 20) + E(73, 66, 14, 12, -20) + E(50, 80, 12, 15, 0) +
            '<circle cx="50" cy="52" r="8" fill="#fbe3d0" stroke="#e7a98a" stroke-width="1.2"/><circle cx="50" cy="52" r="3.4" fill="#e9a14a"/>';
    }
    function cosmos() {
        let s = "";
        for (let k = 0; k < 8; k++) s += rot(k * 45, '<ellipse cx="50" cy="26" rx="8" ry="20" fill="#d6aee8" stroke="rgba(130,70,160,.3)" stroke-width=".8"/>');
        return s + '<circle cx="50" cy="50" r="8" fill="#f1d05b" stroke="#d9a62a" stroke-width="1.2"/>';
    }
    const PEARL = '<circle cx="50" cy="50" r="46" fill="url(#fl-gp)"/><ellipse cx="37" cy="33" rx="13" ry="8" fill="#fff" opacity=".85" transform="rotate(-30 37 33)"/>';
    const DEFS = '<defs>' + grad("fl-g1", "#e8628f", "#f5a3bf", "#fdeaf0") + grad("fl-g2", "#d94a7c", "#f48fb0", "#fbd5e2") +
        grad("fl-gl", "#e0457f", "#f27ea8", "#fbc3d6") + grad("fl-go", "#b98bd1", "#e3caf0", "#fbf3ff") +
        '<radialGradient id="fl-gp" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#eeebf3"/><stop offset="1" stop-color="#b3aebd"/></radialGradient></defs>';
    const SHAPES = { "fl-b1": blossom("fl-g1"), "fl-b2": blossom("fl-g2"), "fl-li": lily(), "fl-or": orchid(), "fl-co": cosmos(), "fl-pe": PEARL };

    // jenis bunga: [id, peluang, skala ukuran min, max]
    const TYPES = [["fl-b1", 32, 1.9, 2.3], ["fl-b2", 28, 1.9, 2.3], ["fl-li", 28, 1.9, 2.3], ["fl-or", 6, 1.5, 1.8], ["fl-co", 6, 1.3, 1.6]];
    const rand = (a, b) => a + Math.random() * (b - a);
    function pick() { let r = Math.random() * 100; for (const t of TYPES) { if ((r -= t[1]) < 0) return t; } return TYPES[0]; }

    // ---- 1. siapkan gambar tiap jenis bunga (sekali saja, sebelum dibutuhkan) ----
    let sprites = null, preparing = null;
    function prepare() {
        if (sprites) return Promise.resolve(sprites);
        if (preparing) return preparing;
        preparing = Promise.all(Object.keys(SHAPES).map(k => new Promise(res => {
            const img = new Image();
            img.onload = () => res([k, img]);
            img.onerror = () => res([k, null]);
            img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="256" height="256">' + DEFS + SHAPES[k] + "</svg>");
        }))).then(list => { sprites = {}; list.forEach(([k, i]) => { sprites[k] = i; }); return sprites; });
        return preparing;
    }

    // ---- 2. gambar semua bunga ke satu canvas (tirai) ----
    function buildSheet() {
        const W = window.innerWidth, H = window.innerHeight, Ws = W + 2 * M;
        const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
        const cv = document.createElement("canvas");
        cv.id = "fl-sheet";
        cv.width = Math.round(Ws * dpr); cv.height = Math.round(H * dpr);
        cv.style.width = Ws + "px"; cv.style.height = H + "px";
        cv.style.setProperty("--x0", (W + M) + "px"); cv.style.setProperty("--x1", (-(W + M)) + "px");
        const ctx = cv.getContext("2d");
        ctx.scale(dpr, dpr);
        const put = (id, x, y, D) => {
            const im = sprites[id]; if (!im) return;
            ctx.save(); ctx.translate(x, y); ctx.rotate(rand(0, 6.283)); ctx.drawImage(im, -D / 2, -D / 2, D, D); ctx.restore();
        };
        // kerapatan 0 di pinggir tirai -> 1 setelah F px ke dalam (halus), supaya tidak ada tepi lurus / bunga terbelah
        const edge = x => { const e = Math.max(0, Math.min(1, Math.min(x, Ws - x) / F)); return e * e * (3 - 2 * e); };
        const scatter = (cell, add) => {
            const out = [];
            for (let r = -1; r <= Math.ceil(H / cell) + 1; r++) {
                for (let c = 0; c <= Math.ceil(Ws / cell); c++) {
                    let x = c * cell + rand(-cell * 0.2, cell * 0.2);
                    const y = r * cell + rand(-cell * 0.15, cell * 0.15), s = edge(x);
                    if (Math.random() > Math.pow(s, 0.7) + 0.02) continue;
                    const t = pick();
                    const D = cell * rand(t[2] + add[0], t[3] + add[1]) * (0.55 + 0.45 * s);   // makin kecil di pinggir
                    x = Math.max(D / 2 + 3, Math.min(Ws - D / 2 - 3, x));                       // bunga selalu utuh, tidak terpotong tepi gambar
                    out.push([t[0], x, y, D]);
                }
            }
            return out.sort(() => Math.random() - 0.5);
        };
        const band = (rgb, a) => {                                      // warna yang memudar halus ke arah tepi
            const g = ctx.createLinearGradient(0, 0, Ws, 0), p = v => Math.max(0, Math.min(1, v / Ws));
            g.addColorStop(0, "rgba(" + rgb + ",0)"); g.addColorStop(p(F - 20), "rgba(" + rgb + ",0)");
            g.addColorStop(p(F + 30), "rgba(" + rgb + "," + a + ")"); g.addColorStop(p(Ws - F - 30), "rgba(" + rgb + "," + a + ")");
            g.addColorStop(p(Ws - F + 20), "rgba(" + rgb + ",0)"); g.addColorStop(1, "rgba(" + rgb + ",0)");
            return g;
        };
        ctx.fillStyle = band(BASE, 1); ctx.fillRect(0, 0, Ws, H);                       // lapis 0: dasar pink tua (anti celah)
        scatter(CELL_U, [0.1, 0.2]).forEach(a => put(a[0], a[1], a[2], a[3]));          // lapis 1: bunga bawah yang rapat
        ctx.fillStyle = band("214,80,130", 0.16); ctx.fillRect(0, 0, Ws, H);            //          sedikit digelapkan
        scatter(CELL, [0, 0]).forEach(a => put(a[0], a[1], a[2], a[3]));                // lapis 2: bunga atas
        for (let i = 0; i < PEARLS; i++) put("fl-pe", rand(F * 0.5, Ws - F * 0.5), rand(0, H), rand(18, 34));   // mutiara di paling atas
        return cv;
    }

    function showSky() {
        if (!sky) return;
        window.scrollTo(0, 0);
        sky.hidden = false;
        void sky.offsetWidth;
        sky.classList.add("show");
    }

    // ---- 3. jalankan transisi ----
    function run(sheet) {
        document.body.appendChild(sheet);
        void sheet.offsetWidth;
        sheet.classList.add("in");                                         // datang
        setTimeout(() => {                                                 // tirai tepat menutupi layar -> LANGSUNG pindah halaman (tertutup bunga)
            showSky();                                                     //    (opsional) background langit
            document.dispatchEvent(new CustomEvent("flowers:covered"));    //    halaman berikutnya cukup dengarkan event ini lalu tampilkan dirinya
        }, ARRIVE);
        setTimeout(() => { sheet.classList.remove("in"); sheet.classList.add("out"); }, ARRIVE + HOLD);   // diam -> menghilang
        setTimeout(() => { sheet.remove(); document.dispatchEvent(new CustomEvent("flowers:done")); }, ARRIVE + HOLD + LEAVE + 50);
    }

    function start() {
        const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce) { setTimeout(() => { if (USE_SKY) showSky(); document.dispatchEvent(new CustomEvent("flowers:done")); }, WAIT); return; }
        // gambar tirai selama masa jeda, jadi tidak ada hentakan saat transisi mulai
        const ready = prepare().then(getSheet);
        const wait = new Promise(r => setTimeout(r, WAIT));
        Promise.all([ready, wait]).then(v => run(v[0]));
    }

    // tirai digambar lebih awal (saat HP sedang santai) lalu disimpan, dipakai sekali
    let cache = null;
    function getSheet() {
        const W = window.innerWidth, H = window.innerHeight;
        if (cache && cache.W === W && cache.H === H) { const cv = cache.cv; cache = null; return cv; }
        return buildSheet();
    }
    function warm() { prepare().then(() => { if (!cache) cache = { W: window.innerWidth, H: window.innerHeight, cv: buildSheet() }; }); }
    document.addEventListener("quiz:passed", () => setTimeout(() => {
        window.requestIdleCallback ? requestIdleCallback(warm, { timeout: 3000 }) : setTimeout(warm, 0);
    }, 400));

    // tombol "lanjut" di halaman lagu (hanya bisa dipencet setelah memilih lagu)
    const btn = document.getElementById("mp-continue");
    if (btn) btn.addEventListener("click", start);
})();
