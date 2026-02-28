const openBtn = document.querySelector(".open-btn");
const cover = document.getElementById("cover");
const heart = document.getElementById("heart");
const music = document.getElementById("music");

heart.addEventListener("click", () => {
  heart.classList.add("active");

  confetti({
    particleCount:150,
    spread:80,
    origin:{ y:0.6 }
  });
});

openBtn.addEventListener("click", () => {

  cover.style.transform = "translateY(-100%)";

  music.play();

});