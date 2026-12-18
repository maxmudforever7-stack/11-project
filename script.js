const travelVideo = document.getElementById("travelVideo");
const videoSection = document.querySelector(".video-section");

// Video boshlanganda orqa fon blur bo'ladi.
travelVideo.addEventListener("play", () => {
    videoSection.classList.add("is-playing");
});

// Video to'xtatilganda blur olib tashlanadi.
travelVideo.addEventListener("pause", () => {
    videoSection.classList.remove("is-playing");
});

travelVideo.addEventListener("ended", () => {
    videoSection.classList.remove("is-playing");
});