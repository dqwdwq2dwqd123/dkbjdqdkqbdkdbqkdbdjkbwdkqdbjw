const card = document.getElementById("card");
const revealBtn = document.getElementById("revealBtn");
const closeBtn = document.getElementById("closeBtn");
const secret = document.getElementById("secret");
const heartsWrap = document.querySelector(".hearts");

// floating hearts (lightweight)
function spawnHeart(){
  const heart = document.createElement("div");
  heart.textContent = "🤍";
  heart.style.position = "absolute";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.bottom = "-24px";
  heart.style.fontSize = (12 + Math.random() * 18) + "px";
  heart.style.opacity = (0.30 + Math.random() * 0.55).toFixed(2);
  heart.style.transform = "translateX(-50%)";
  heart.style.willChange = "transform, opacity";

  const dur = 4200 + Math.random() * 3800;
  heart.animate(
    [
      { transform: "translate(-50%, 0px)", opacity: heart.style.opacity },
      { transform: "translate(-50%, -520px)", opacity: 0 }
    ],
    { duration: dur, easing: "cubic-bezier(.2,.8,.2,1)" }
  );

  heartsWrap.appendChild(heart);
  setTimeout(() => heart.remove(), dur + 60);
}
setInterval(spawnHeart, 650);

// open/close card
card.addEventListener("click", (e) => {
  if (e.target.closest(".mini-btn")) return; // don't toggle when pressing buttons
  card.classList.toggle("is-open");
  if (!card.classList.contains("is-open")) {
    secret.classList.add("hidden");
  }
});

closeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  card.classList.remove("is-open");
  secret.classList.add("hidden");
});

revealBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  secret.classList.toggle("hidden");
});