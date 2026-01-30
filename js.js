document.addEventListener("DOMContentLoaded", () => {
  const video = document.querySelector(".bg-video");
  const btn = document.getElementById("soundBtn");

  video.volume = 0.1;

  btn.addEventListener("click", () => {
    video.muted = !video.muted;
    btn.textContent = video.muted ? "🔇" : "🔊";
  });
});
