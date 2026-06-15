window.addEventListener("load", () => {
    const loader = document.getElementById("loading-screen");

    if (!loader) return;

    loader.classList.add("opacity-0");

    setTimeout(() => {
        loader.style.display = "none";
    }, 1000);
});

const urlParams = new URLSearchParams(window.location.search);
const guestName = urlParams.get("to");

if (guestName) {
    const guestElement = document.getElementById("guest-name");

    if (guestElement) {
        guestElement.innerText = decodeURIComponent(guestName);
    }
}

function openInvitation() {
    document.body.style.overflow = "auto";

    document
        .getElementById("main-content")
        ?.classList.remove("hidden");

    document
        .getElementById("leaf-container")
        ?.classList.remove("hidden");

    document
        .getElementById("music-control")
        ?.classList.remove("hidden");

    const cover = document.getElementById("cover-screen");

    cover?.classList.add("-translate-y-full");

    setTimeout(() => {
        if (cover) cover.style.display = "none";
    }, 1000);

    AOS.init({
        once: true,
    });

    createLeaves();

    playAudio();
}

document.addEventListener("DOMContentLoaded", () => {
    AOS.init({
        once: true,
        duration: 1000
    });
});

let invitationData = {};

