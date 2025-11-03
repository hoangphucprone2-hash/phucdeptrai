const yesBtn = document.querySelector(".btn--yes");
const noBtn = document.querySelector(".btn--no");

yesBtn.addEventListener("click", () => {
  alert("Anh biết mà 🥰 Bé iuuu nhất trên đời này 💖");
  createHearts();
});

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

function createHearts() {
  const heart = document.createElement("div");
  heart.textContent = "💖";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "0px";
  heart.style.fontSize = Math.random() * 20 + 20 + "px";
  heart.style.opacity = 0.8;
  heart.style.animation = "fall 3s linear";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 3000);
}

setInterval(createHearts, 800);

const style = document.createElement("style");
style.innerHTML = `
@keyframes fall {
  0% { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(100vh); opacity: 0; }
}`;
document.head.appendChild(style);