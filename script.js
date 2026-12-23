
// =============================================
// SHOURYA.exe — UNIVERSAL WEBSITE SCRIPT
// =============================================


// =============================================
// 1. SCROLL REVEAL
// =============================================

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.13 });

    document.querySelectorAll(".reveal").forEach(el => {
        observer.observe(el);
    });
}


// =============================================
// 2. POINTER GLOW
// =============================================

const glow = document.querySelector(".cursor-glow");

if (glow) {
    window.addEventListener("pointermove", e => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    });
}


// =============================================
// 3. ANIMATED STARFIELD
// =============================================

const canvas = document.getElementById("stars");

if (canvas) {
    const ctx = canvas.getContext("2d");
    let stars = [];

    function resize() {
        canvas.width = innerWidth * devicePixelRatio;
        canvas.height = innerHeight * devicePixelRatio;

        ctx.setTransform(
            devicePixelRatio, 0, 0,
            devicePixelRatio, 0, 0
        );

        stars = Array.from({
            length: Math.min(120, Math.floor(innerWidth / 10))
        }, () => ({
            x: Math.random() * innerWidth,
            y: Math.random() * innerHeight,
            r: Math.random() * 1.4 + 0.2,
            a: Math.random(),
            s: Math.random() * 0.008 + 0.002
        }));
    }

    function draw() {
        ctx.clearRect(0, 0, innerWidth, innerHeight);

        stars.forEach(s => {
            s.a += s.s;

            if (s.a > 1 || s.a < 0.15) {
                s.s *= -1;
            }

            ctx.globalAlpha = s.a;
            ctx.fillStyle = "#d9b8ff";

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
    }

    addEventListener("resize", resize);
    resize();
    draw();
}


// =============================================
// 4. BIRTHDAY SURPRISE
// =============================================

const btn = document.getElementById("surpriseBtn");
const msg = document.getElementById("surpriseMessage");

if (btn && msg) {
    btn.addEventListener("click", () => {
        msg.classList.add("show");
        btn.textContent = "SURPRISE UNLOCKED ✨";

        for (let i = 0; i < 130; i++) {
            const p = document.createElement("i");

            p.className = "confetti";

            p.style.cssText = `
                position:fixed;
                z-index:40;
                left:${Math.random() * 100}vw;
                top:-15px;
                width:${5 + Math.random() * 7}px;
                height:${8 + Math.random() * 12}px;
                background:${["#c58cff","#aaffc8","#ffd68a","#fff"][i % 4]};
                pointer-events:none;
            `;

            document.body.appendChild(p);

            const dx = (Math.random() - 0.5) * 300;

            p.animate([
                { transform: "translate(0,0)", opacity: 1 },
                {
                    transform: `translate(${dx}px,${innerHeight + 100}px)`,
                    opacity: 0
                }
            ], {
                duration: 1800 + Math.random() * 1800,
                easing: "cubic-bezier(.1,.7,.2,1)"
            }).onfinish = () => p.remove();
        }
    });
}


// =============================================
// 5. UNIVERSAL CONTINUOUS MUSIC SYSTEM
// =============================================

(function () {

    const song = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");

    if (!song) return;

    const STORAGE_KEY = "shouryaAtrangiYaariTime";
    const PLAY_KEY = "shouryaAtrangiYaariPlaying";

    let savedTime = Number(localStorage.getItem(STORAGE_KEY)) || 0;

    let wasPlaying = localStorage.getItem(PLAY_KEY) === "true";

    let restored = false;

    song.volume = 0.7;

    function updateButton(playing) {
        if (!musicBtn) return;

        const span = musicBtn.querySelector("span");

        if (span) {
            span.textContent = playing
                ? "PAUSE OUR YAARI"
                : "PLAY OUR YAARI";
        }

        musicBtn.classList.toggle("playing", playing);
    }

    function restorePosition() {
        if (restored || !Number.isFinite(song.duration)) return;

        restored = true;

        if (savedTime > 0 && savedTime < song.duration) {
            song.currentTime = savedTime;
        }

        if (wasPlaying) {
            song.play().catch(() => {
                updateButton(false);
            });
        } else {
            updateButton(false);
        }
    }

    if (song.readyState >= 1) {
        restorePosition();
    } else {
        song.addEventListener("loadedmetadata", restorePosition, {
            once: true
        });
    }

    // Save playback position regularly
    song.addEventListener("timeupdate", () => {
        if (Number.isFinite(song.currentTime)) {
            localStorage.setItem(STORAGE_KEY, song.currentTime);
        }
    });

    // Save state before leaving
    function savePlayback() {
        localStorage.setItem(STORAGE_KEY, song.currentTime);
        localStorage.setItem(PLAY_KEY, String(!song.paused));
    }

    window.addEventListener("pagehide", savePlayback);

    // Also save when browser tab is closed or hidden
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") {
            savePlayback();
        }
    });

    // Play / pause button
    if (musicBtn) {
        musicBtn.addEventListener("click", async () => {

            if (song.paused) {
                try {
                    await song.play();

                    localStorage.setItem(PLAY_KEY, "true");
                    updateButton(true);

                } catch (error) {
                    console.log("Playback blocked:", error);
                }

            } else {
                song.pause();

                localStorage.setItem(PLAY_KEY, "false");
                updateButton(false);
            }

        });
    }

    song.addEventListener("play", () => {
        updateButton(true);
    });

    song.addEventListener("pause", () => {
        updateButton(false);
    });

})();


// =============================================
// 6. COUNTER ANIMATION
// =============================================

const counters = document.querySelectorAll(".count");

if (counters.length) {

    const countObs = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const el = entry.target;
                const target = Number(el.dataset.target);

                if (Number.isFinite(target)) {

                    let n = 0;
                    const step = Math.max(1, Math.ceil(target / 35));

                    const timer = setInterval(() => {

                        n = Math.min(target, n + step);
                        el.textContent = n;

                        if (n >= target) {
                            clearInterval(timer);
                        }

                    }, 35);
                }

                countObs.unobserve(el);
            }

        });

    });

    counters.forEach(c => countObs.observe(c));
}

// =============================================
// 7. UNIVERSAL BALLOON BLAST
// =============================================

document.addEventListener("click", event => {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    if (event.target.closest(
        "a, button, input, textarea, select, img, video, audio, .surprise-balloon"
    )) {
        return;
    }

    const colors = [
        "#ff4d6d",
        "#ffd166",
        "#06d6a0",
        "#4cc9f0",
        "#c77dff",
        "#ff85c1",
        "#ffffff"
    ];

    for (let i = 0; i < 9; i++) {

        const balloon = document.createElement("span");

        balloon.className = "surprise-balloon";

        balloon.style.left = event.clientX + "px";
        balloon.style.top = event.clientY + "px";

        balloon.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        balloon.style.setProperty(
            "--fly-x",
            (Math.random() * 300 - 150) + "px"
        );

        balloon.style.setProperty(
            "--fly-rotate",
            (Math.random() * 80 - 40) + "deg"
        );

        balloon.style.animationDelay =
            (Math.random() * 0.25) + "s";

        document.body.appendChild(balloon);

        setTimeout(() => balloon.remove(), 3500);
    }

});

// =============================================
// END OF SHOURYA.exe UNIVERSAL SCRIPT
// =============================================

// =============================================
// 8. MEMORY GALLERY
// =============================================

const mediaFiles = [];

const gallery = document.getElementById("media-gallery");
const mediaCount = document.getElementById("media-count");
const viewer = document.getElementById("media-viewer");
const viewerContent = document.getElementById("viewer-content");
const closeViewer = document.getElementById("close-viewer");

if (gallery && mediaCount && viewer && viewerContent && closeViewer) {

    mediaFiles.forEach((file, index) => {

        const item = document.createElement("div");
        item.className = "media-item";

        if (index % 5 === 0) item.classList.add("wide");

        if (index % 7 === 0 && index % 5 !== 0) {
            item.classList.add("tall");
        }

        if (file.type === "video") {

            const video = document.createElement("video");
            video.src = file.src;
            video.muted = true;
            video.preload = "metadata";

            item.appendChild(video);

            const label = document.createElement("span");
            label.className = "video-label";
            label.textContent = "▶ VIDEO";

            item.appendChild(label);

        } else {

            const img = document.createElement("img");
            img.src = file.src;
            img.alt = file.alt || "Shourya memory";
            img.loading = "lazy";

            item.appendChild(img);
        }

        item.addEventListener("click", () => openMedia(file));

        gallery.appendChild(item);
    });

    mediaCount.textContent = mediaFiles.length;

    function openMedia(file) {

        viewerContent.innerHTML = "";

        if (file.type === "video") {

            const video = document.createElement("video");
            video.src = file.src;
            video.controls = true;
            video.autoplay = true;
            video.playsInline = true;

            viewerContent.appendChild(video);

        } else {

            const img = document.createElement("img");
            img.src = file.src;
            img.alt = file.alt || "Shourya memory";

            viewerContent.appendChild(img);
        }

        viewer.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeMedia() {

        viewer.classList.remove("active");
        viewerContent.innerHTML = "";
        document.body.style.overflow = "";
    }

    closeViewer.addEventListener("click", closeMedia);

    viewer.addEventListener("click", event => {
        if (event.target === viewer) {
            closeMedia();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMedia();
        }
    });

}


// =============================================
// END OF SHOURYA.exe UNIVERSAL SCRIPT
// =============================================
