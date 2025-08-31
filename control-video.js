const elementVideo = document.querySelector("#element-video");
const elementPlayVideo = document.querySelector("#element-play-video");


elementPlayVideo.addEventListener("click", () => {
    if (elementVideo.paused) {
        elementVideo.play();
    } else {
        elementVideo.pause();
    }
});


elementVideo.addEventListener("play", (event) => {
    elementPlayVideo.style.display = "none";
});


elementVideo.addEventListener("pause", (event) => {
    elementPlayVideo.style.display = "block";
});
