// ===== PEMILIHAN LAGU =====
(function () {
    // ganti gambar tengah piringan lewat "cover", dan taruh file mp3 di folder "audio/"
    const SONGS = [
        { title: "i lay my love",    src: "audio/ilay.mp3",    cover: "images/lagu1.jpg" },
        { title: "penjaga hati",     src: "audio/penjaga.mp3",   cover: "images/lagu2.jpg" },
        { title: "i wanna be yours", src: "audio/wanna.mp3", cover: "images/lagu3.jpg" },
        { title: "lover",            src: "audio/lovers.mp3",         cover: "images/lagu4.jpg" }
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
    window.MUSIC = {
        audio, songs: SONGS, current: () => cur, isPlaying: () => playing,
        play: () => play(), pause: () => pause(), next: () => next(), prev: () => prev(),
        toggle: () => (cur < 0 ? load(0) : (playing ? pause() : play())),
        showMini: () => { miniClosed = false; showMini(); }, hideMini: () => hideMini()
    };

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
        miniSync();
        progress();
    }
    function progress() {
        const d = len(), p = pos();
        fill.style.width = (d ? Math.min(100, p / d * 100) : 0) + "%";
        curEl.textContent = fmt(p); durEl.textContent = fmt(d);
    }

    // ---------- MINI PLAYER (kiri bawah, muncul setelah lanjut dari halaman lagu) ----------
    // tombol: sebelumnya / putar-jeda / berikutnya / tutup. Bisa digeser (tarik di bagian titik-titik atau area kosong bar).
    const STOP_ON_CLOSE = false;   // true = lagu ikut berhenti saat mini player ditutup; false = hanya kontrolnya yang hilang
    const mcss = document.createElement("style");
    mcss.textContent = `
#mini-player { position: fixed; left: 14px; bottom: calc(14px + env(safe-area-inset-bottom, 0px)); z-index: 250; display: flex; align-items: center; gap: 2px; padding: 5px 6px 5px 9px;
  border-radius: 999px; background: rgba(255, 255, 255, 0.93); border: 2.5px solid #f1b9d3; box-shadow: 0 6px 18px rgba(226, 120, 165, 0.35);
  touch-action: none; user-select: none; -webkit-user-select: none; opacity: 0; transform: translateY(12px) scale(0.9); pointer-events: none;
  transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1); }
#mini-player[hidden] { display: none; }
#mini-player.show { opacity: 1; transform: none; pointer-events: auto; }
#mini-player.dragging { cursor: grabbing; transition: none; box-shadow: 0 10px 26px rgba(226, 120, 165, 0.5); }
.mini-grip { display: grid; grid-template-columns: repeat(2, 4px); gap: 3px; align-content: center; width: 14px; height: 26px; margin-right: 3px; cursor: grab; }
.mini-grip i { width: 4px; height: 4px; border-radius: 50%; background: #e9a3c0; }
.mini-btn { display: grid; place-items: center; width: 36px; height: 36px; padding: 0; border: 0; border-radius: 50%; background: none; color: #c4568f; cursor: pointer; -webkit-tap-highlight-color: transparent; transition: transform 0.1s; }
.mini-btn:active { transform: scale(0.9); }
.mini-btn svg { width: 20px; height: 20px; fill: currentColor; }
.mini-btn.play { width: 40px; height: 40px; background: linear-gradient(180deg, #ff8cbd, #f0559a); color: #fff; box-shadow: 0 4px 10px rgba(240, 85, 154, 0.4); }
.mini-btn.x { width: 26px; height: 26px; margin-left: 2px; color: #b57d9b; }
.mini-btn.x svg { width: 13px; height: 13px; }`;
    document.head.appendChild(mcss);

    const mini = document.createElement("div");
    mini.id = "mini-player"; mini.hidden = true;
    mini.innerHTML = '<span class="mini-grip" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>' +
        '<button type="button" class="mini-btn prev" aria-label="lagu sebelumnya"><svg viewBox="0 0 24 24"><path d="M6 5h2.4v14H6zM20 5v14L9.5 12z"/></svg></button>' +
        '<button type="button" class="mini-btn play" aria-label="putar / jeda"></button>' +
        '<button type="button" class="mini-btn next" aria-label="lagu berikutnya"><svg viewBox="0 0 24 24"><path d="M15.6 5H18v14h-2.4zM4 5l10.5 7L4 19z"/></svg></button>' +
        '<button type="button" class="mini-btn x" aria-label="tutup"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/></svg></button>';
    document.body.appendChild(mini);
    const miniPlay = mini.querySelector(".play");
    let miniClosed = false;

    function miniSync() { miniPlay.innerHTML = playing ? ICON_PAUSE : ICON_PLAY; }
    function showMini() {
        if (miniClosed) return;
        mini.hidden = false; miniSync();
        void mini.offsetWidth;
        mini.classList.add("show");
    }
    function hideMini() {
        mini.classList.remove("show");
        setTimeout(() => { if (!mini.classList.contains("show")) mini.hidden = true; }, 400);
    }

    // geser mini player ke mana saja (tetap di dalam layar)
    let drag = null;
    function placeMini(x, y) {
        const w = mini.offsetWidth, h = mini.offsetHeight;
        mini.style.left = Math.max(6, Math.min(window.innerWidth - w - 6, x)) + "px";
        mini.style.top = Math.max(6, Math.min(window.innerHeight - h - 6, y)) + "px";
        mini.style.bottom = "auto";
    }
    mini.addEventListener("pointerdown", e => {
        if (e.target.closest("button")) return;                     // tombol tetap bisa dipencet biasa
        const r = mini.getBoundingClientRect();
        drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
        mini.classList.add("dragging");
        mini.setPointerCapture(e.pointerId);
    });
    mini.addEventListener("pointermove", e => { if (drag) placeMini(e.clientX - drag.dx, e.clientY - drag.dy); });
    const endDrag = () => { drag = null; mini.classList.remove("dragging"); };
    mini.addEventListener("pointerup", endDrag);
    mini.addEventListener("pointercancel", endDrag);
    window.addEventListener("resize", () => { if (mini.style.top) placeMini(parseFloat(mini.style.left) || 0, parseFloat(mini.style.top) || 0); });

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
    miniPlay.addEventListener("click", () => { cur < 0 ? load(0) : (playing ? pause() : play()); });
    mini.querySelector(".prev").addEventListener("click", prev);
    mini.querySelector(".next").addEventListener("click", next);
    mini.querySelector(".x").addEventListener("click", () => { miniClosed = true; hideMini(); if (STOP_ON_CLOSE) pause(); });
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
            showMini();                                  // kontrol lagu kecil di kiri bawah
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