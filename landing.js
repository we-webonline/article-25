const button = document.querySelector('.celebrate-btn');
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettiParticles = [];

function createConfetti() {
  for (let i = 0; i < 5; i++) {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    for (let j = 0; j < 50; j++) {
      confettiParticles.push({
        x, y,
        size: Math.random() * 6 + 2,
        color: `hsl(${Math.random() * 360}, 100%, 50%)`,
        velocityX: (Math.random() - 0.5) * 6,
        velocityY: (Math.random() - 0.5) * 6,
        alpha: 1
      });
    }
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiParticles.forEach((p, index) => {
    p.x += p.velocityX;
    p.y += p.velocityY;
    p.alpha -= 0.01;
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size, p.size);
    if (p.alpha <= 0) confettiParticles.splice(index, 1);
  });
  if (confettiParticles.length > 0) requestAnimationFrame(animateConfetti);
}

button.addEventListener('click', () => {
  createConfetti();
  animateConfetti();
  setTimeout(() => window.location.href = "home.html", 2000);
});

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});