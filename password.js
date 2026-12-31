// ===== SUARA (dibuat dengan WebAudio, tidak butuh file) =====
window.SFX = (function () {
    let ac, noiseBuf;
    function ctx() {
        if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
        if (ac && ac.state === "suspended") ac.resume();
        return ac;
    }
    function T() { const c = ctx(); return c ? c.currentTime : null; }
    function env(g, t, a, d, vol) {
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + a);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    }
    function tone(type, f0, f1, t, dur, vol, lp) {
        const c = ctx(); if (!c) return;
        const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
        o.type = type; f.type = "lowpass"; f.frequency.value = lp || 5000;
        o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.85);
        env(g, t, 0.012, dur, vol);
        o.connect(f); f.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.03);
    }
    function meow(t, k, vol) {            // "meong" buatan
        const c = ctx(); if (!c) return;
        const o = c.createOscillator(), g = c.createGain(), bp = c.createBiquadFilter();
        o.type = "sawtooth"; bp.type = "bandpass"; bp.Q.value = 3.5;
        o.frequency.setValueAtTime(420 * k, t);
        o.frequency.exponentialRampToValueAtTime(780 * k, t + 0.13);
        o.frequency.exponentialRampToValueAtTime(480 * k, t + 0.46);
        bp.frequency.setValueAtTime(900, t);
        bp.frequency.exponentialRampToValueAtTime(1900, t + 0.14);
        bp.frequency.exponentialRampToValueAtTime(1100, t + 0.46);
        env(g, t, 0.05, 0.48, vol);
        o.connect(bp); bp.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.5);
    }
    function growl(t, dur, vol) {         // "grrrr"
        const c = ctx(); if (!c) return;
        const o = c.createOscillator(), g = c.createGain(), lp = c.createBiquadFilter();
        const lfo = c.createOscillator(), lg = c.createGain(), am = c.createGain();
        o.type = "sawtooth"; o.frequency.setValueAtTime(95, t); o.frequency.linearRampToValueAtTime(72, t + dur);
        lp.type = "lowpass"; lp.frequency.value = 520;
        lfo.frequency.value = 26; lg.gain.value = 0.5; am.gain.value = 0.5;
        lfo.connect(lg); lg.connect(am.gain);
        env(g, t, 0.06, dur, vol);
        o.connect(lp); lp.connect(am); am.connect(g); g.connect(c.destination);
        o.start(t); lfo.start(t); o.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
    }
    function hiss(t, dur, vol) {          // "sssh"
        const c = ctx(); if (!c) return;
        if (!noiseBuf) {
            noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
            const d = noiseBuf.getChannelData(0);
            for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        }
        const s = c.createBufferSource(), hp = c.createBiquadFilter(), g = c.createGain();
        s.buffer = noiseBuf; s.loop = true; hp.type = "highpass"; hp.frequency.value = 3500;
        env(g, t, 0.05, dur, vol);
        s.connect(hp); hp.connect(g); g.connect(c.destination); s.start(t); s.stop(t + dur + 0.05);
    }

    function whoosh(t, dur, vol, f0, f1) {   // desir kertas / udara
        const c = ctx(); if (!c) return;
        if (!noiseBuf) {
            noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
            const d = noiseBuf.getChannelData(0);
            for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        }
        const s = c.createBufferSource(), bp = c.createBiquadFilter(), g = c.createGain();
        s.buffer = noiseBuf; s.loop = true; bp.type = "bandpass"; bp.Q.value = 1.2;
        bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
        env(g, t, dur * 0.35, dur, vol);
        s.connect(bp); bp.connect(g); g.connect(c.destination); s.start(t); s.stop(t + dur + 0.05);
    }
    function coinSpin(t, dur, vol) {          // "wiiiing" koin berputar
        const c = ctx(); if (!c) return;
        const g = c.createGain(), am = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
        [2093, 3136].forEach((f, i) => {
            const o = c.createOscillator(), og = c.createGain();
            o.type = "sine"; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.82, t + dur);
            og.gain.value = i ? 0.4 : 1; o.connect(og); og.connect(am); o.start(t); o.stop(t + dur + 0.05);
        });
        am.gain.value = 0.5; lg.gain.value = 0.5;
        lfo.frequency.setValueAtTime(7, t); lfo.frequency.linearRampToValueAtTime(22, t + dur * 0.55); lfo.frequency.linearRampToValueAtTime(9, t + dur);
        lfo.connect(lg); lg.connect(am.gain);
        env(g, t, 0.05, dur, vol);
        am.connect(g); g.connect(c.destination); lfo.start(t); lfo.stop(t + dur + 0.05);
    }

    return {
        unlock() { ctx(); },
        // koin dilempar: "ting" -> berputar -> jatuh "ting-ting" -> berhenti
        coinToss() {
            const t = T(); if (t === null) return;
            tone("sine", 3000, 2500, t, 0.16, 0.12);
            whoosh(t, 0.35, 0.05, 600, 1800);
            coinSpin(t + 0.05, 1.2, 0.06);
            tone("sine", 2600, 2100, t + 1.23, 0.2, 0.13);
            tone("sine", 180, 90, t + 1.23, 0.09, 0.14);
            tone("sine", 3000, 2500, t + 1.37, 0.14, 0.08);
            tone("sine", 3200, 2800, t + 1.47, 0.1, 0.05);
        },
        // kartu dibalik: desir + ketukan lembut
        cardFlip() {
            const t = T(); if (t === null) return;
            whoosh(t, 0.4, 0.15, 700, 3200);
            tone("sine", 420, 260, t + 0.3, 0.08, 0.09);
        },
        // ketik angka di keypad
        key(d) {
            const t = T(); if (t === null) return;
            const f = 520 + (parseInt(d, 10) || 0) * 38;
            tone("sine", f, f * 0.75, t, 0.09, 0.16);
            tone("triangle", f * 2, f * 1.6, t, 0.04, 0.05);
        },
        // password salah / benar
        wrong() {
            const t = T(); if (t === null) return;
            tone("square", 230, 150, t, 0.16, 0.1, 900);
            tone("square", 200, 120, t + 0.17, 0.2, 0.1, 900);
        },
        right() {
            const t = T(); if (t === null) return;
            [659, 784, 988, 1319].forEach((f, i) => tone("triangle", f, f * 1.01, t + i * 0.09, 0.25, 0.15));
        },
        // kucing loncat (jawaban benar): 3x boing + meong senang
        catHappy() {
            const t = T(); if (t === null) return;
            [0, 0.55, 1.1].forEach(d => { tone("sine", 230, 620, t + d, 0.2, 0.22); tone("sine", 620, 420, t + d + 0.14, 0.12, 0.08); });
            meow(t + 0.25, 1.15, 0.2);
            meow(t + 1.2, 1.3, 0.18);
        },
        // kucing marah (jawaban salah): grrr + sssh + meong rendah
        catAngry() {
            const t = T(); if (t === null) return;
            growl(t, 0.9, 0.3);
            hiss(t + 0.05, 0.55, 0.12);
            meow(t + 0.9, 0.62, 0.2);
        },
        // dare
        ribbit(src) {
            if (src) { new Audio(src).play().catch(() => {}); return; }
            const t = T(); if (t === null) return;
            tone("sawtooth", 190, 380, t, 0.1, 0.22, 900);
            tone("sawtooth", 230, 460, t + 0.11, 0.11, 0.22, 900);
            tone("sine", 700, 1100, t + 0.02, 0.12, 0.08);
        },
        cheer() {
            const t = T(); if (t === null) return;
            [523, 659, 784, 1047].forEach((f, i) => tone("triangle", f, f * 1.01, t + i * 0.11, 0.3, 0.18));
        }
    };
})();

// ===== PASSWORD PAGE =====
(function () {
    const CODE = "0831"; // bulan + tanggal jadian
    const card = document.querySelector(".pw-card");
    const box = document.querySelector(".pins");
    const pins = [...document.querySelectorAll(".pin")];
    let val = "", locked = false;

    function render() { pins.forEach((p, i) => p.classList.toggle("on", i < val.length)); }

    function press(d) {
        if (locked || !card.classList.contains("show") || val.length >= 4) return;
        val += d; render(); SFX.key(d);
        if (val.length === 4) { locked = true; setTimeout(check, 250); }
    }

    function check() {
        if (val === CODE) {
            SFX.right();
            card.classList.add("happy");
            setTimeout(() => {
                card.classList.add("leave");
                // nanti halaman berikutnya (truth or dare) dengarkan event ini
                setTimeout(() => document.dispatchEvent(new CustomEvent("password:correct")), 700);
            }, 800);
        } else {
            SFX.wrong();
            box.classList.add("bad");
            card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
            setTimeout(() => { val = ""; render(); box.classList.remove("bad"); locked = false; }, 550);
        }
    }

    document.querySelectorAll(".key").forEach(k => k.addEventListener("click", () => press(k.dataset.k)));
    document.addEventListener("keydown", e => { if (/^[0-9]$/.test(e.key)) press(e.key); });
    document.addEventListener("loading:done", () => {
        const page = document.getElementById("password-page");
        void page.offsetWidth;
        page.classList.add("show");
        card.classList.add("show");
    });
})();
