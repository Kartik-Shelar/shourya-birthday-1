
/* =========================================
   BAKCHODI.exe — MEDIA VIEWER
========================================= */

const viewer = document.getElementById("bakchodiViewer");
const viewerInner = document.getElementById("viewerInner");
const viewerClose = document.getElementById("viewerClose");

const mediaCards = document.querySelectorAll(".chaos-card");

function openEvidence(element) {

    const type = element.dataset.type;
    const src = element.dataset.src;

    viewerInner.innerHTML = "";

    let media;

    if (type === "video") {

        media = document.createElement("video");

        media.src = src;
        media.controls = true;
        media.autoplay = true;
        media.playsInline = true;

    } else {

        media = document.createElement("img");

        media.src = src;
        media.alt = element.alt || "Bakchodi evidence";

    }

    viewerInner.appendChild(media);

    viewer.classList.add("active");
    document.body.style.overflow = "hidden";

}

function closeEvidence() {

    const video = viewerInner.querySelector("video");

    if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
    }

    viewer.classList.remove("active");
    viewerInner.innerHTML = "";

    document.body.style.overflow = "";

}

mediaCards.forEach(card => {

    const media = card.querySelector(".gallery-media");

    if (!media) return;

    const frame = card.querySelector(".media-placeholder");

    frame.addEventListener("click", () => {

        const type = media.tagName.toLowerCase() === "video"
            ? "video"
            : "photo";

        openEvidence({
            dataset: {
                type: type,
                src: media.dataset.src || media.src
            },
            alt: media.alt
        });

    });

});

viewerClose.addEventListener("click", closeEvidence);

viewer.addEventListener("click", event => {

    if (event.target === viewer) {
        closeEvidence();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape" && viewer.classList.contains("active")) {
        closeEvidence();
    }

});
