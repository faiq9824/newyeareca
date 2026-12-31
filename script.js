const container = document.getElementById("hearts-container");

function createHeart() {
    const heart = document.createElement("span");

    heart.className = "heart";
    heart.innerHTML = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 15) + "px";

    const duration = 7 + Math.random() * 10;
    heart.style.animationDuration = duration + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// langsung buat banyak love saat halaman dibuka
for (let i = 0; i < 5; i++) {
    setTimeout(createHeart, Math.random() * 1500);
}

// terus menghasilkan love baru
setInterval(createHeart, 1200);

// ===== LOADING SCREEN =====
(function () {
    const loader = document.getElementById("loader");
    const fill = document.getElementById("bar-fill");
    const passwordPage = document.getElementById("password-page");

    const MIN_DURATION = 3500; // lama minimal loading (ms), ubah sesukamu
    const MAX_WAIT = 8000;     // batas tunggu; lewat ini tetap lanjut walau ada file lambat
    const startTime = performance.now();
    let pageReady = document.readyState === "complete";

    if (!pageReady) {
        window.addEventListener("load", () => { pageReady = true; });
        setTimeout(() => { pageReady = true; }, MAX_WAIT);
    }

    function finishLoading() {
        loader.classList.add("is-done");

        // tunggu fade-out selesai, baru tampilkan halaman password
        setTimeout(() => {
            loader.remove();
            passwordPage.hidden = false;
            document.dispatchEvent(new CustomEvent("loading:done"));
        }, 800);
    }

    function tick(now) {
        let p = Math.min((now - startTime) / MIN_DURATION, 1);
        if (!pageReady) p = Math.min(p, 0.9); // tahan di 90% sampai semua siap

        fill.style.width = (p * 100).toFixed(1) + "%";

        if (p >= 1) {
            setTimeout(finishLoading, 350); // jeda sebentar saat bar penuh
        } else {
            requestAnimationFrame(tick);
        }
    }

    requestAnimationFrame(tick);
})();

// ===== PEMILIHAN LAGU =====
(function () {
    // ganti gambar tengah piringan lewat "cover", dan taruh file mp3 di folder "audio/"
    const SONGS = [
        { title: "i lay my love",    src: "audio/ilaymylove.mp3",    cover: "images/lagu1.jpg" },
        { title: "penjaga hati",     src: "audio/penjagahati.mp3",   cover: "images/penjagahati.jpg" },
        { title: "i wanna be yours", src: "audio/iwannabeyours.mp3", cover: "images/lagu3.jpg" },
        { title: "lover",            src: "audio/lover.mp3",         cover: "images/lover.jpg" }
    ];

    const page = document.getElementById("music-page");
    if (!page) return;
    const grid = document.getElementById("mp-grid");
    const card = document.getElementById("mp-card");
    const titleEl = document.getElementById("mp-title");
    const fill = document.getElementById("mp-fill");
    const curEl = document.getElementById("mp-cur"), durEl = document.getElementById("mp-dur");
    const playBtn = document.getElementById("mp-play");
    const bar = document.getElementById("mp-bar");
    const ICON_PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
    const ICON_PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';

    const audio = new Audio();
    audio.preload = "metadata";
    let cur = -1, playing = false, demo = false, demoPos = 0, demoTimer = null;
    const DEMO_LEN = 200;   // dipakai kalau file mp3 belum ada (hanya tampilan, tanpa suara)

    // lagu terus main di halaman-halaman berikutnya; halaman lain bisa pakai window.MUSIC
    window.MUSIC = { audio, songs: SONGS, current: () => cur };

    // ---------- piringan ----------
    grid.innerHTML = "";
    const items = SONGS.map((s, i) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "song"; b.setAttribute("aria-label", "putar " + s.title);
        b.innerHTML = '<span class="disc"><span class="vinyl"><span class="label"></span><span class="hole"></span></span><span class="shine"></span></span><span class="song-title"></span>';
        b.querySelector(".label").style.setProperty("--cover", 'url("' + s.cover + '")');
        b.querySelector(".song-title").textContent = s.title;
        b.addEventListener("click", () => choose(i));
        grid.appendChild(b);
        return b;
    });

    const fmt = t => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); };
    const pos = () => demo ? demoPos : audio.currentTime;
    const len = () => demo ? DEMO_LEN : (isFinite(audio.duration) ? audio.duration : 0);

    function ui() {
        items.forEach((el, i) => { el.classList.toggle("active", i === cur); el.classList.toggle("playing", i === cur && playing); });
        page.classList.toggle("has-active", cur >= 0);      // memunculkan tulisan "lanjut"
        card.classList.toggle("playing", playing);
        playBtn.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
        titleEl.textContent = cur >= 0 ? SONGS[cur].title : "pilih piringannya ♡";
        progress();
    }
    function progress() {
        const d = len(), p = pos();
        fill.style.width = (d ? Math.min(100, p / d * 100) : 0) + "%";
        curEl.textContent = fmt(p); durEl.textContent = fmt(d);
    }

    // ---------- kontrol ----------
    function startDemo() {
        if (demo && demoTimer) return;
        demo = true; demoPos = 0;
        clearInterval(demoTimer);
        demoTimer = setInterval(() => {
            if (!playing) return;
            demoPos += 0.25; progress();
            if (demoPos >= DEMO_LEN) next();
        }, 250);
        playing = true; ui();
    }
    function load(i) {
        cur = i; demo = false; clearInterval(demoTimer); demoTimer = null; demoPos = 0;
        audio.src = SONGS[i].src;
        play();
    }
    function play() {
        playing = true; ui();
        if (demo) return;
        const pr = audio.play();
        if (pr && pr.catch) pr.catch(e => { if (e && e.name === "AbortError") return; startDemo(); });
    }
    function pause() { playing = false; if (!demo) audio.pause(); ui(); }
    function choose(i) { if (i === cur) { playing ? pause() : play(); } else load(i); }
    function next() { load(cur < 0 ? 0 : (cur + 1) % SONGS.length); }
    function prev() {
        if (cur < 0) return load(0);
        if (pos() > 3) { seek(0); return; }
        load((cur - 1 + SONGS.length) % SONGS.length);
    }
    function seek(t) { if (demo) demoPos = t; else audio.currentTime = t; progress(); }

    playBtn.addEventListener("click", () => { cur < 0 ? load(0) : (playing ? pause() : play()); });
    document.getElementById("mp-next").addEventListener("click", next);
    document.getElementById("mp-prev").addEventListener("click", prev);

    audio.addEventListener("timeupdate", progress);
    audio.addEventListener("loadedmetadata", progress);
    audio.addEventListener("ended", next);
    audio.addEventListener("error", () => { if (cur >= 0) startDemo(); });

    // geser / pencet bar untuk lompat ke bagian lagu
    let dragging = false;
    function seekFromEvent(e) {
        const r = bar.getBoundingClientRect(), d = len();
        if (d) seek(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * d);
    }
    bar.addEventListener("pointerdown", e => { dragging = true; bar.setPointerCapture(e.pointerId); seekFromEvent(e); });
    bar.addEventListener("pointermove", e => { if (dragging) seekFromEvent(e); });
    bar.addEventListener("pointerup", () => { dragging = false; });

    // ---------- "lanjut" -> halaman berikutnya (lagu tetap main) ----------
    document.getElementById("mp-continue").addEventListener("click", () => {
        if (cur < 0) return;
        page.classList.remove("show");
        setTimeout(() => {
            page.hidden = true;
            // nanti halaman berikutnya dengarkan event ini
            document.dispatchEvent(new CustomEvent("music:continue", { detail: { index: cur, title: SONGS[cur].title } }));
        }, 900);
    });

    ui();

    // ---------- muncul setelah truth/dare selesai ----------
    document.addEventListener("quiz:passed", () => {
        page.hidden = false;
        void page.offsetWidth;
        page.classList.add("show");
    });
})();
