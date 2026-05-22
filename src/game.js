// Cityscape shell: intentionally inert gameplay bootstrap.
// Keeps the module entry so the page loads, but renders an empty scene.

const canvas = document.getElementById('game');
const ctx = canvas?.getContext?.('2d');

function resizeToDevicePixelRatio() {
  if (!canvas || !ctx) return;
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  const cssW = canvas.width;
  const cssH = canvas.height;
  canvas.style.width = cssW + 'px';
  canvas.style.height = cssH + 'px';
  canvas.width = Math.floor(cssW * dpr);
  canvas.height = Math.floor(cssH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function renderEmpty(now) {
  if (!ctx) return;
  const w = canvas.width / (window.devicePixelRatio || 1);
  const h = canvas.height / (window.devicePixelRatio || 1);

  // Clear
  ctx.clearRect(0, 0, w, h);

  // Background sky gradient
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#0b1220');
  g.addColorStop(0.6, '#111a2e');
  g.addColorStop(1, '#0a0f1d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Subtle stars
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = '#9bb3ff';
  const t = (now || 0) * 0.0001;
  for (let i = 0; i < 120; i++) {
    const x = (i * 73.13 + t * 40) % w;
    const y = (i * 41.77) % (h * 0.55);
    const r = (i % 7 === 0 ? 1.2 : 0.7);
    ctx.fillRect(x, y, r, r);
  }
  ctx.globalAlpha = 1;

  // Ground line (empty cityscape)
  const groundY = h - 120;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, groundY, w, h - groundY);

  // Horizon haze
  const haze = ctx.createLinearGradient(0, groundY - 20, 0, groundY + 40);
  haze.addColorStop(0, 'rgba(74,144,226,0.00)');
  haze.addColorStop(0.5, 'rgba(74,144,226,0.08)');
  haze.addColorStop(1, 'rgba(74,144,226,0.00)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, groundY - 20, w, 60);

  // Pixelated hint border
  ctx.globalAlpha = 0.35;
  ctx.strokeStyle = '#1f2a44';
  ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
  ctx.globalAlpha = 1;
}

function loop(now) {
  renderEmpty(now);
  requestAnimationFrame(loop);
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', () => {
    resizeToDevicePixelRatio();
    window.addEventListener('resize', resizeToDevicePixelRatio);
    requestAnimationFrame(loop);
  });
} else {
  resizeToDevicePixelRatio();
  window.addEventListener('resize', resizeToDevicePixelRatio);
  requestAnimationFrame(loop);
}

