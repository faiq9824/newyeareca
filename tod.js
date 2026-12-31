// ===== TRUTH OR DARE + HALAMAN PERTANYAAN =====
(function () {
    // kedua kartu menuju halaman yang sama, hanya instruksinya yang beda.
    // ok:true = jawaban benar (lanjut ke halaman berikutnya), ok:false = kucing marah.
    const QUIZ = {
        truth: {
            prompt: "siapa orang yang paling kamu sukai di SMANSAKU?",
            options: [
                { t: "Faiq", ok: true },
                { t: "balik ke a", ok: true },
                { t: "balik ke b", ok: true },
                { t: "raisa", ok: false }
            ]
        },
        dare: {
            prompt: "tangkap semua katak yang berkeliaran di sini, ada 10 ekor!",
            options: [{ t: "oke, aku mulai ♡", ok: true, start: "frogs" }]
        }
    };
    const TOTAL_FROGS = 10;
    const FROG_SOUND_SRC = ""; // isi mis. "sounds/katak.mp3" kalau mau pakai suara sendiri; kosong = suara buatan
    const TEASE = { truth: "ada pertanyaan buat kamu ♡", dare: "ada tantangan buat kamu ♡" };

    const page = document.getElementById("tod-page");
    const cardsBox = page.querySelector(".tod-cards");
    const cards = { truth: page.querySelector(".tod-truth"), dare: page.querySelector(".tod-dare") };
    const coin = document.getElementById("coin");
    const fly = coin.querySelector(".coin-fly");
    const body = coin.querySelector(".coin-body");
    const shadow = coin.querySelector(".coin-shadow");
    const hint = document.getElementById("tod-hint");
    const HINT = "pencet koinnya dulu yaa ♡";
    let busy = false, deg = 0, ready = false, picked = null;

    // ---------- 1. setelah password benar ----------
    document.addEventListener("password:correct", () => {
        const pw = document.getElementById("password-page");
        if (pw) pw.hidden = true;
        page.hidden = false;
        hint.textContent = HINT; hint.classList.add("pulse");
        void page.offsetWidth;
        page.classList.add("show");
    });

    // ---------- 2. lempar koin ----------
    coin.addEventListener("click", toss);

    function toss() {
        if (busy) return;
        busy = true; coin.classList.add("busy");
        SFX.coinToss();
        hint.classList.remove("pulse"); hint.textContent = "";

        const result = Math.random() < 0.5 ? "truth" : "dare";
        const target = result === "truth" ? 0 : 180;
        const start = deg;
        const end = start + (4 + Math.floor(Math.random() * 3)) * 360 + (((target - start) % 360) + 360) % 360;

        fly.animate([
            { transform: "translateY(0) scale(1)", easing: "cubic-bezier(.2,.7,.4,1)" },
            { transform: "translateY(-190px) scale(1.5)", offset: 0.42, easing: "cubic-bezier(.6,0,.8,.4)" },
            { transform: "translateY(0) scale(1)", offset: 0.82, easing: "ease-out" },
            { transform: "translateY(-12px) scale(1.03)", offset: 0.91, easing: "ease-in" },
            { transform: "translateY(0) scale(1)" }
        ], { duration: 1500 });
        shadow.animate([
            { transform: "scale(1)", opacity: 1 },
            { transform: "scale(.45)", opacity: 0.3, offset: 0.42 },
            { transform: "scale(1)", opacity: 1, offset: 0.82 },
            { transform: "scale(1)", opacity: 1 }
        ], { duration: 1500 });
        const spin = body.animate(
            [{ transform: `rotateX(${start}deg)` }, { transform: `rotateX(${end}deg)` }],
            { duration: 1350, easing: "cubic-bezier(.2,.6,.3,1)", fill: "forwards" }
        );
        spin.onfinish = () => { body.style.transform = `rotateX(${end}deg)`; spin.cancel(); deg = end; };

        setTimeout(() => reveal(result), 1700);
    }

    // ---------- 3. kartu terpilih membalik ----------
    function reveal(type) {
        const card = cards[type], other = cards[type === "truth" ? "dare" : "truth"];
        card.querySelector(".tod-text").textContent = TEASE[type];
        const cr = cardsBox.getBoundingClientRect(), r = card.getBoundingClientRect();
        card.style.setProperty("--dx", (cr.left + cr.width / 2 - (r.left + r.width / 2)) + "px");
        picked = type;
        other.classList.add("dim");
        card.classList.add("chosen");
        hint.textContent = "kamu dapat " + type.toUpperCase() + " ♡";
        setTimeout(() => { card.classList.add("flipped"); SFX.cardFlip(); }, 600);
        setTimeout(() => {
            card.classList.add("tappable");
            hint.textContent = "pencet kartunya yaa ♡"; hint.classList.add("pulse");
            ready = true;
        }, 1700);
    }

    // ---------- 4. pencet kartu -> halaman pertanyaan ----------
    Object.values(cards).forEach(c => c.addEventListener("click", () => {
        if (!ready) return;
        ready = false;
        document.dispatchEvent(new CustomEvent("tod:revealed", { detail: { type: picked } }));
        page.classList.remove("show");
        setTimeout(() => { page.hidden = true; openQuiz(picked); }, 900);
    }));

    function openQuiz(type) {
        const q = QUIZ[type];
        const quiz = document.getElementById("quiz-page");
        const cat = quiz.querySelector(".qcat");
        const opts = document.getElementById("quiz-opts");
        const tag = document.getElementById("quiz-type");
        tag.textContent = type === "truth" ? "TRUTH" : "DARE";
        tag.className = "quiz-type " + type;
        document.getElementById("quiz-q").textContent = q.prompt;
        opts.innerHTML = "";
        let locked = false;

        q.options.forEach((o, i) => {
            const b = document.createElement("button");
            b.type = "button"; b.className = "opt";
            b.innerHTML = (q.options.length > 1 ? '<span class="ltr">' + "ABCD"[i] + "</span>" : "") + "<span></span>";
            if (q.options.length === 1) b.classList.add("single");
            b.lastChild.textContent = o.t;
            b.addEventListener("click", () => {
                if (locked) return;
                locked = true;
                if (o.start === "frogs") {
                    audio();
                    quiz.classList.remove("show");
                    setTimeout(() => { quiz.hidden = true; startFrogs(); }, 900);
                    return;
                }
                if (o.ok) {
                    b.classList.add("ok"); cat.classList.add("happy"); SFX.catHappy();
                    setTimeout(() => {
                        quiz.classList.remove("show");
                        // nanti halaman berikutnya dengarkan event ini
                        setTimeout(() => { quiz.hidden = true; document.dispatchEvent(new CustomEvent("quiz:passed", { detail: { type } })); }, 900);
                    }, 1900);
                } else {
                    b.classList.add("bad"); cat.classList.add("angry"); SFX.catAngry();
                    setTimeout(() => { cat.classList.remove("angry"); b.classList.remove("bad"); locked = false; }, 2000);
                }
            });
            opts.appendChild(b);
        });

        quiz.hidden = false;
        void quiz.offsetWidth;
        quiz.classList.add("show");
    }

    // ---------- DARE: tangkap katak ----------
    const SFX = window.SFX;
    const audio = () => SFX.unlock();
    const ribbit = () => SFX.ribbit(FROG_SOUND_SRC);
    const cheer = () => SFX.cheer();

    const FROG_SVG = '<svg viewBox="0 0 48 44" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke="#3f9a58" stroke-width="2.4" stroke-linejoin="round">' +
        '<ellipse cx="12" cy="38" rx="7" ry="4" fill="#6fcb7c"/><ellipse cx="36" cy="38" rx="7" ry="4" fill="#6fcb7c"/>' +
        '<ellipse cx="24" cy="28" rx="16" ry="11.5" fill="#86d98f"/><circle cx="14" cy="15" r="7" fill="#86d98f"/><circle cx="34" cy="15" r="7" fill="#86d98f"/></g>' +
        '<ellipse cx="24" cy="32" rx="9" ry="6" fill="#c6f0cb"/><circle cx="14" cy="15" r="4.3" fill="#fff"/><circle cx="34" cy="15" r="4.3" fill="#fff"/>' +
        '<circle cx="15" cy="15.6" r="2.3" fill="#1d1d1d"/><circle cx="35" cy="15.6" r="2.3" fill="#1d1d1d"/>' +
        '<ellipse cx="10" cy="30" rx="3" ry="2" fill="#ffb3c6" opacity=".8"/><ellipse cx="38" cy="30" rx="3" ry="2" fill="#ffb3c6" opacity=".8"/>' +
        '<path d="M19 30 Q24 35 29 30" fill="none" stroke="#2f6e43" stroke-width="1.8" stroke-linecap="round"/></svg>';

    function startFrogs() {
        const layer = document.getElementById("frog-layer");
        const label = document.getElementById("frog-count");
        let caught = 0;
        label.textContent = "katak 0/" + TOTAL_FROGS;
        layer.hidden = false;
        const rand = (a, b) => a + Math.random() * (b - a);
        const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

        for (let i = 0; i < TOTAL_FROGS; i++) {
            const f = document.createElement("button");
            f.type = "button"; f.className = "frog"; f.setAttribute("aria-label", "katak");
            f.innerHTML = '<span class="frog-in">' + FROG_SVG + "</span>";
            const inner = f.firstChild;
            let x = rand(16, Math.max(40, innerWidth - 74)), y = rand(80, Math.max(120, innerHeight - 74)), timer, alive = true;
            f.style.transform = "translate(" + x + "px," + y + "px)";
            f.style.animationDelay = (i * 0.12) + "s";
            layer.appendChild(f);

            function hop() {
                if (!alive) return;
                const nx = clamp(x + rand(-130, 130), 10, innerWidth - 68), ny = clamp(y + rand(-130, 130), 70, innerHeight - 68);
                inner.style.setProperty("--flip", nx < x ? -1 : 1);
                inner.classList.remove("hopping"); void inner.offsetWidth; inner.classList.add("hopping");
                x = nx; y = ny;
                f.style.transform = "translate(" + x + "px," + y + "px)";
                timer = setTimeout(hop, 900 + Math.random() * 1400);
            }
            timer = setTimeout(hop, 400 + Math.random() * 1200);

            f.addEventListener("pointerdown", e => {
                e.preventDefault();
                if (!alive) return;
                alive = false; clearTimeout(timer);
                ribbit();
                f.classList.add("caught");
                setTimeout(() => f.remove(), 450);
                caught++;
                label.textContent = "katak " + caught + "/" + TOTAL_FROGS;
                if (caught === TOTAL_FROGS) setTimeout(showWin, 600);
            });
        }
    }

    function showWin() {
        document.getElementById("frog-layer").hidden = true;
        const win = document.getElementById("frog-win");
        win.hidden = false; void win.offsetWidth; win.classList.add("show");
        cheer();
        document.getElementById("frog-next").onclick = () => {
            win.classList.remove("show");
            // nanti halaman berikutnya dengarkan event ini
            setTimeout(() => { win.hidden = true; document.dispatchEvent(new CustomEvent("quiz:passed", { detail: { type: "dare" } })); }, 900);
        };
    }
})();
