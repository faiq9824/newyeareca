// ===== KEMBANG API (20 detik) =====
// Kembang api acak (peony, ring, hati, willow, titik), lalu ledakan terakhir yang besar memenuhi langit.
// Tepat saat ledakan itu, serpihan membentuk tulisan "HAPPY NEW / YEAR ECA!", tertahan lama, lalu memudar dan kembali ke menu.
(function () {
    const DURATION = 23000;      // total durasi (ms)
    const LAUNCH_END = 13000;    // kembang api acak berhenti meluncur sebelum (ms)
    const FINALE_LAUNCH = 14000; // roket ledakan besar diluncurkan (ms)
    const TEXT_FORM = 15000;     // saat ledakan besar meledak, serpihan mulai membentuk tulisan (ms)
    const TEXT_HOLD = 19200;     // tulisan mulai memudar (ms)
    const SOUND = true;
    const MAX_PARTS = 1200;
    const COLORS = ["#ff4d6d", "#ffd166", "#06d6a0", "#4cc9f0", "#f72585", "#ffffff", "#b5ff7a", "#ff9f1c", "#c77dff"];
    const LINES = ["HAPPY NEW", "YEAR ECAAA!"];

    // ---- gaya ----
    const css = document.createElement("style");
    css.textContent = `
#kb-root { position: fixed; inset: 0; z-index: 240; display: none; opacity: 0; transition: opacity 0.6s ease; overflow: hidden;
  background: radial-gradient(ellipse at 50% 115%, #2a1640 0%, #0d0c2b 45%, #04051a 100%); }
#kb-root.on { display: block; }
#kb-root.vis { opacity: 1; }
#kb-root canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.kb-x { position: absolute; right: 12px; top: 12px; z-index: 2; width: 36px; height: 36px; border-radius: 50%; border: 0;
  background: rgba(255, 255, 255, 0.9); color: #c4568f; font: 700 20px/1 Quicksand, sans-serif; cursor: pointer; }`;
    document.head.appendChild(css);

    const root = document.createElement("div");
    root.id = "kb-root";
    root.innerHTML = '<canvas></canvas><button class="kb-x" type="button" aria-label="tutup">✕</button>';
    document.body.appendChild(root);
    const cv = root.querySelector("canvas"), ctx = cv.getContext("2d");
    root.querySelector(".kb-x").addEventListener("click", () => finish());

    let parts = [], tparts = [], rockets = [], sched = [], running = false, textFormed = false;
    let t0 = 0, last = 0, raf = 0, dpr = 1, W = 0, H = 0;
    let actx = null, noise = null;

    const rnd = (a, b) => a + Math.random() * (b - a);
    const pick = a => a[Math.floor(Math.random() * a.length)];

    // ---- jadwal: kembang api acak, lalu ledakan besar terakhir ----
    function buildSchedule() {
        sched = [];
        for (let t = 400; t < LAUNCH_END; t += rnd(380, 620)) {
            sched.push({
                t, x: rnd(0.14, 0.86), y: rnd(0.14, 0.4),
                kind: pick(["peony", "peony", "ring", "heart", "willow", "dots"]),
                c: pick(COLORS), c2: pick(COLORS)
            });
        }
        sched.push({ t: FINALE_LAUNCH, x: 0.5, y: 0.3, kind: "big", c: "#ffd166", c2: "#ff4d6d" });
    }

    // ---- suara ----
    function setupAudio() {
        if (!SOUND) return;
        try {
            const C = window.AudioContext || window.webkitAudioContext;
            if (!C) return;
            actx = actx || new C();
            if (actx.state === "suspended") actx.resume();
            if (!noise) {
                const len = Math.floor(actx.sampleRate * 1.2);
                noise = actx.createBuffer(1, len, actx.sampleRate);
                const d = noise.getChannelData(0);
                for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
            }
        } catch (e) { actx = null; }
    }
    function boom(big) {
        if (!actx || actx.state !== "running" || !noise) return;
        const t = actx.currentTime;
        const s = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
        s.buffer = noise;
        f.type = "lowpass"; f.frequency.value = rnd(1800, 2400);
        const peak = big ? 3.4 : 2.5, dur = big ? 1.6 : rnd(0.7, 1.1);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(peak, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        s.connect(f); f.connect(g); g.connect(actx.destination);
        s.start(t); s.stop(t + dur + 0.2);
    }

    // ---- partikel ----
    function addPart(x, y, vx, vy, opt) {
        if (parts.length >= MAX_PARTS) return;
        parts.push({ x, y, px: x, py: y, vx, vy, f: opt.f, g: opt.g, life: opt.life, max: opt.life, c: opt.c, s: opt.s });
    }

    // ---- bentuk ledakan ----
    function burst(x, y, kind, c, c2) {
        if (kind === "big") {
            // ledakan besar: menyebar sampai memenuhi langit
            for (let i = 0; i < 200; i++) {
                const a = Math.random() * Math.PI * 2, sp = rnd(3, 7.5);
                addPart(x, y, Math.cos(a) * sp, Math.sin(a) * sp, { f: 0.975, g: 0.03, life: rnd(2000, 2600), c: Math.random() < 0.5 ? c : c2, s: 2.6 });
            }
            boom(true);
            return;
        } else if (kind === "peony") {
            for (let i = 0; i < 80; i++) {
                const a = Math.random() * Math.PI * 2, sp = rnd(1.4, 4.4);
                addPart(x, y, Math.cos(a) * sp, Math.sin(a) * sp, { f: 0.975, g: 0.035, life: rnd(1000, 1500), c: Math.random() < 0.7 ? c : c2, s: 2.1 });
            }
        } else if (kind === "ring") {
            for (let i = 0; i < 64; i++) {
                const a = (i / 64) * Math.PI * 2 + rnd(-0.02, 0.02), sp = rnd(2.6, 3.0);
                addPart(x, y, Math.cos(a) * sp, Math.sin(a) * sp, { f: 0.93, g: 0.008, life: rnd(1200, 1500), c, s: 2 });
            }
        } else if (kind === "heart") {
            for (let i = 0; i < 70; i++) {
                const t = (i / 70) * Math.PI * 2;
                const hx = 16 * Math.pow(Math.sin(t), 3);
                const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
                const sp = 0.11 + rnd(-0.01, 0.01);
                addPart(x, y, hx * sp, hy * sp, { f: 0.93, g: 0.01, life: rnd(1300, 1600), c: i % 3 ? c : c2, s: 2.2 });
            }
        } else if (kind === "willow") {
            for (let i = 0; i < 60; i++) {
                const a = Math.random() * Math.PI * 2, sp = rnd(0.9, 3);
                addPart(x, y, Math.cos(a) * sp, Math.sin(a) * sp, { f: 0.96, g: 0.05, life: rnd(1800, 2400), c: c2, s: 1.8 });
            }
        } else {
            for (let i = 0; i < 90; i++) {
                const a = Math.random() * Math.PI * 2, sp = rnd(1.2, 3.6);
                addPart(x, y, Math.cos(a) * sp, Math.sin(a) * sp, { f: 0.94, g: 0.02, life: rnd(1200, 1700), c: i % 2 ? c : c2, s: 1.6 });
            }
        }
        boom(false);
    }

    // ---- roket ----
    function launch(e) {
        rockets.push({ sx: e.x * W, sy: H + 10, tx: e.x * W, ty: e.y * H, t: 0, dur: rnd(900, 1100), kind: e.kind, c: e.c, c2: e.c2 });
    }

    // ---- tulisan dari serpihan ----
    function formText() {
        const off = document.createElement("canvas");
        off.width = W; off.height = H;
        const g = off.getContext("2d");
        g.font = '900 100px Sniglet, Quicksand, "Arial Black", sans-serif';
        const widest = Math.max(...LINES.map(l => g.measureText(l).width));
        const size = Math.min(100 * (W * 0.92) / widest, H * 0.12);
        g.font = '900 ' + size + 'px Sniglet, Quicksand, "Arial Black", sans-serif';
        g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff";
        const cy = H * 0.42, lh = size * 1.12;
        LINES.forEach((l, i) => g.fillText(l, W / 2, cy + (i - 0.5) * lh));

        const data = g.getImageData(0, 0, W, H).data;
        const step = Math.max(3, Math.round(size / 14));
        const pts = [];
        for (let y = 0; y < H; y += step) {
            for (let x = 0; x < W; x += step) {
                if (data[(y * W + x) * 4 + 3] > 128 && Math.random() < 0.9) pts.push([x, y]);
            }
        }
        pts.sort(() => Math.random() - 0.5);
        // serpihan mulai dari pusat ledakan besar (sekitar 0,5 W, 0,3 H), lalu meluncur ke huruf
        tparts = pts.slice(0, 1400).map(p => ({
            x: W * 0.5 + rnd(-30, 30), y: H * 0.3 + rnd(-30, 30),
            vx: rnd(-3, 3), vy: rnd(-3, 3),
            tx: p[0], ty: p[1],
            hue: rnd(0, 360), ph: rnd(0, 6.28)
        }));
    }
    function textAlpha(el) {
        if (el < TEXT_FORM) return 0;
        if (el < TEXT_FORM + 600) return (el - TEXT_FORM) / 600;
        if (el < TEXT_HOLD) return 1;
        if (el < TEXT_HOLD + 900) return 1 - (el - TEXT_HOLD) / 900;
        return 0;
    }

    // ---- loop ----
    function frame(now) {
        const dt = Math.min(40, now - last); last = now;
        const el = now - t0;
        const k = dt / 16.7;

        while (sched.length && sched[0].t <= el) launch(sched.shift());
        if (!textFormed && el >= TEXT_FORM) { textFormed = true; formText(); }

        for (let i = rockets.length - 1; i >= 0; i--) {
            const r = rockets[i];
            r.t += dt;
            const p = Math.min(1, r.t / r.dur), e = 1 - Math.pow(1 - p, 2);
            const x = r.sx + (r.tx - r.sx) * e, y = r.sy + (r.ty - r.sy) * e;
            addPart(x, y, rnd(-0.2, 0.2), rnd(0.2, 0.6), { f: 0.9, g: 0.02, life: 350, c: "#fff3c4", s: 1.4 });
            if (p >= 1) {
                burst(r.tx, r.ty, r.kind, r.c, r.c2);
                rockets.splice(i, 1);
            }
        }

        for (let i = parts.length - 1; i >= 0; i--) {
            const q = parts[i];
            q.px = q.x; q.py = q.y;
            q.vx *= Math.pow(q.f, k); q.vy *= Math.pow(q.f, k);
            q.vy += q.g * k;
            q.x += q.vx * k; q.y += q.vy * k;
            q.life -= dt;
            if (q.life <= 0) parts.splice(i, 1);
        }

        // serpihan meluncur ke huruf lalu diam stabil
        const ta = textAlpha(el);
        if (tparts.length && ta > 0 && el < TEXT_HOLD + 900) {
            for (const q of tparts) {
                q.vx = (q.vx + (q.tx - q.x) * 0.06 * k) * Math.pow(0.8, k);
                q.vy = (q.vy + (q.ty - q.y) * 0.06 * k) * Math.pow(0.8, k);
                q.x += q.vx * k; q.y += q.vy * k;
            }
        }

        // gambar
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        for (const q of parts) {
            const a = Math.max(0, q.life / q.max);
            ctx.globalAlpha = a * 0.9;
            ctx.strokeStyle = q.c; ctx.lineWidth = q.s * (0.5 + a);
            ctx.beginPath(); ctx.moveTo(q.px, q.py); ctx.lineTo(q.x, q.y); ctx.stroke();
            ctx.fillStyle = q.c;
            ctx.beginPath(); ctx.arc(q.x, q.y, q.s * (0.6 + 0.4 * a), 0, Math.PI * 2); ctx.fill();
        }
        if (ta > 0) {
            for (const q of tparts) {
                const tw = 0.8 + 0.2 * Math.sin(el * 0.006 + q.ph);
                ctx.globalAlpha = ta * tw;
                ctx.fillStyle = "hsl(" + ((q.hue + el * 0.03) % 360) + ",100%,72%)";
                ctx.beginPath(); ctx.arc(q.x, q.y, 2.1, 0, Math.PI * 2); ctx.fill();
            }
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";

        if (el >= DURATION) { finish(); return; }
        raf = requestAnimationFrame(frame);
    }

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = window.innerWidth; H = window.innerHeight;
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function open() {
        if (running) return;
        running = true;
        setupAudio();
        resize();
        parts = []; tparts = []; rockets = []; textFormed = false;
        buildSchedule();
        const menu = document.getElementById("menu-page");
        if (menu) menu.classList.add("away");
        root.classList.add("on");
        void root.offsetWidth;
        root.classList.add("vis");
        t0 = performance.now(); last = t0;
        raf = requestAnimationFrame(frame);
    }

    function finish() {
        cancelAnimationFrame(raf);
        root.classList.remove("vis");
        setTimeout(() => {
            root.classList.remove("on");
            parts = []; tparts = []; rockets = []; sched = [];
            const menu = document.getElementById("menu-page");
            if (menu) menu.classList.remove("away");
            running = false;
            document.dispatchEvent(new CustomEvent("kembang:closed"));
        }, 600);
    }

    window.addEventListener("resize", () => { if (running) resize(); });
    document.addEventListener("menu:select", e => { if (e.detail && e.detail.id === "kembangapi") open(); });
})();