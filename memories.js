
/* =====================================
   SHOURYA.exe — MEMORY ARCHIVE
===================================== */

const memories = [

    // PHOTO 01
    {
        type: "photo",
        src: "assets/photos/001_statue_of_unity.jpeg",
        title: "THE JOURNEY"
    },

    // VIDEO 01
    {
        type: "video",
        src: "assets/videos/Memory-1.mp4",
        title: "CORE MEMORIES"
    },

    // PHOTO 02
    {
        type: "photo",
        src: "assets/photos/photo-1.jpeg",
        title: "UNFILTERED CHAOS"
    },

    // VIDEO 02
    {
        type: "video",
        src: "assets/videos/Memory-2.mp4",
        title: "THE MADNESS"
    },

    // PHOTO 03
    {
        type: "photo",
        src: "assets/photos/photo-2.jpeg",
        title: "GOOD OLD DAYS"
    },

    // VIDEO 03
    {
        type: "video",
        src: "assets/videos/Memory-3.mp4",
        title: "MOMENTS TO REMEMBER"
    },

    // PHOTO 04
    {
        type: "photo",
        src: "assets/photos/photo-3.jpeg",
        title: "THE GANG"
    },

    // VIDEO 04
    {
        type: "video",
        src: "assets/videos/Memory-4.mp4",
        title: "UNSCRIPTED"
    },

    // PHOTO 05
    {
        type: "photo",
        src: "assets/photos/photo-4.jpeg",
        title: "PURE CHAOS"
    },

    // VIDEO 05
    {
        type: "video",
        src: "assets/videos/Memory-5.mp4",
        title: "THE VIBES"
    },

    // PHOTO 06
    {
        type: "photo",
        src: "assets/photos/photo-5.jpeg",
        title: "FRIENDSHIP"
    },

    // VIDEO 06
    {
        type: "video",
        src: "assets/videos/Memory-6.mp4",
        title: "NO CONTEXT"
    },

    // PHOTO 07
    {
        type: "photo",
        src: "assets/photos/photo-6.jpeg",
        title: "ANOTHER DAY"
    },

    // VIDEO 07
    {
        type: "video",
        src: "assets/videos/Memory-7.mp4",
        title: "THE UNFORGETTABLE"
    },

    // PHOTO 08
    {
        type: "photo",
        src: "assets/photos/photo-7.jpeg",
        title: "MEMORIES MADE"
    },

    // VIDEO 08
    {
        type: "video",
        src: "assets/videos/Memory-8.mp4",
        title: "FRIENDSHIP UNFILTERED"
    },

    // PHOTO 09
    {
        type: "photo",
        src: "assets/photos/photo-8.jpeg",
        title: "THE MOMENT"
    },

    // VIDEO 09
    {
        type: "video",
        src: "assets/videos/Memory-9.mp4",
        title: "MORE CHAOS"
    },

    // PHOTO 10
    {
        type: "photo",
        src: "assets/photos/photo-9.jpeg",
        title: "ONE FOR THE ARCHIVE"
    },

    // VIDEO 10
    {
        type: "video",
        src: "assets/videos/Memory-10.mp4",
        title: "TO BE CONTINUED"
    }

];


const gallery = document.getElementById("media-gallery");
const count = document.getElementById("media-count");
const total = document.getElementById("film-total");

const viewer = document.getElementById("media-viewer");
const viewerContent = document.getElementById("viewer-content");
const closeViewer = document.getElementById("close-viewer");

// BUILD THE FILM STRIP

function loadMemories() {

    gallery.innerHTML = "";

    memories.forEach((memory, index) => {

        const frame = document.createElement("div");
        frame.className = "memory-frame";

        const preview = document.createElement("div");
        preview.className = "memory-preview";

        if (memory.type === "photo") {

            const img = document.createElement("img");
            img.src = memory.src;
            img.alt = memory.title;
            img.loading = "lazy";

            preview.appendChild(img);

        } else {

            const video = document.createElement("video");
            video.src = memory.src;
            video.muted = true;
            video.loop = true;
            video.autoplay = true;
            video.playsInline = true;
            video.preload = "metadata";

            preview.appendChild(video);

            const play = document.createElement("div");
            play.className = "memory-play";
            play.innerHTML = "▶";

            preview.appendChild(play);
        }

        const caption = document.createElement("div");
        caption.className = "memory-caption";

        caption.innerHTML = `
            <span class="memory-number">
                FRAME ${String(index + 1).padStart(2, "0")}
            </span>
            <span class="memory-type">
                ${memory.type.toUpperCase()}
            </span>
        `;

        frame.appendChild(preview);
        frame.appendChild(caption);

        frame.addEventListener("click", () => {
            openViewer(memory);
        });

        gallery.appendChild(frame);

    });

    count.textContent = memories.length;
    total.textContent = `${memories.length} FRAMES`;

}

// OPEN PHOTO / VIDEO

function openViewer(memory) {

    viewerContent.innerHTML = "";

    let media;

    if (memory.type === "photo") {

        media = document.createElement("img");
        media.src = memory.src;
        media.alt = memory.title;

    } else {

        media = document.createElement("video");
        media.src = memory.src;
        media.controls = true;
        media.autoplay = true;
        media.playsInline = true;
    }

    viewerContent.appendChild(media);
    viewer.classList.add("active");
    document.body.style.overflow = "hidden";

}

// CLOSE VIEWER

function closeMediaViewer() {

    const video = viewerContent.querySelector("video");

    if (video) {
        video.pause();
    }

    viewer.classList.remove("active");
    viewerContent.innerHTML = "";
    document.body.style.overflow = "";

}

closeViewer.addEventListener("click", closeMediaViewer);

viewer.addEventListener("click", (event) => {

    if (event.target === viewer) {
        closeMediaViewer();
    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeMediaViewer();
    }

});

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


/* =========================================
   SHOURYA.exe — UNIVERSAL MUSIC PLAYER
========================================= */

(function () {

    const song = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");

    if (!song || !musicBtn) return;

    const TIME_KEY = "shouryaAtrangiYaariTime";
    const PLAY_KEY = "shouryaAtrangiYaariPlaying";

    song.volume = 0.7;

    let savedTime = Number(localStorage.getItem(TIME_KEY)) || 0;

    function updateButton() {

        const playing = !song.paused;

        const text = musicBtn.querySelector("span");

        if (text) {
            text.textContent = playing
                ? "PAUSE OUR YAARI"
                : "PLAY OUR YAARI";
        }

        musicBtn.classList.toggle("playing", playing);
    }

    // RESTORE PREVIOUS SONG POSITION

    function restoreSong() {

        if (Number.isFinite(song.duration)) {

            if (savedTime > 0 && savedTime < song.duration) {
                song.currentTime = savedTime;
            }

            if (localStorage.getItem(PLAY_KEY) === "true") {

                song.play().catch(() => {
                    updateButton();
                });

            }

            updateButton();
        }
    }

    if (song.readyState >= 1) {
        restoreSong();
    } else {
        song.addEventListener("loadedmetadata", restoreSong, {
            once: true
        });
    }

    // SAVE SONG POSITION

    song.addEventListener("timeupdate", () => {

        localStorage.setItem(TIME_KEY, song.currentTime);

    });

    // PLAY / PAUSE BUTTON

    musicBtn.addEventListener("click", async () => {

        if (song.paused) {

            try {

                await song.play();

                localStorage.setItem(PLAY_KEY, "true");

            } catch (error) {

                console.log("Music playback blocked:", error);

            }

        } else {

            song.pause();

            localStorage.setItem(PLAY_KEY, "false");

        }

        updateButton();

    });

    // SAVE BEFORE NAVIGATION

    function saveSong() {

        localStorage.setItem(TIME_KEY, song.currentTime);

        localStorage.setItem(
            PLAY_KEY,
            String(!song.paused)
        );

    }

    window.addEventListener("pagehide", saveSong);

    document.addEventListener("visibilitychange", () => {

        if (document.visibilityState === "hidden") {
            saveSong();
        }

    });

    // PLAYBACK STATUS

    song.addEventListener("play", updateButton);
    song.addEventListener("pause", updateButton);

    updateButton();

})();


// =============================================
// END OF SHOURYA.exe UNIVERSAL SCRIPT
// =============================================

// INITIALIZE

loadMemories();
