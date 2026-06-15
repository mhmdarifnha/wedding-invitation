const music = document.getElementById("bg-music");
const musicControl = document.getElementById("music-control");
const musicIcon = document.getElementById("music-icon");

function playAudio() {
    if (!music) return;

    music
        .play()
        .then(() => {
            musicIcon?.classList.add("fa-spin");
        })
        .catch(() => {
            console.log("Autoplay diblokir browser");
        });
}

musicControl?.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        musicIcon?.classList.add("fa-spin");
    } else {
        music.pause();
        musicIcon?.classList.remove("fa-spin");
    }
});

window.addEventListener("load", async () => {
    const response = await fetch("./data/invitation.json");
    const data = await response.json();

    const musicSource =
        document.querySelector("#bg-music source");

    musicSource.src = data.music;

    document
        .getElementById("bg-music")
        .load();
});