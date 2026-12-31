// ===== 45 HAL YANG AKU SUKA DARI ECA =====
// Kartu-nya dipasang oleh menu.js (id "hal"). Dipencet -> halaman 45 kotak.
// ISI DI SINI: tulis tiap hal di dalam tanda kutip, diakhiri koma.
// Kotak yang masih "" akan tampil dengan tulisan "tulis di sini ♡".
const HAL_ITEMS = [
    "aku sukaaa pola pikir kamu, pola pikir kamu tuh dewasa bangett, adil, ga mau mengambil hak orang lain, bahkan curang sedikitpun.",
    "aku kagum sama kamu yang begitu ramah dan sopan santun kepada orang lain, suka basa-basi, sampai begitu akrab dengan orangnya.",
    "aku suka sekali mendengarkanmu bercerita, cerita-cerita kamu tuh benar-benar membuat aku kepo dan pengen terus dengerin, asikkk teruss pokoknyaa",
    "ketika aku bercerita, kamu mendengarkannya tanpa dengan sengaja menyela omonganku. apalagi sambil ngangguk-ngangguk, lucuu kayak aku lagi diperhatiin.",
    "aku suka caramu membuat aku tertawa, baik dengan candaanmu lah, kelakuan tak terdugamu lah.",
    "aku suka ketika kamu mengejek, menjaili atau bahkan menggodaku, entah kenapa aku kayaknya emang masokis deh, asal jika kamu tidak berlebihan melakukannya.",
    "aku suka kamu yang selalu melakukan eksperimen aneh hanya karena penasaran, meskipun terkadang itu membuatku khawatir.",
    "aku kagum ketika kamu menceritakan sesuatu yang belum pernah kuketahui, dan kamu selalu tahu tentang banyak hal.",
    "aku suka ketika kamu sedang bernyanyi, entah kenapa di telingaku rasanya merdu saja, walaupun terkadang lucu juga kalau kamu teriak-teriak ",
    "aku kagum sama keberanianmu, kamu bilang kamu antisosial, tapi kamu berani maju ke depan banyak orang, kamu bahkan berani tinggal sendirian.",
    "kamu tinggal sendiri di kos itu sudah menunjukkan kalau kamu itu benar-benar cewek mandiri, aku kagum akan hal itu.",
    "aku suka mendengarkanmu ketika menceritakan hobimu soal membaca novel, apalagi mendengarkan isi di dalam ceritanya. Menurut aku sisi kutubukumj lucuu",
    "aku selalu suka ketika kamu berpendapat dan menyampaikan sudut pandangmu ",
    "meskipun sifat bucinmu jarang keluar sepenuhnya, aku suka kaget ketika tiba-tiba sifat itu keluar, kayak tiba-tiba manggil suami lah, tapi lucuu sihh.",
    
  "aku suka diri mu yang begitu sayang dan cinta dengan dirimu sendiri.",

"aku kagum sama diri kamu yang selalu sabar dan selalu percaya diri sendiri itu bisa, tapi lain kali minta tolong juga boleh.",

"aku suka kamu yang selalu menjaga perasaanku bahkan terkadang aku telat menyadari.",

"aku suka ketika aku membuat dirimu sendiri malu dengan mengingat percakapan atau vn yang padahal kamu sendiri yang bilang.",

"aku suka kamu yang perhatian seperti memberikan aku pap tanpa aku minta dan masih banyak lagi.",

"aku suka ketika kamu menasihatiku, rasanya kayak anak kecil aku di situ.",

"meskipun kamu jarang menatap mataku, tapi sekalinya kamu menatap mataku, seketika itu membuatku salah tingkah.",

"aku suka melihat senyuman manismu.",

"aku suka ketika kamu menggenggam tanganku, rasanya lembut, hangat dan nyaman.",

"aku suka ketika kamu sedang memperbaiki rambutmu, entah kenapa itu begitu memesona.",

"aku suka ketika kamu mengangguk-nganggukkan kepalamu, rasanya itu lucuuu bangett.",

"aku suka ketika kamu berjalan bersamaku.",

"saat kamu menggunakan kacamata, entah kenapa kamu jadi lebih lucu dan imut.",

"aku suka ketika kamu memanggilku dari jauh",

"aku suka dengan warna bibirmu bahkan jika tidak menggunakan lip tint.",

"aku suka kamu yang selalu tampil lucu dan imut.",

"meskipun kamu cocok aja di banyak pakaian apapun menurutku, tapi style pakaianmu sangat cocok sekali denganmu.",

"aku suka hidungmu yang begitu mancung, itu membuatmu lebih cantik.",

"aku suka gaya rambut dan ponimu itu, itu cocok denganmu.",

"aku suka dengan wajahmu, begitu amat cantik jika kulihat.",

"jujurrr kamuuu tuhhh imutttt bangetttt sukaaaa, apalagi pas lagii fotoo terys pose."
,
"aku suka ketika kamu berusaha meluangkan waktu untukku.",

"aku suka kata-kata sederhana darimu yang mampu membuat hariku lebih baik.",

"aku suka ketika kamu menunjukkan bahwa kamu merindukan akuu.",

"aku suka karena kamu membuatku merasa bahwa hubungan ini adalah sesuatu yang sama-sama ingin kita jaga.",

"aku suka ketika kamu mengingat sesuatu yang pernah kuceritakan.",

"aku suka ketika melihat dirimu tidur, rasanya seperti ada rasa tenang dan lega, rasanya ingin kucium dahimu tapi tempat tidak mendukung.",

"aku suka caramu menunjukkan sesuatu yang menurutmu menarik.",

"aku suka ketika kamu memanggilku aiii atau bahkan sayang dan lainnya.",

"aku suka bagaimana kamu begitu menyayangi binatang dan bahkan antusiasmemu ketika melihat binatang."
,
"aku suka bagaimana kamu menyayangiku, membuatku merasa berarti, dan memilih untuk tetap berjalan bersamaku."

    // ... lanjutkan sampai 45 baris (boleh kurang, sisanya otomatis kosong)
];

(function () {
    const TOTAL = 45;
    const HEADING = "45 Hal yang Aku Suka dari Eca ♡";

    // ====== kucing tidur untuk header halaman ======
    const SLEEP_CAT = '<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path d="M0 128 Q80 100 160 124 T320 116 L320 170 L0 170 Z" fill="#c9cde0"/>' +
        '<path d="M250 132 Q302 122 292 96" fill="none" stroke="#5c5c6e" stroke-width="17" stroke-linecap="round"/>' +
        '<path d="M250 132 Q302 122 292 96" fill="none" stroke="#9a9bb0" stroke-width="10" stroke-linecap="round" class="hal-tail"/>' +
        '<g class="hal-breathe"><ellipse cx="160" cy="120" rx="115" ry="36" fill="#9a9bb0" stroke="#5c5c6e" stroke-width="3.5"/>' +
        '<path d="M200 92 Q210 102 200 112 M222 90 Q232 100 222 110" fill="none" stroke="#6f6f84" stroke-width="4" stroke-linecap="round"/>' +
        '<ellipse cx="140" cy="128" rx="70" ry="20" fill="#f3f1f5"/></g>' +
        '<path d="M58 62 L60 26 L90 50Z M132 62 L128 26 L98 50Z" fill="#9a9bb0" stroke="#5c5c6e" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<circle cx="95" cy="92" r="46" fill="#9a9bb0" stroke="#5c5c6e" stroke-width="3.5"/>' +
        '<path d="M64 46 V64 M76 40 L78 60 M88 40 L88 58" stroke="#6f6f84" stroke-width="4" stroke-linecap="round" fill="none"/>' +
        '<ellipse cx="96" cy="116" rx="26" ry="16" fill="#f3f1f5"/>' +
        '<path d="M74 92 Q82 99 90 92 M102 92 Q110 99 118 92" fill="none" stroke="#3e3e4e" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M92 106 L98 106 L95 110Z" fill="#e8a0b0"/>' +
        '<ellipse cx="80" cy="138" rx="18" ry="9" fill="#f3f1f5" stroke="#5c5c6e" stroke-width="3"/>' +
        '<ellipse cx="118" cy="140" rx="18" ry="9" fill="#f3f1f5" stroke="#5c5c6e" stroke-width="3"/></svg>';

    // ====== gaya ======
    const css = document.createElement("style");
    css.textContent = `
#hal-root { position: fixed; inset: 0; z-index: 220; display: none; background: #efebf1; opacity: 0; transition: opacity 0.4s ease; font-family: Quicksand, sans-serif; color: #4a4a5a; }
#hal-root.on { display: block; } #hal-root.vis { opacity: 1; }
.hal-scroll { position: absolute; inset: 0; overflow-y: auto; -webkit-overflow-scrolling: touch; padding-bottom: 70px; }
.hal-top { position: relative; height: 230px; overflow: hidden; background: linear-gradient(#e6e3ee, #efebf1); }
.hal-top svg { position: absolute; left: -6px; bottom: 0; width: 240px; height: auto; }
.hal-breathe { transform-box: fill-box; transform-origin: 50% 100%; animation: hal-breathe 3.2s ease-in-out infinite; }
@keyframes hal-breathe { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.02, 0.98); } }
.hal-tail { transform-origin: 250px 132px; animation: hal-swish 3s ease-in-out infinite; }
@keyframes hal-swish { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(5deg); } }
.hal-zz { position: absolute; left: 110px; top: 22px; width: 90px; height: 70px; pointer-events: none; }
.hal-zz span { position: absolute; left: 0; top: 0; font: 700 16px Quicksand, sans-serif; color: #8a8fb5; opacity: 0; animation: hal-z 3s ease-in infinite; }
.hal-zz span:nth-child(2) { font-size: 20px; animation-delay: 1s; }
.hal-zz span:nth-child(3) { font-size: 24px; animation-delay: 2s; }
@keyframes hal-z { 0% { transform: translate(0, 0) scale(0.6); opacity: 0; } 20% { opacity: 1; } 100% { transform: translate(18px, -44px) scale(1.1); opacity: 0; } }
.hal-title { position: absolute; right: 14px; top: 58px; left: 170px; text-align: right; }
.hal-title h1 { margin: 0; font: 800 34px/1.05 Sniglet, Quicksand, sans-serif; color: #4a4a5a; }
.hal-title p { margin: 6px 0 0; font: 700 22px Caveat, cursive; color: #5c5c6e; }
.hal-title u { display: block; height: 8px; margin-top: 4px; border-bottom: 3px solid #8a8fb5; border-radius: 0 0 50% 50%; width: 70%; margin-left: auto; }
.hal-down { text-align: center; margin: 6px 0 14px; font-size: 14px; color: #a7a7b8; }
.hal-down b { display: block; font-size: 18px; line-height: 1; margin-top: 2px; }
.hal-list { list-style: none; margin: 0; padding: 0 22px; display: flex; flex-direction: column; gap: 14px; }
.hal-card { display: flex; align-items: center; gap: 14px; background: #fbf8fb; border-radius: 22px; padding: 14px 16px; box-shadow: 0 6px 16px rgba(90, 80, 120, 0.12); animation: hal-in 0.5s ease both; }
.hal-no { flex: none; width: 44px; height: 44px; border-radius: 50%; background: #d6d6e8; color: #4a4a6a; display: grid; place-items: center; font: 700 19px Quicksand, sans-serif; }
.hal-txt { flex: 1; margin: 0; font: 600 16px/1.4 Quicksand, sans-serif; color: #4a4a5a; word-break: break-word; }
.hal-txt.empty { color: #b5b5c6; font-weight: 500; font-style: italic; }
.hal-card.empty .hal-no { background: #ebebf4; color: #a0a0b4; }
.hal-x { position: fixed; right: 14px; top: 14px; z-index: 5; width: 38px; height: 38px; border-radius: 50%; border: 0; background: rgba(255, 255, 255, 0.95); color: #5c5c6e; font: 700 20px/1 Quicksand, sans-serif; cursor: pointer; box-shadow: 0 3px 10px rgba(90, 80, 120, 0.2); }
@keyframes hal-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .hal-breathe, .hal-tail, .hal-zz span { animation: none; } }`;
    document.head.appendChild(css);

    // ====== halaman ======
    let root = null;
    const menu = () => document.getElementById("menu-page");

    function build() {
        root = document.createElement("div");
        root.id = "hal-root";
        root.innerHTML =
            '<button class="hal-x" type="button" aria-label="tutup">✕</button>' +
            '<div class="hal-scroll">' +
                '<header class="hal-top">' + SLEEP_CAT +
                    '<div class="hal-zz"><span>z</span><span>z</span><span>z</span></div>' +
                    '<div class="hal-title"><h1></h1><p>yang aku suka darimu, satu per satu</p><u></u></div>' +
                '</header>' +
                '<div class="hal-down">Scroll Down<b>⌄</b></div>' +
                '<ol class="hal-list"></ol>' +
            '</div>';
        document.body.appendChild(root);
        root.querySelector("h1").textContent = HEADING;

        const list = root.querySelector(".hal-list");
        for (let i = 0; i < TOTAL; i++) {
            const text = ((HAL_ITEMS[i] || "") + "").trim();
            const li = document.createElement("li");
            li.className = "hal-card" + (text ? "" : " empty");
            li.style.animationDelay = (i < 8 ? i * 0.05 : 0) + "s";
            li.innerHTML = '<span class="hal-no"></span><p class="hal-txt"></p>';
            li.querySelector(".hal-no").textContent = i + 1;
            const p = li.querySelector(".hal-txt");
            p.textContent = text || "tulis di sini ♡";
            if (!text) p.classList.add("empty");
            list.appendChild(li);
        }
        root.querySelector(".hal-x").addEventListener("click", close);
    }

    function open() {
        if (!root) build();
        if (menu()) menu().classList.add("away");
        root.querySelector(".hal-scroll").scrollTop = 0;
        root.classList.add("on");
        void root.offsetWidth;
        root.classList.add("vis");
    }

    function close() {
        root.classList.remove("vis");
        setTimeout(() => {
            root.classList.remove("on");
            if (menu()) menu().classList.remove("away");
            document.dispatchEvent(new CustomEvent("hal:closed"));
        }, 400);
    }

    document.addEventListener("menu:select", e => { if (e.detail && e.detail.id === "hal") open(); });
})();