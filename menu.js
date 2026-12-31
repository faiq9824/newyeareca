// ===== HALAMAN MENU (setelah transisi bunga) =====
// Muncul tepat saat bunga menutupi layar (event "flowers:covered").
// Urutan kartu: Album, Puisi, Surat, Hal yang Kusuka dari Eca, Kembang Api.
// Kalau salah satu dipencet, event "menu:select" dikirim dengan detail { id }.
(function () {
    const BG = "pink";
    const SKY_IMG = "images/skybg.jpg";
    const SKY_BOTTOM = "#248799";
    const HEADING = "mau lihat yang mana dulu? ♡";

    const ITEMS = [
        { id: "album", title: "Album", art: "scrapbook" },
        { id: "puisi", title: "Puisi", art: "mic" },
        { id: "surat", title: "Surat", art: "envelope" },
        { id: "hal", title: "Hal yang Kusuka dari Eca", art: "kucing" },
        { id: "kembangapi", title: "Kembang Api", art: "petasan" }
    ];

    const font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap";
    document.head.appendChild(font);

    // ================= GAMBAR MENU (SVG) =================
    const SH = id => '<filter id="' + id + '" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="3.4"/></filter>';
    const star = (x, y, s, c) => '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4Z" fill="' + c + '"/>';
    const heart = (x, y, s, f, st) => '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 9 C-14 -1 -7 -11 0 -4 C7 -11 14 -1 0 9Z" fill="' + f + '" stroke="' + st + '" stroke-width="1.6" stroke-linejoin="round"/>';

    // ---- Album: scrapbook coklat bertuliskan "i love you" ----
    const scrapbook = '<svg viewBox="0 0 200 200"><defs>' +
        '<linearGradient id="sb-c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dba35c"/><stop offset=".55" stop-color="#b8782f"/><stop offset="1" stop-color="#8d5424"/></linearGradient>' +
        '<linearGradient id="sb-s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6f4117"/><stop offset="1" stop-color="#a5642a"/></linearGradient>' +
        '<linearGradient id="sb-p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe3ff"/><stop offset="1" stop-color="#ffd3e4"/></linearGradient>' + SH("sb-b") + '</defs>' +
        '<ellipse cx="100" cy="189" rx="64" ry="7" fill="rgba(80,40,20,.3)" filter="url(#sb-b)"/>' +
        '<g transform="rotate(-5 100 100)" stroke-linecap="round" stroke-linejoin="round">' +
        '<rect x="48" y="30" width="118" height="146" rx="8" fill="#fff6e4" stroke="#7a4b25" stroke-width="3"/>' +
        '<path d="M161 42 V170 M157 44 V172" stroke="#e6cfa6" stroke-width="1.4" fill="none"/>' +
        '<rect x="36" y="22" width="122" height="150" rx="10" fill="url(#sb-c)" stroke="#5e3517" stroke-width="3.6"/>' +
        '<path d="M46 22 h12 v150 h-12 a10 10 0 0 1 -10 -10 v-130 a10 10 0 0 1 10 -10z" fill="url(#sb-s)" stroke="#5e3517" stroke-width="3.6"/>' +
        '<path d="M64 24 V170" stroke="#5e3517" stroke-width="2.4" opacity=".55"/>' +
        '<g fill="#f3d37e" stroke="#8a6420" stroke-width="1.6"><circle cx="47" cy="50" r="4.2"/><circle cx="47" cy="97" r="4.2"/><circle cx="47" cy="144" r="4.2"/></g>' +
        '<rect x="70" y="32" width="82" height="130" rx="7" fill="none" stroke="#f3d7a8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
        '<path d="M42 26 L150 26 L62 118Z" fill="#fff" opacity=".09" stroke="none"/>' +
        '<g transform="rotate(-3 108 84)"><rect x="72" y="60" width="72" height="48" rx="6" fill="#fff9ec" stroke="#d9b98a" stroke-width="2"/>' +
        '<rect x="77" y="65" width="62" height="38" rx="4" fill="none" stroke="#efc3c8" stroke-width="1.3" stroke-dasharray="3 2"/>' +
        '<text x="108" y="90" text-anchor="middle" font-size="19" font-weight="700" fill="#c23b57" font-family="\'Dancing Script\', Sniglet, cursive">i love you</text></g>' +
        '<g transform="rotate(-35 78 58)"><rect x="60" y="51" width="38" height="13" fill="#ffb7cd" stroke="none" opacity=".95"/><g fill="#fff" opacity=".85"><circle cx="68" cy="57" r="1.7"/><circle cx="78" cy="57" r="1.7"/><circle cx="88" cy="57" r="1.7"/></g></g>' +
        '<g transform="rotate(26 134 112)"><rect x="116" y="106" width="36" height="13" fill="#b9e8d6" stroke="none" opacity=".95"/><path d="M124 106 v13 M134 106 v13 M144 106 v13" stroke="#fff" stroke-width="2" opacity=".75"/></g>' +
        heart(92, 138, 1, "#e9506f", "#a82a47") + star(60, 150, .7, "#fff3c4") +
        '<path d="M126 168 v21 l7 -7 l7 7 v-21z" fill="#f0678c" stroke="#b03860" stroke-width="2.4"/>' +
        '<g transform="rotate(9 138 146)"><rect x="117" y="122" width="40" height="48" rx="2.5" fill="#fff" stroke="#cbbfae" stroke-width="1.6"/><rect x="122" y="127" width="30" height="31" fill="url(#sb-p)"/>' + heart(137, 143, .9, "#fff", "#f08cac") + '</g>' +
        '</g></svg>';

    // ---- Puisi: mic ----
    let mesh = "";
    for (let k = -100; k <= 120; k += 9) mesh += '<path d="M' + (70 + k) + ' 26 l100 100 M' + (170 + k) + ' 26 l-100 100"/>';
    const mic = '<svg viewBox="0 0 200 200"><defs>' +
        '<linearGradient id="mc-b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#666e84"/><stop offset=".33" stop-color="#f4f6fb"/><stop offset=".66" stop-color="#cdd2df"/><stop offset="1" stop-color="#586079"/></linearGradient>' +
        '<linearGradient id="mc-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffeaa6"/><stop offset=".5" stop-color="#f2b73c"/><stop offset="1" stop-color="#c58718"/></linearGradient>' +
        '<linearGradient id="mc-s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a9afc0"/><stop offset=".5" stop-color="#f0f2f7"/><stop offset="1" stop-color="#868da2"/></linearGradient>' +
        '<clipPath id="mc-c"><rect x="70" y="24" width="60" height="102" rx="30"/></clipPath>' + SH("mc-sh") + '</defs>' +
        '<ellipse cx="100" cy="189" rx="52" ry="7" fill="rgba(70,40,80,.28)" filter="url(#mc-sh)"/>' +
        '<g stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M58 172 v6 a42 10 0 0 0 84 0 v-6z" fill="#7d849a" stroke="#454b61" stroke-width="3"/><ellipse cx="100" cy="172" rx="42" ry="10" fill="url(#mc-s)" stroke="#454b61" stroke-width="3"/>' +
        '<rect x="92" y="134" width="16" height="40" rx="3" fill="url(#mc-s)" stroke="#454b61" stroke-width="3"/>' +
        '<path d="M60 80 Q60 136 100 136 Q140 136 140 80" fill="none" stroke="#454b61" stroke-width="10"/><path d="M60 80 Q60 136 100 136 Q140 136 140 80" fill="none" stroke="#c4c9d8" stroke-width="5"/>' +
        '<rect x="70" y="24" width="60" height="102" rx="30" fill="url(#mc-b)" stroke="#3d4358" stroke-width="3.6"/>' +
        '<g clip-path="url(#mc-c)" stroke="rgba(52,58,82,.38)" stroke-width="1.1" fill="none">' + mesh + '</g>' +
        '<rect x="70" y="68" width="60" height="9" fill="url(#mc-g)" stroke="#8a5b0f" stroke-width="1.6"/><rect x="70" y="86" width="60" height="4" fill="url(#mc-g)" stroke="#8a5b0f" stroke-width="1.2"/>' +
        '<ellipse cx="88" cy="46" rx="6" ry="13" fill="#fff" opacity=".55" transform="rotate(-8 88 46)"/>' +
        '<rect x="70" y="24" width="60" height="102" rx="30" fill="none" stroke="#3d4358" stroke-width="3.6"/>' +
        heart(100, 158, .7, "#ff7fae", "#b43a74") + '</g>' +
        '<text x="30" y="76" font-size="30" fill="#ff7fae" transform="rotate(-14 30 76)">♪</text><text x="150" y="62" font-size="34" fill="#ff9ec7" transform="rotate(10 150 62)">♫</text>' +
        star(160, 112, 1, "#ffd35a") + star(34, 118, .8, "#ffd35a") + star(148, 22, .7, "#fff1b0") + '</svg>';

    // ---- Surat: amplop ----
    const envelope = '<svg viewBox="0 0 200 200"><defs>' +
        '<linearGradient id="ev-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4ee"/><stop offset="1" stop-color="#ffd5d4"/></linearGradient>' +
        '<linearGradient id="ev-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd0da"/><stop offset="1" stop-color="#ff9db5"/></linearGradient>' +
        '<radialGradient id="ev-w" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ff7a96"/><stop offset=".6" stop-color="#d62c4f"/><stop offset="1" stop-color="#a81734"/></radialGradient>' + SH("ev-sh") + '</defs>' +
        '<ellipse cx="100" cy="188" rx="70" ry="7" fill="rgba(120,40,70,.26)" filter="url(#ev-sh)"/>' +
        '<g stroke-linecap="round" stroke-linejoin="round">' +
        '<rect x="48" y="20" width="104" height="100" rx="6" fill="#fffdf8" stroke="#e0cbb2" stroke-width="2.4"/>' +
        '<path d="M60 40 Q70 35 80 40 T100 40 T120 40 M60 54 Q72 49 84 54 T108 54 T132 54 M60 68 Q70 63 80 68 T100 68" stroke="#e8a1b3" stroke-width="2.2" fill="none"/>' +
        heart(132, 36, .8, "#ff8aa8", "#c43a5c") +
        '<rect x="26" y="62" width="148" height="104" rx="11" fill="url(#ev-b)" stroke="#b4566a" stroke-width="3.6"/>' +
        '<path d="M28 163 L100 108 L172 163" fill="#ffe2df" stroke="#d98a98" stroke-width="2.4"/>' +
        '<path d="M28 68 L100 120 L28 163Z" fill="#ffeae7" stroke="#d98a98" stroke-width="2.4"/><path d="M172 68 L100 120 L172 163Z" fill="#ffe6e3" stroke="#d98a98" stroke-width="2.4"/>' +
        '<g transform="rotate(7 150 84)"><rect x="136" y="72" width="28" height="32" fill="#d7ecff" stroke="#6f9ac2" stroke-width="2" stroke-dasharray="2.4 2"/><path d="M150 100 C139 92 144 84 150 90 C156 84 161 92 150 100Z" fill="#ff7fa0"/></g>' +
        '<path d="M26 70 Q100 56 174 70 L100 132Z" fill="url(#ev-f)" stroke="#b4566a" stroke-width="3.6"/>' +
        '<circle cx="100" cy="124" r="17" fill="url(#ev-w)" stroke="#8e1530" stroke-width="2.4"/><circle cx="100" cy="124" r="11.5" fill="none" stroke="#ff9db1" stroke-width="1.3" opacity=".8"/>' +
        heart(100, 124, .85, "#ff9db1", "#a31a38") + '</g>' +
        heart(30, 44, .9, "#ff8fb0", "#d44a74") + heart(176, 52, .7, "#ffb3c8", "#d44a74") + heart(168, 20, .55, "#ff8fb0", "#d44a74") + star(22, 100, .7, "#fff1b0") + '</svg>';

    // ---- Hal: kepala kucing ----
    const kucing = '<svg viewBox="0 0 200 200"><g stroke="#5c5c6e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">' +
        '<path d="M28 96 L36 18 L92 62 Z" fill="#a9aabb"/><path d="M172 96 L164 18 L108 62 Z" fill="#a9aabb"/>' +
        '<ellipse cx="100" cy="116" rx="80" ry="68" fill="#b9bac8"/></g>' +
        '<path d="M42 58 L46 34 L72 52 Z M158 58 L154 34 L128 52 Z" fill="#f7c4d2"/>' +
        '<path d="M100 60 V78 M86 64 L90 78 M114 64 L110 78" stroke="#5c5c6e" stroke-width="5" stroke-linecap="round"/>' +
        '<ellipse cx="100" cy="148" rx="46" ry="30" fill="#f4f1f6"/>' +
        '<path d="M58 112 Q70 124 82 112 M118 112 Q130 124 142 112" fill="none" stroke="#3e3e4e" stroke-width="5" stroke-linecap="round"/>' +
        '<ellipse cx="50" cy="130" rx="11" ry="7" fill="#f7a8bd" opacity=".7"/><ellipse cx="150" cy="130" rx="11" ry="7" fill="#f7a8bd" opacity=".7"/>' +
        '<path d="M94 128 L106 128 L100 135Z" fill="#e8849f"/>' +
        '<path d="M92 142 Q100 150 108 142" fill="none" stroke="#3e3e4e" stroke-width="3.5" stroke-linecap="round"/></g></svg>';

    // ---- Kembang Api: petasan ----
    const cracker = (x, w, h, r, ox, oy) => '<g transform="rotate(' + r + ' ' + ox + ' ' + oy + ')"><rect x="' + x + '" y="' + (150 - h) + '" width="' + w + '" height="' + h + '" rx="5" fill="url(#pt-r)" stroke="#6d1119" stroke-width="3.2"/>' +
        '<rect x="' + x + '" y="' + (150 - h + 9) + '" width="' + w + '" height="7" fill="url(#pt-g)" stroke="#8a5b0f" stroke-width="1.4"/><rect x="' + x + '" y="' + (150 - 18) + '" width="' + w + '" height="7" fill="url(#pt-g)" stroke="#8a5b0f" stroke-width="1.4"/>' +
        '<ellipse cx="' + (x + w / 2) + '" cy="' + (150 - h) + '" rx="' + (w / 2) + '" ry="4" fill="#ffd96a" stroke="#6d1119" stroke-width="2.6"/>' +
        '<path d="M' + (x + 4) + ' ' + (150 - h + 20) + ' V' + (150 - 22) + '" stroke="#fff" stroke-width="2.6" opacity=".35" fill="none"/></g>';
    const petasan = '<svg viewBox="0 0 200 200"><defs>' +
        '<linearGradient id="pt-r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c1922"/><stop offset=".45" stop-color="#f4505a"/><stop offset="1" stop-color="#b8222b"/></linearGradient>' +
        '<linearGradient id="pt-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#e0a52c"/></linearGradient>' +
        '<radialGradient id="pt-s"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffd23f"/><stop offset="1" stop-color="rgba(255,120,0,0)"/></radialGradient>' + SH("pt-sh") + '</defs>' +
        '<g stroke-linecap="round">' +
        '<g stroke="#ffb3c8" stroke-width="3">' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return '<path d="M150 46 L' + (150 + 26 * Math.cos(r)).toFixed(1) + ' ' + (46 + 26 * Math.sin(r)).toFixed(1) + '"/>'; }).join("") + '</g>' +
        '<g fill="#7fd6ff">' + [20, 65, 110, 155, 200, 245, 290, 335].map(a => { const r = a * Math.PI / 180; return '<circle cx="' + (150 + 34 * Math.cos(r)).toFixed(1) + '" cy="' + (46 + 34 * Math.sin(r)).toFixed(1) + '" r="2.8"/>'; }).join("") + '</g></g>' +
        '<ellipse cx="100" cy="189" rx="60" ry="7" fill="rgba(110,25,30,.3)" filter="url(#pt-sh)"/>' +
        '<g stroke-linejoin="round">' + cracker(42, 28, 92, -18, 56, 150) + cracker(130, 28, 92, 18, 144, 150) + cracker(86, 28, 112, 0, 100, 150) + '</g>' +
        '<path d="M50 112 Q100 134 150 112" fill="none" stroke="#e9c36a" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="124" r="6" fill="#e9c36a" stroke="#a9852f" stroke-width="1.6"/>' +
        '<path d="M100 38 Q94 24 106 16 Q116 10 128 16" fill="none" stroke="#5b3d22" stroke-width="3.4" stroke-linecap="round"/>' +
        '<circle cx="130" cy="16" r="16" fill="url(#pt-s)"/>' + star(130, 16, 1.2, "#fff6b8") +
        '<g stroke="#ffb02e" stroke-width="2.6" stroke-linecap="round"><path d="M146 8 l8 -5 M148 20 l9 2 M138 30 l4 8 M118 2 l-2 -6"/></g>' +
        star(26, 60, .8, "#ffd35a") + star(174, 120, .8, "#fff1b0") + '<circle cx="40" cy="30" r="3" fill="#7fd6ff"/><circle cx="176" cy="84" r="3" fill="#ff9ec7"/></svg>';

    const ART = { scrapbook, mic, envelope, kucing, petasan };

    // ================= GAYA =================
    const sky = BG === "sky";
    const css = document.createElement("style");
    css.textContent = `
#menu-page { position: relative; z-index: 2; box-sizing: border-box; width: 100%; min-height: 100vh; padding: 38px 18px 170px;
  display: flex; flex-direction: column; align-items: center; gap: 26px; font-family: "Quicksand", "Nunito", system-ui, sans-serif;
  ${sky ? 'background: url("' + SKY_IMG + '") top center / 100% auto no-repeat, ' + SKY_BOTTOM + ';' : ''} }
#menu-page[hidden] { display: none; }
#menu-page.away { display: none !important; }
.mn-head { margin: 0; font-family: "Sniglet", "Quicksand", system-ui, sans-serif; font-weight: 800; font-size: 24px; line-height: 1.2; color: #fff; text-align: center; text-wrap: balance;
  text-shadow: 0 2px 10px ${sky ? 'rgba(30, 80, 160, 0.55)' : 'rgba(214, 90, 150, 0.6)'}; opacity: 0; }
.mn-head.show { animation: mn-rise 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) 0.9s both; }
.mn-item { display: flex; flex-direction: column; align-items: center; width: min(320px, 100%); box-sizing: border-box; padding: 14px 14px 18px; border-radius: 36px; border: 3px solid #f1b9d3;
  background: rgba(255, 255, 255, 0.93); box-shadow: 0 12px 30px rgba(214, 90, 150, 0.3), inset 0 0 0 4px #fff; cursor: pointer; -webkit-tap-highlight-color: transparent; font: inherit;
  transition: transform 0.15s; opacity: 0; }
.mn-item.show { animation: mn-rise 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.mn-item:active { transform: scale(0.97); }
.mn-art { display: grid; place-items: center; width: 100%; height: 210px; border-radius: 28px; background: radial-gradient(circle at 50% 58%, #fff 0%, #ffeaf2 52%, #ffd5e5 100%); }
.mn-art svg { width: 196px; height: 196px; overflow: visible; will-change: transform; animation: mn-bob 3.8s ease-in-out infinite; animation-delay: calc(var(--i) * -0.9s); }
.mn-title { margin-top: 12px; font-family: "Sniglet", "Quicksand", system-ui, sans-serif; font-weight: 800; font-size: 27px; line-height: 1.1; color: #c4568f; text-align: center; }
.mn-go { margin-top: 6px; padding: 5px 18px; border-radius: 999px; background: linear-gradient(180deg, #ff8cbd, #f0559a); color: #fff; font-weight: 700; font-size: 14px; box-shadow: 0 4px 10px rgba(240, 85, 154, 0.35); }
@keyframes mn-rise { from { opacity: 0; transform: translateY(34px) scale(0.94); } to { opacity: 1; transform: none; } }
@keyframes mn-bob { 0%, 100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-6px) rotate(1.2deg); } }
@media (prefers-reduced-motion: reduce) { .mn-head, .mn-item { opacity: 1; animation: none !important; } .mn-art svg { animation: none; } }`;
    document.head.appendChild(css);

    // ================= HALAMAN =================
    const page = document.createElement("section");
    page.id = "menu-page"; page.hidden = true;
    page.innerHTML = '<h1 class="mn-head"></h1>' + ITEMS.map((it, i) =>
        '<button type="button" class="mn-item" data-id="' + it.id + '" style="--i:' + i + '"><span class="mn-art">' + ART[it.art] + '</span><span class="mn-title"></span><span class="mn-go">buka ›</span></button>').join("");
    const head = page.querySelector(".mn-head");
    head.textContent = HEADING;
    const cards = [...page.querySelectorAll(".mn-item")];
    cards.forEach((b, i) => {
        b.querySelector(".mn-title").textContent = ITEMS[i].title;
        b.addEventListener("click", () => {
            if (window.SFX) SFX.key(3 + i);
            document.dispatchEvent(new CustomEvent("menu:select", { detail: { id: ITEMS[i].id, title: ITEMS[i].title } }));
        });
    });
    document.body.appendChild(page);

    if (sky) {
        const probe = new Image();
        probe.onload = () => { if (probe.naturalWidth) page.style.minHeight = (probe.naturalHeight / probe.naturalWidth * 100) + "vw"; };
        probe.src = SKY_IMG;
    }

    function reveal() {
        if (!("IntersectionObserver" in window)) { head.classList.add("show"); cards.forEach(c => c.classList.add("show")); return; }
        const t0 = performance.now();
        head.classList.add("show");
        const io = new IntersectionObserver(es => es.forEach(e => {
            if (!e.isIntersecting) return;
            const el = e.target;
            el.style.animationDelay = (performance.now() - t0 < 700 ? 1 + cards.indexOf(el) * 0.12 : 0) + "s";
            el.classList.add("show");
            io.unobserve(el);
        }), { threshold: 0.12 });
        cards.forEach(c => io.observe(c));
    }

    document.addEventListener("flowers:covered", () => {
        page.hidden = false;
        window.scrollTo(0, 0);
        reveal();
        document.dispatchEvent(new CustomEvent("menu:open"));
    });
})();