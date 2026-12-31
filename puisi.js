// ===== PUISI (video dalam bingkai scrapbook) =====
// Dipencet dari kartu "Puisi" di menu. Video diputar di dalam bingkai, dengan hiasan di sekelilingnya (tidak full layar).
// Pencet video untuk putar/jeda (suara aktif). Saat video diputar, musik latar otomatis dihentikan.
// Tombol ✕ kembali ke menu.
(function () {
    const SRC = "videos/puisi_teduh_senja (1).mp4";     // taruh file video di folder videos/
    const TITLE = "puisi untukmu ♡";

    const HEART = '<svg viewBox="0 0 24 24"><path d="M12 21 C4 14 2 10 4.5 6.5 C7 3.5 10.5 4.5 12 7.5 C13.5 4.5 17 3.5 19.5 6.5 C22 10 20 14 12 21Z"/></svg>';
    const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2 L14.6 9 L22 9.3 L16.2 13.9 L18.3 21 L12 17 L5.7 21 L7.8 13.9 L2 9.3 L9.4 9 Z"/></svg>';

    const css = document.createElement("style");
    css.textContent = `
#pz-root { position: fixed; inset: 0; z-index: 250; display: none; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.5s ease;
  background: linear-gradient(180deg, #f78fb9, #fbb0d1); font-family: Quicksand, sans-serif; overflow: hidden; }
#pz-root.on { display: flex; }
#pz-root.vis { opacity: 1; }
#menu-page.away { display: none !important; }
.pz-x { position: absolute; right: 12px; top: 12px; z-index: 5; width: 38px; height: 38px; border-radius: 50%; border: 0; background: rgba(255,255,255,.95);
  color: #c4568f; font: 700 20px/1 Quicksand, sans-serif; cursor: pointer; box-shadow: 0 3px 10px rgba(180,60,110,.3); }
.pz-deco { position: absolute; pointer-events: none; }
.pz-deco svg { width: 100%; height: 100%; display: block; }
.pz-tape { position: absolute; width: 70px; height: 20px; background: rgba(244,163,188,.85); pointer-events: none; }
.pz-title { position: absolute; top: 58px; left: 50%; transform: translateX(-50%) rotate(-2deg); white-space: nowrap; padding: 8px 20px; background: #fff7fb;
  color: #c4568f; font: 800 20px Sniglet, Quicksand, sans-serif; box-shadow: 0 4px 12px rgba(180,60,110,.2); }
.pz-frame { position: relative; margin-top: 30px; padding: 12px 12px 26px; background: #fff; border-radius: 18px; box-shadow: 0 14px 34px rgba(150,40,90,.35);
  transform: rotate(-1.5deg); }
.pz-vid { position: relative; height: min(60vh, 540px); aspect-ratio: 9 / 16; border-radius: 10px; overflow: hidden; background: #000; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.pz-vid video { width: 100%; height: 100%; object-fit: cover; display: block; }
.pz-play { position: absolute; inset: 0; display: grid; place-items: center; background: rgba(40,10,30,.22); transition: opacity .3s; }
.pz-play span { width: 66px; height: 66px; border-radius: 50%; background: rgba(255,255,255,.92); display: grid; place-items: center; color: #d6457f; box-shadow: 0 6px 18px rgba(0,0,0,.25); }
.pz-play svg { width: 28px; height: 28px; fill: currentColor; }
.pz-play.hide { opacity: 0; pointer-events: none; }
.pz-cap { position: absolute; left: 0; right: 0; bottom: 6px; text-align: center; font: 700 15px Caveat, cursive; color: #c4568f; }
.pz-heart { color: #ff7fae; } .pz-heart svg { fill: currentColor; }
.pz-star { color: #ffd35a; } .pz-star svg { fill: currentColor; }`;
    document.head.appendChild(css);

    const root = document.createElement("div");
    root.id = "pz-root";
    root.innerHTML =
        '<button class="pz-x" type="button" aria-label="tutup">✕</button>' +
        '<span class="pz-deco pz-heart" style="left:8%;top:14%;width:34px;height:34px;transform:rotate(-12deg)">' + HEART + '</span>' +
        '<span class="pz-deco pz-heart" style="right:9%;top:24%;width:24px;height:24px;transform:rotate(10deg)">' + HEART + '</span>' +
        '<span class="pz-deco pz-star" style="left:12%;bottom:18%;width:26px;height:26px">' + STAR + '</span>' +
        '<span class="pz-deco pz-star" style="right:10%;bottom:14%;width:32px;height:32px">' + STAR + '</span>' +
        '<span class="pz-deco pz-heart" style="right:14%;bottom:30%;width:22px;height:22px;transform:rotate(14deg)">' + HEART + '</span>' +
        '<span class="pz-tape" style="left:calc(50% - 150px);top:calc(50% - 300px);transform:rotate(-30deg)"></span>' +
        '<span class="pz-tape" style="right:calc(50% - 150px);bottom:calc(50% - 280px);transform:rotate(25deg)"></span>' +
        '<div class="pz-title">' + TITLE + '</div>' +
        '<div class="pz-frame">' +
            '<div class="pz-vid">' +
                '<video playsinline preload="auto" src="' + SRC + '"></video>' +
                '<div class="pz-play"><span><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></div>' +
            '</div>' +
            '<div class="pz-cap">dengarkan pelan-pelan ♡</div>' +
        '</div>';
    document.body.appendChild(root);

    const vid = root.querySelector("video");
    const vbox = root.querySelector(".pz-vid");
    const play = root.querySelector(".pz-play");
    const icon = play.querySelector("svg path");

    // hentikan musik latar (dari music.js) selama video diputar
    function stopMusic() {
        if (window.MUSIC && MUSIC.isPlaying && MUSIC.isPlaying()) MUSIC.pause();
    }

    function show() {
        play.classList.remove("hide");
        icon.setAttribute("d", vid.paused ? "M8 5v14l11-7z" : "M6 5h4v14H6zM14 5h4v14h-4z");
    }
    vbox.addEventListener("click", () => {
        if (vid.paused) {
            vid.muted = false;
            vid.play().catch(() => {});
            play.classList.add("hide");
        } else {
            vid.pause();
        }
        show();
    });
    vid.addEventListener("play", () => { stopMusic(); play.classList.add("hide"); });
    vid.addEventListener("pause", show);
    vid.addEventListener("ended", () => { vid.currentTime = 0; show(); });

    function open() {
        const menu = document.getElementById("menu-page");
        if (menu) menu.classList.add("away");
        root.classList.add("on");
        void root.offsetWidth;
        root.classList.add("vis");
        vid.currentTime = 0;
        play.classList.remove("hide");
        show();
    }

    function close() {
        vid.pause();
        root.classList.remove("vis");
        setTimeout(() => {
            root.classList.remove("on");
            const menu = document.getElementById("menu-page");
            if (menu) menu.classList.remove("away");
            document.dispatchEvent(new CustomEvent("puisi:closed"));
        }, 500);
    }

    root.querySelector(".pz-x").addEventListener("click", close);
    document.addEventListener("menu:select", e => { if (e.detail && e.detail.id === "puisi") open(); });
})();