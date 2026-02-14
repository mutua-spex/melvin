document.addEventListener('DOMContentLoaded', () => {
  // Typing effect
  const text = 'Hi baby';
  let i = 0;
  const t = document.getElementById('typing');
  (function type() {
    if (i < text.length) {
      t.textContent += text[i++];
      setTimeout(type, 140);
    }
  })();

  // Navigation buttons
  document.querySelectorAll('button[data-go]').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById(b.dataset.go).classList.add('active');
    });
  });

  // Love Jar
  const jar = document.getElementById("loveJar");
  const leftReason = document.getElementById("loveReasonsLeft");
  const rightReason = document.getElementById("loveReasonsRight");
  const hearts = document.getElementById("hearts");

  if (jar) {
    jar.addEventListener("click", () => {
      leftReason.classList.remove("hidden");
      rightReason.classList.remove("hidden");

      for (let i = 0; i < 6; i++) {
        const h = document.createElement("span");
        h.textContent = "💖";
        h.style.left = Math.random() * 80 + "%";
        h.style.top = "60%";
        hearts.appendChild(h);
        setTimeout(() => h.remove(), 2000);
      }
    });
  }

  // Background music and video
  const bg = document.getElementById('bgMusic');
  const vid = document.getElementById('loveVideo');
  if (vid && bg) {
    vid.addEventListener('play', () => bg.pause());
    vid.addEventListener('pause', () => bg.play());
    vid.addEventListener('ended', () => bg.play());
  }

  // Play bg music on first click for mobile
  if (bg) {
    document.body.addEventListener('click', () => bg.play(), { once: true });
  }
});
// JavaScript Document