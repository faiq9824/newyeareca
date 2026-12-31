
(function () {
    // Mencegah script terpasang lebih dari sekali
    if (window.__suratInitialized) return;
    window.__suratInitialized = true;

    const LETTER = {
        title: "untuk ecaaa ♡",
        paragraphs: [
            "ecaa,",

            "nggak terasa yaa, kita udah bersama sampai tahun 2027, rasanya masih sama seperti kemarin, ketika semuanya dimulai, ketika kita perlahan saling mengenal, bercanda bareng, saling tertawa, dan akhirnya memutuskan untuk berjalan bersama. dipikir-pikir banyak juga yaa hal yang udah kita lewati selama 1 semester ini. ada tawa, cerita, hari-hari menyenangkan, bahkan pertengkaran dan kesalahpahaman yang tak sesuai dengan keinginan kita.",

            "aku ingin berterimakasih sebanyak-banyaknya karena telah menjadi bagian dari tahun ini. terimakasih telah hadir, mewarnai hariku, dan memberi diriku alasan untuk menanti-nanti pergi ke sekolah. mungkin aku bukan orang yang dapat memberimu hal-hal yang istimewa. terkadang, aku juga masih kesulitan memahamimu, menyatakan perasaanku, menghargaimu atau membahagiakanmu. tapi percayalah, aku selalu ingin belajar untuk lebih baik dalam mecintaimu.",

            "aku tahu hubungan bukanlah sekedar hari-hari yang bahagia. tapi ada kalanya ketika hubungan saling berbeda pendapat, saling kecewa, atau suatu kondisi tidak mengizinkan mereka. aku berharap ketika hal-hal seperti itu datang, kita diberikan keberanian untuk berbicara, mengungkapkan perasaan, saling mendengarkan, meminta maaf, dan memperbaiki apa yang perlu diperbaiki yaa.",

            "ecaa, aku juga ingin kamu tahu bahwa hadirmu tak pernah menjadi sesuatu yang biasa bagiku, bahkan dari hal-hal kecil. ada banyak kenangan yang kusimpan baik-baik, percakapan ga penting, candaan, sw mu diam-diam ketika aku malu memintanya langsung, hingga ucapan selamat malam darimu yang sampai kujadikan alarm. mungkin itu semua terlihat sederhana, tetapi hal-hal kecil seperti itulah yang membuat perjalanan ini terasa berharga.",

            "aku juga berharap kita masih bisa menciptakan banyak kenangan baru. mendengarkan cerita satu sama lain, tertawa bersama, pacaran di sekolah bersama, eskul bersama, menghabiskan waktu bersama, mengambil lebih banyak foto dan mencoba hal-hal baru. cukup dengan menghabiskan waktu bersamamu saja sudah menjadi hal yang sangat berharga bagiku.",

            "terakhir, terima kasih sudah memilihku menjadi bagian dari hidupmu setengah tahun ini. aku mungkin belum bisa menjadi seseorang yang memiliki segalanya, tetapi aku ingin terus berusaha memberikan apa yang bisa kuberikan. aku tidak ingin hanya mencintaimu ketika semuanya terasa mudah. aku ingin tetap belajar memahami dan menghargaimu, bahkan ketika keadaan tidak seperti yang kita harapkan.",

            "selamat tinggal, 2026. terima kasih sudah mempertemukanku dengan seseorang yang begitu berarti.",

            "ecaa, aku bersyukur pernah menemukanmu di antara begitu banyak kemungkinan. semoga masih ada banyak tahun yang bisa kita rayakan bersama.",

            "i love you 3000x"
        ],
        signature: "Faiq ♡"
    };

    const BACK_LABEL = "kembali ke menu ♡";

    const css = document.createElement("style");
    css.textContent = `
    #menu-page.away { display:none !important; }

    #sr-root {
        position:fixed; inset:0; z-index:210;
        display:none; align-items:center; justify-content:center;
        opacity:0; transition:opacity .4s ease;
        font-family:Quicksand,sans-serif;
    }
    #sr-root.on { display:flex; }
    #sr-root.vis { opacity:1; }

    .sr-stage {
        position:relative; width:300px; height:300px;
        max-width:92vw; margin-top:-30px;
        cursor:pointer; perspective:800px;
    }
    .sr-stage.pop {
        animation:sr-pop .7s cubic-bezier(.2,.9,.3,1.3) both;
    }
    @keyframes sr-pop {
        from { transform:scale(.3) rotate(-8deg); opacity:0; }
        to { transform:none; opacity:1; }
    }

    .sr-env {
        position:absolute; left:20px; bottom:20px;
        width:260px; height:180px;
        transform-origin:50% 100%;
        transition:opacity .3s ease;
    }
    .sr-env.idle { animation:sr-wig 2.5s ease-in-out infinite; }
    .sr-env.gone { opacity:0; pointer-events:none; }

    @keyframes sr-wig {
        0%,100% { transform:none; }
        4% { transform:rotate(-7deg) translateY(-4px); }
        8% { transform:rotate(6deg); }
        12% { transform:rotate(-5deg); }
        16% { transform:rotate(3deg); }
        20% { transform:none; }
    }

    .sr-back-p {
        position:absolute; inset:0; z-index:1;
        border-radius:14px;
        background:linear-gradient(160deg,#ffd6e2,#ff9db5);
        border:3px solid #d8688a;
        box-shadow:0 10px 24px rgba(180,60,110,.35);
    }
    .sr-clip {
        position:absolute; left:0; right:0;
        top:-130px; bottom:0; overflow:hidden; z-index:2;
    }
    .sr-sheet {
        position:absolute; left:22px; top:240px;
        width:216px; height:200px;
        box-sizing:border-box; padding:18px 16px;
        border-radius:6px; background:#fffdf8;
        background-image:repeating-linear-gradient(
            transparent 0 23px,
            rgba(240,150,180,.25) 23px 24px
        );
        transform:translateY(0);
        transition:transform .9s cubic-bezier(.2,.8,.2,1);
    }
    .sr-sheet.peek { transform:translateY(-180px); }
    .sr-sheet .sh-t {
        margin:0 0 8px;
        font:800 17px Sniglet,Quicksand,sans-serif;
        color:#c4568f;
    }
    .sr-sheet .sh-l {
        display:block; height:6px;
        border-radius:3px; background:#f3c4d4;
        margin:10px 0;
    }

    .sr-front {
        position:absolute; inset:0; z-index:3;
        border-radius:14px;
        background:linear-gradient(170deg,#ffc9d9,#ff9db5);
        clip-path:polygon(0 36%,50% 62%,100% 36%,100% 100%,0 100%);
    }
    .sr-flap {
        position:absolute; left:0; right:0; top:0;
        height:70%; z-index:4;
        transform-origin:50% 0;
        transition:transform .7s cubic-bezier(.4,.1,.3,1);
        background:linear-gradient(180deg,#ffb8cb,#ffa3bd);
        clip-path:polygon(0 0,100% 0,50% 100%);
    }
    .sr-flap.open { transform:rotateX(180deg); z-index:0; }

    .sr-seal {
        position:absolute; left:50%; top:58px;
        width:40px; height:40px; margin-left:-20px;
        z-index:5; border-radius:50%;
        display:grid; place-items:center;
        color:#fff; font-size:18px;
        background:radial-gradient(circle at 35% 30%,#ff7a96,#d62c4f 60%,#a81734);
        box-shadow:0 3px 8px rgba(120,20,40,.4);
        transition:opacity .3s;
        animation:sr-beat 1.4s ease-in-out infinite;
    }
    @keyframes sr-beat {
        0%,100% { transform:scale(1); }
        50% { transform:scale(1.1); }
    }

    .sr-hint {
        position:absolute; left:0; right:0; bottom:-44px;
        text-align:center;
        font:700 16px Quicksand,sans-serif;
        color:#fff; text-shadow:0 1px 6px rgba(214,90,150,.6);
        transition:opacity .3s;
    }
    .sr-x,.sr-x2 {
        position:absolute; right:12px; top:12px;
        width:38px; height:38px;
        border-radius:50%; border:0;
        background:rgba(255,255,255,.95);
        color:#c4568f; font:700 20px/1 Quicksand,sans-serif;
        cursor:pointer; z-index:5;
    }

    #sr-full {
        position:fixed; inset:0; z-index:230;
        display:none; overflow-y:auto;
        -webkit-overflow-scrolling:touch;
        background-color:#fffdf8;
        background-image:repeating-linear-gradient(
            transparent 0 31px,
            rgba(240,150,180,.22) 31px 32px
        );
    }
    #sr-full.on { display:block; }
    #sr-full.grow { animation:sr-grow .8s cubic-bezier(.2,.8,.2,1) both; }
    #sr-full.shrink { animation:sr-shrink .6s ease-in both; }

    @keyframes sr-grow {
        from { transform:translateY(38vh) scale(.25); opacity:0; border-radius:40px; }
        to { transform:none; opacity:1; }
    }
    @keyframes sr-shrink {
        from { transform:none; opacity:1; }
        to { transform:translateY(38vh) scale(.25); opacity:0; }
    }

    .sr-doc {
        box-sizing:border-box; max-width:520px;
        min-height:100%; margin:0 auto;
        padding:76px 26px 120px;
    }
    .sr-doc > * { animation:sr-fade .6s ease both; }
    .sr-doc h2 {
        margin:0 0 26px;
        font:800 26px/32px Sniglet,Quicksand,sans-serif;
        color:#c4568f; animation-delay:.5s;
    }
    .sr-doc p {
        margin:0 0 32px;
        font:600 17px/32px Quicksand,sans-serif;
        color:#7a3f5e;
        letter-spacing:.2px; word-spacing:2px;
    }
    .sr-doc .sr-sig {
        margin-top:36px; line-height:32px;
        text-align:right;
        font:700 24px Caveat,cursive;
        color:#c4568f;
    }
    @keyframes sr-fade {
        from { opacity:0; transform:translateY(8px); }
        to { opacity:1; transform:none; }
    }

    .sr-x2 {
        position:fixed; right:14px; top:14px;
        box-shadow:0 3px 10px rgba(180,60,110,.25);
    }
    .sr-back {
        position:fixed; left:50%; bottom:24px;
        transform:translateX(-50%); z-index:5;
        padding:11px 26px; border-radius:999px;
        border:2.5px solid #f1b9d3;
        background:rgba(255,255,255,.96);
        color:#c4568f;
        font:700 16px Quicksand,sans-serif;
        cursor:pointer;
        box-shadow:0 6px 16px rgba(226,120,165,.3);
    }
    `;

    document.head.appendChild(css);

    const root = document.createElement("div");
    root.id = "sr-root";
    root.innerHTML = `
        <button class="sr-x" type="button" aria-label="tutup surat">✕</button>
        <div class="sr-stage" id="sr-stage">
            <div class="sr-env idle" id="sr-env">
                <div class="sr-back-p"></div>
                <div class="sr-clip">
                    <div class="sr-sheet" id="sr-sheet">
                        <p class="sh-t"></p>
                        <i class="sh-l"></i>
                        <i class="sh-l"></i>
                        <i class="sh-l" style="width:60%"></i>
                    </div>
                </div>
                <div class="sr-front"></div>
                <div class="sr-flap" id="sr-flap"></div>
                <div class="sr-seal" id="sr-seal">♥</div>
            </div>
            <div class="sr-hint" id="sr-hint">pencet amplopnya ♡</div>
        </div>
    `;
    document.body.appendChild(root);

    root.querySelector(".sh-t").textContent = LETTER.title;

    const full = document.createElement("div");
    full.id = "sr-full";

    const article = document.createElement("article");
    article.className = "sr-doc";

    const heading = document.createElement("h2");
    heading.textContent = LETTER.title;
    article.appendChild(heading);

    LETTER.paragraphs.forEach(text => {
        const p = document.createElement("p");
        p.textContent = text;
        article.appendChild(p);
    });

    const signature = document.createElement("p");
    signature.className = "sr-sig";
    signature.textContent = LETTER.signature;
    article.appendChild(signature);

    const closeButton = document.createElement("button");
    closeButton.className = "sr-x2";
    closeButton.textContent = "✕";
    closeButton.type = "button";

    const backButton = document.createElement("button");
    backButton.className = "sr-back";
    backButton.textContent = BACK_LABEL;
    backButton.type = "button";

    full.append(article, closeButton, backButton);
    document.body.appendChild(full);

    const stage = root.querySelector("#sr-stage");
    const env = root.querySelector("#sr-env");
    const flap = root.querySelector("#sr-flap");
    const sheet = root.querySelector("#sr-sheet");
    const seal = root.querySelector("#sr-seal");
    const hint = root.querySelector("#sr-hint");

    let st = 0;
    let busy = false;
    let closeTimer = [];

    const sfx = () => {
        if (window.SFX && window.SFX.cardFlip) {
            window.SFX.cardFlip();
        }
    };

    function openFlap() {
        busy = true;
        st = 1;

        env.classList.remove("idle");
        flap.classList.add("open");
        sheet.classList.add("peek");
        seal.style.opacity = 0;
        hint.textContent = "pencet lagi ♡";

        sfx();

        setTimeout(() => {
            busy = false;
        }, 900);
    }

    function showFull() {
        busy = true;
        st = 2;

        env.classList.add("gone");
        hint.style.opacity = 0;

        full.className = "on grow";
        full.scrollTop = 0;

        sfx();

        setTimeout(() => {
            full.classList.remove("grow");
            busy = false;
        }, 850);
    }

    stage.addEventListener("click", () => {
        if (busy) return;

        if (st === 0) openFlap();
        else if (st === 1) showFull();
    });

    function close() {
        if (busy) return;

        busy = true;

        if (st === 2) {
            full.className = "on shrink";

            setTimeout(() => {
                full.className = "";
                full.scrollTop = 0;
                env.classList.remove("gone");
            }, 600);
        }

        setTimeout(() => {
            sheet.classList.remove("peek");
            flap.classList.remove("open");
            seal.style.opacity = 1;
            hint.style.opacity = 1;
            hint.textContent = "pencet amplopnya ♡";
            sfx();
        }, 650);

        setTimeout(() => {
            root.classList.remove("vis");
        }, 1500);

        setTimeout(() => {
            root.classList.remove("on");
            st = 0;
            busy = false;

            const menu = document.getElementById("menu-page");
            if (menu) menu.classList.remove("away");

            document.dispatchEvent(new CustomEvent("letter:closed"));
        }, 1900);
    }

    root.querySelector(".sr-x").addEventListener("click", close);
    closeButton.addEventListener("click", close);
    backButton.addEventListener("click", close);

    function open() {
        if (busy || root.classList.contains("on")) return;

        const menu = document.getElementById("menu-page");

        if (!menu) {
            console.error("Elemen #menu-page tidak ditemukan.");
            return;
        }

        busy = true;
        st = 0;

        menu.classList.add("away");

        env.className = "sr-env idle";
        flap.className = "sr-flap";
        sheet.className = "sr-sheet";
        seal.style.opacity = 1;
        hint.textContent = "pencet amplopnya ♡";
        hint.style.opacity = 1;

        stage.classList.remove("pop");
        void stage.offsetWidth;
        stage.classList.add("pop");

        root.classList.add("on");
        void root.offsetWidth;
        root.classList.add("vis");

        setTimeout(() => {
            busy = false;
        }, 800);
    }
      // overlay surat harus di atas mini player (z 250) supaya amplop bisa dipencet
    const zFix = document.createElement("style");
    zFix.textContent = `#sr-root { z-index: 260; } #sr-full { z-index: 270; }`;
    document.head.appendChild(zFix);

    document.addEventListener("menu:select", e => {
        if (e.detail && e.detail.id === "surat") {
            open();
        }
    });

})();
