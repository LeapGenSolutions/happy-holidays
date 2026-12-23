
const video = document.getElementById("wishVideo");
const soundButton = document.getElementById("soundButton");
const endingScreen = document.getElementById("endingScreen");
const replayButton = document.getElementById("replayButton");

// Attempt autoplay with sound, then fall back to muted playback.
async function startVideo() {
    video.muted = false;

    try {
        await video.play();
        soundButton.style.display = "none";
    } catch {
        video.muted = true;

        try {
            await video.play();
            soundButton.style.display = "flex";
        } catch {
            soundButton.style.display = "flex";
        }
    }
}

// Enable sound when visitor interacts.
soundButton.addEventListener("click", async () => {
    video.muted = false;

    try {
        await video.play();
        soundButton.style.display = "none";
    } catch {
        video.muted = true;
    }
});

// Show ending screen.
video.addEventListener("ended", () => {
    endingScreen.classList.add("show");
    soundButton.style.display = "none";
});

// Replay video.
replayButton.addEventListener("click", async () => {
    endingScreen.classList.remove("show");

    video.currentTime = 0;

    try {
        await video.play();
    } catch {
        video.muted = true;
        soundButton.style.display = "flex";
        await video.play();
    }
});

// Start experience.
window.addEventListener("load", startVideo);
