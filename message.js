
// ==================================
// SHOURYA.exe — MESSAGE INTERACTIONS
// ==================================

const openBtn = document.getElementById("openLetter");
const letter = document.getElementById("letterContent");
const envelope = document.getElementById("envelopeWrapper");
const background = document.getElementById("messageBackground");

// OPEN / CLOSE LETTER

openBtn.addEventListener("click", () => {
    const isOpening = !letter.classList.contains("show");

    letter.classList.toggle("show");
    document.body.classList.toggle("letter-open", isOpening);

    letter.setAttribute("aria-hidden", String(!isOpening));

    openBtn.innerHTML = isOpening
        ? "<span>CLOSE LETTER</span> <span class='button-sparkle'>💌</span>"
        : "<span>OPEN YOUR LETTER</span> <span class='button-sparkle'>✦</span>";

    if (isOpening) {
        createBurst(
            window.innerWidth / 2,
            window.innerHeight / 2,
            35
        );

        setTimeout(() => {
            letter.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 350);
    }
});

// FLOATING HEARTS AND STARS

const particleSymbols = ["♥", "♡", "✦", "✨", "💗", "✧"];

function createFloatingParticle() {
    if (!background) return;

    const particle = document.createElement("span");
    particle.className = "floating-particle";

    particle.textContent =
        particleSymbols[Math.floor(Math.random() * particleSymbols.length)];

    particle.style.left = Math.random() * 100 + "%";
    particle.style.fontSize = (12 + Math.random() * 17) + "px";
    particle.style.animationDuration = (7 + Math.random() * 8) + "s";

    background.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 16000);
}

setInterval(createFloatingParticle, 450);

// CLICK ANYWHERE = LITTLE MAGIC

document.addEventListener("click", (event) => {
    if (
        event.target.closest("a") ||
        event.target.closest("button") ||
        event.target.closest(".music")
    ) {
        return;
    }

    createBurst(event.clientX, event.clientY, 9);
});

// CONFETTI / HEART BURST

function createBurst(x, y, amount = 15) {
    const symbols = ["💗", "✨", "❤️", "✦", "♥", "🎉"];

    for (let i = 0; i < amount; i++) {
        const item = document.createElement("span");

        item.className = "click-burst";
        item.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        item.style.left = x + "px";
        item.style.top = y + "px";

        item.style.setProperty(
            "--dx",
            (Math.random() - 0.5) * 350 + "px"
        );

        item.style.setProperty(
            "--dy",
            (Math.random() - 0.5) * 350 + "px"
        );

        document.body.appendChild(item);

        setTimeout(() => item.remove(), 1100);
    }
}

// EXTRA ENVELOPE EFFECT

if (envelope) {
    envelope.addEventListener("mouseenter", () => {
        envelope.style.filter = "brightness(1.2)";
    });

    envelope.addEventListener("mouseleave", () => {
        envelope.style.filter = "brightness(1)";
    });
}
