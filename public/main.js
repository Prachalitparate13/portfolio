const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// scroll progress bar
const bar = document.querySelector('.progress');
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

// card spotlight follows the pointer
document.querySelectorAll('.card').forEach(card => card.addEventListener('pointermove', e => {
  const r = card.getBoundingClientRect();
  card.style.setProperty('--x', `${e.clientX - r.left}px`);
  card.style.setProperty('--y', `${e.clientY - r.top}px`);
}));

if (!still) {
  // reveal on scroll, counting up any number inside
  document.documentElement.classList.add('js');
  const seen = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add('in');
    seen.unobserve(target);
    const n = target.querySelector('[data-to]');
    if (!n) return;
    const { to, suffix } = n.dataset;
    const digits = (to.split('.')[1] || '').length;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / 1400, 1);
      n.textContent = (to * (1 - (1 - p) ** 3)).toFixed(digits) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => seen.observe(el));

  // typing effect
  const words = ['production AI agents', 'Java microservices', 'LLM pipelines', 'fast, secure APIs'];
  const typed = document.getElementById('typed');
  let w = 0, len = words[0].length, dir = -1;
  const type = () => {
    len += dir;
    typed.textContent = words[w].slice(0, len);
    let wait = dir > 0 ? 80 : 40;
    if (len === words[w].length) { dir = -1; wait = 1800; }
    else if (len === 0) { dir = 1; w = (w + 1) % words.length; }
    setTimeout(type, wait);
  };
  setTimeout(type, 2200);
}

// hero background: a drifting "agent network"
const canvas = document.getElementById('net');
const ctx = canvas.getContext('2d');
const mouse = { x: -999, y: -999 };
let dots = [], W, H;

function resize() {
  W = canvas.width = canvas.clientWidth;
  H = canvas.height = canvas.clientHeight;
  dots = Array.from({ length: Math.min(90, W * H / 14000 | 0) }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5,
  }));
  draw();
}

function line(a, b, reach) {
  const d = Math.hypot(a.x - b.x, a.y - b.y);
  if (d > reach) return;
  ctx.strokeStyle = `rgba(124,92,255,${(1 - d / reach) * .45})`;
  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#22d3ee88';
  dots.forEach((p, i) => {
    ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill();
    for (let j = i + 1; j < dots.length; j++) line(p, dots[j], 120);
    line(p, mouse, 180);
  });
}

function animate() {
  if (scrollY < H) {
    for (const p of dots) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    }
    draw();
  }
  requestAnimationFrame(animate);
}

addEventListener('resize', resize);
addEventListener('pointermove', e => {
  const r = canvas.getBoundingClientRect();
  mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
});
resize();
if (!still) animate();
