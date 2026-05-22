// Enhanced graphics utilities
export const ENV_PRESETS = {
  auto: { name: 'AUTO', skyStart: '#081428', skyEnd: '#05202e', clouds: 0.2, fog: 0.01 },
  clear: { name: 'CLEAR', skyStart: '#0b2745', skyEnd: '#062337', clouds: 0.12, fog: 0 },
  dusk: { name: 'DUSK', skyStart: '#231f40', skyEnd: '#0d233c', clouds: 0.38, fog: 0.04 },
  storm: { name: 'STORM', skyStart: '#101926', skyEnd: '#08161f', clouds: 0.82, fog: 0.12 },
  neon: { name: 'NEON', skyStart: '#12182d', skyEnd: '#04101c', clouds: 0.25, fog: 0.05 }
};

export const STYLE_SWATCHES = {
  glass: ['#00d4ff', '#74b9ff', '#141828'],
  brick: ['#a04d2c', '#e67e22', '#341e14'],
  stone: ['#d4c8a0', '#6c757d', '#22201a'],
  stucco: ['#ffd27a', '#ffb86b', '#2a2418'],
  concrete: ['#95a5a6', '#6b7d8d', '#1e2028']
};

export const DESIGN_PACKAGES = [
  { id: 'starter', name: 'Metro Starter', cost: 0, style: 'glass', district: 'tech', environment: 'auto', density: 1, tag: 'BASE' },
  { id: 'neon', name: 'Neon Nights', cost: 2, style: 'glass', district: 'tech', environment: 'neon', density: 3, tag: 'GLOW' },
  { id: 'harbor', name: 'Harbor Industry', cost: 3, style: 'concrete', district: 'industrial', environment: 'storm', density: 3, tag: 'HEAVY' },
  { id: 'royal', name: 'Royal Quarter', cost: 4, style: 'stone', district: 'cultural', environment: 'dusk', density: 2, tag: 'LUXE' },
  { id: 'sunset', name: 'Sunset Boulevard', cost: 3, style: 'stucco', district: 'residential', environment: 'dusk', density: 2, tag: 'WARM' },
  { id: 'brickworks', name: 'Brickworks Row', cost: 2, style: 'brick', district: 'industrial', environment: 'clear', density: 4, tag: 'CLASSIC' }
].map(pkg => ({ ...pkg, palette: STYLE_SWATCHES[pkg.style] || ['#4a90e2', '#1e2438', '#d6e8ff'] }));

export const TZ_THEMES = {
  'America/New_York': { name: 'NEW YORK', wall: '#2a1e14', trim: '#3a2e20', win: 'rgba(255,232,140,', style: 'brick' },
  'America/Chicago': { name: 'CHICAGO', wall: '#1e2028', trim: '#2a2c38', win: 'rgba(160,210,255,', style: 'glass' },
  'America/Los_Angeles': { name: 'LOS ANGELES', wall: '#2a2418', trim: '#cfc5a0', win: 'rgba(255,215,100,', style: 'stucco' },
  'Europe/London': { name: 'LONDON', wall: '#1a1e28', trim: '#282e3a', win: 'rgba(140,200,255,', style: 'stone' },
  'Asia/Tokyo': { name: 'TOKYO', wall: '#141828', trim: '#1e243a', win: 'rgba(0,235,255,', style: 'glass' },
  'Asia/Dubai': { name: 'DUBAI', wall: '#1e2028', trim: '#c8b880', win: 'rgba(255,215,60,', style: 'glass' }
};

export function getCityTheme(timeZone) {
  try {
    const tz = timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (TZ_THEMES[tz]) return TZ_THEMES[tz];
    for (const key of Object.keys(TZ_THEMES)) {
      if (tz.startsWith(key.split('/')[0])) return TZ_THEMES[key];
    }
  } catch (e) { /* fallback */ }
  return { name: 'METROPOLIS', wall: '#141828', trim: '#1e2438', win: 'rgba(160,210,255,', style: 'glass' };
}

export function getPackageById(id) {
  return DESIGN_PACKAGES.find(pkg => pkg.id === id) || DESIGN_PACKAGES[0];
}

export function getStylePalette(style) {
  return STYLE_SWATCHES[style] || ['#4a90e2', '#1e2438', '#d6e8ff'];
}

export function getEnvPreset(id) {
  return ENV_PRESETS[id] || ENV_PRESETS.auto;
}

// Draw procedural stars
function drawStars(ctx, w, h, t) {
  const cnt = Math.floor(w * h / 8000);
  ctx.fillStyle = '#fff';
  for (let i = 0; i < cnt; i++) {
    const seed = i * 9973;
    const sx = (seed * 7919) % w;
    const sy = (seed * 7681) % (h * 0.6);
    const tw = 0.7 + Math.sin(t * 0.002 + seed) * 0.3;
    const sz = ((seed % 3) + 1) * 0.5;
    ctx.globalAlpha = tw * 0.8;
    ctx.fillRect(sx, sy, sz, sz);
  }
  ctx.globalAlpha = 1;
}

// Cloud layer cache
const cloudCache = [];

function drawClouds(ctx, w, h, dens, t) {
  if (cloudCache.length === 0) {
    for (let layer = 0; layer < 3; layer++) {
      const clouds = [];
      const cnt = Math.floor(dens * 8) + 3;
      for (let i = 0; i < cnt; i++) {
        clouds.push({
          x: Math.random() * w * 1.5,
          y: 30 + Math.random() * (h * 0.25),
          wd: 80 + Math.random() * 150,
          ht: 20 + Math.random() * 40,
          sp: 5 + Math.random() * 10,
          op: 0.03 + Math.random() * 0.05
        });
      }
      cloudCache.push(clouds);
    }
  }
  
  for (let l = 0; l < cloudCache.length; l++) {
    ctx.fillStyle = l === 0 ? 'rgba(80,90,100,' : 'rgba(100,110,120,';
    for (const c of cloudCache[l]) {
      c.x += c.sp * 0.016;
      if (c.x > w + c.wd) c.x = -c.wd;
      ctx.globalAlpha = c.op;
      ctx.beginPath();
      ctx.ellipse(c.x + c.wd / 2, c.y, c.wd / 2, c.ht / 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

export function drawSky(ctx, w, h, preset, t) {
  preset = preset || ENV_PRESETS.auto;
  t = t || 0;
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, preset.skyStart);
  g.addColorStop(1, preset.skyEnd);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  
  if (preset.fog > 0) {
    const fg = ctx.createLinearGradient(0, h * 0.6, 0, h);
    fg.addColorStop(0, 'transparent');
    fg.addColorStop(1, 'rgba(40,50,60,' + preset.fog + ')');
    ctx.fillStyle = fg;
    ctx.fillRect(0, h * 0.6, w, h * 0.4);
  }
  
  if (t && (t < 6 || t > 20)) drawStars(ctx, w, h, t);
  if (preset.clouds > 0) drawClouds(ctx, w, h, preset.clouds, t);
}

export function drawGround(ctx, w, h, gy) {
  const gg = ctx.createLinearGradient(0, gy, 0, h);
  gg.addColorStop(0, '#0a0f14');
  gg.addColorStop(0.5, '#080c12');
  gg.addColorStop(1, '#050810');
  ctx.fillStyle = gg;
  ctx.fillRect(0, gy, w, h - gy);
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.fillRect(0, gy, w, 2);
  
  for (let x = 0; x < w; x += 200) {
    const fl = 0.7 + Math.sin(Date.now() / 500 + x) * 0.1;
    ctx.fillStyle = 'rgba(255,220,150,' + (0.02 * fl) + ')';
    ctx.beginPath();
    ctx.arc(x + 100, gy - 10, 15, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawWindows(ctx, bx, by, bw, bh, style, pulse, lit) {
  lit = lit || 0.7;
  const wr = Math.floor((bh - 20) / 16);
  const wc = Math.floor((bw - 12) / 14);
  
  for (let r = 0; r < wr; r++) {
    for (let c = 0; c < wc; c++) {
      const wx = bx + 6 + c * 14;
      const wy = by + 10 + r * 16;
      const sd = r * 31 + c * 17;
      const isl = (sd * 7) % 100 < lit * 100;
      
      if (isl) {
        const fl = 0.85 + Math.sin(pulse + sd * 0.1) * 0.15;
        if (style === 'glass') ctx.fillStyle = 'rgba(0,212,255,' + (0.3 * fl) + ')';
        else if (style === 'brick') ctx.fillStyle = 'rgba(255,180,100,' + (0.35 * fl) + ')';
        else if (style === 'stone') ctx.fillStyle = 'rgba(200,200,180,' + (0.25 * fl) + ')';
        else ctx.fillStyle = 'rgba(255,240,200,' + (0.3 * fl) + ')';
        ctx.fillRect(wx, wy, 8, 6);
        ctx.fillStyle = 'rgba(255,255,200,' + (0.05 * fl) + ')';
        ctx.fillRect(wx - 1, wy - 1, 10, 8);
      } else {
        ctx.fillStyle = 'rgba(20,30,40,0.8)';
        ctx.fillRect(wx, wy, 8, 6);
      }
    }
  }
}

export function drawRooftopDetail(ctx, bx, by, bw, style, pulse) {
  ctx.save();
  const da = 0.15 + Math.sin(pulse * 1.2) * 0.05;
  ctx.fillStyle = 'rgba(255,255,255,' + da + ')';
  
  if (style === 'glass') {
    ctx.fillRect(bx + bw - 18, by - 6, 12, 6);
    ctx.fillRect(bx + 6, by - 8, 10, 4);
    ctx.fillRect(bx + bw / 2, by - 15, 2, 10);
    ctx.fillStyle = 'rgba(255,0,0,0.5)';
    ctx.fillRect(bx + bw / 2 - 1, by - 15, 2, 2);
  } else if (style === 'brick') {
    ctx.fillRect(bx + 4, by - 10, bw - 8, 6);
    ctx.fillStyle = 'rgba(160,80,60,' + da + ')';
    ctx.fillRect(bx + bw - 25, by - 14, 10, 10);
  } else if (style === 'stone') {
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + bw / 2, by - 12);
    ctx.lineTo(bx + bw, by);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillRect(bx + 3, by - 8, bw - 6, 5);
    ctx.fillStyle = 'rgba(100,90,80,' + da + ')';
    ctx.fillRect(bx + 15, by - 18, 16, 12);
    ctx.fillRect(bx + 12, by - 6, 22, 4);
  }
  ctx.restore();
}

export function drawRubbleDetail(ctx, bx, by, bw, bh, pulse) {
  const ra = 0.12 + Math.abs(Math.sin(pulse)) * 0.08;
  ctx.fillStyle = 'rgba(255,255,255,' + ra + ')';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(bx + (i * 37) % bw, by + bh - 8 + (i * 13) % 12, 4 + (i % 4) * 2, 2);
  }
  ctx.fillStyle = 'rgba(150,140,130,' + (ra * 0.5) + ')';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(bx + (i * 53) % bw, by + bh - 5, 8 + i * 3, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawDamageOverlay(ctx, bx, by, bw, bh, dmg) {
  if (dmg < 0.1) return;
  ctx.save();
  const cr = Math.floor(dmg * 8);
  ctx.strokeStyle = 'rgba(0,0,0,' + (dmg * 0.5) + ')';
  ctx.lineWidth = 1;
  
  for (let i = 0; i < cr; i++) {
    const sd = i * 2341;
    const sx = bx + (sd % bw);
    const sy = by + ((sd / 100) % bh);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    let cx = sx, cy = sy;
    for (let j = 0; j < 3 + (sd % 4); j++) {
      cx += ((sd + j * 100) % 20) - 10;
      cy += ((sd + j * 200) % 15) - 7;
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }
  ctx.restore();
}

// Import themes for extended sky rendering
export function drawThemedSky(ctx, width, height, theme, time) {
  if (!theme) return drawSky(ctx, width, height, ENV_PRESETS.auto, time);
  
  const g = ctx.createLinearGradient(0, 0, 0, height);
  g.addColorStop(0, theme.skyStart || '#081428');
  g.addColorStop(1, theme.skyEnd || '#05202e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);
  
  if (theme.fog > 0) {
    const fg = ctx.createLinearGradient(0, height * 0.6, 0, height);
    fg.addColorStop(0, 'transparent');
    fg.addColorStop(1, 'rgba(20,20,30,' + theme.fog + ')');
    ctx.fillStyle = fg;
    ctx.fillRect(0, height * 0.6, width, height * 0.4);
  }
  
  // Theme-specific weather FX
  if (theme.fx) {
    if (theme.fx.includes('rain')) {
      ctx.strokeStyle = 'rgba(150,170,200,0.15)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 80; i++) {
        const px = (i * 47 + (time || 0) * 0.3) % width;
        const py = (i * 83 + (time || 0) * 2.5) % height;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - 1, py + 12);
        ctx.stroke();
      }
    }
    
    if (theme.fx.includes('moon')) {
      ctx.fillStyle = 'rgba(255,255,200,0.9)';
      ctx.beginPath();
      ctx.arc(width * 0.8, height * 0.15, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.1)';
      ctx.beginPath();
      ctx.arc(width * 0.78, height * 0.14, 28, 0, Math.PI * 2);
      ctx.fill();
    }
    
    if (theme.fx.includes('ash')) {
      for (let i = 0; i < 25; i++) {
        const ax = (i * 79 + (time || 0) * 0.2) % width;
        const ay = (i * 53 - (time || 0) * 0.4) % height;
        ctx.fillStyle = 'rgba(80,70,60,' + (0.3 + Math.random() * 0.3) + ')';
        ctx.beginPath();
        ctx.arc(ax, ay, 1.5 + Math.random() * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    if (theme.fx.includes('portal')) {
      const pg = ctx.createRadialGradient(width * 0.5, height * 0.5, 0, width * 0.5, height * 0.5, 200);
      pg.addColorStop(0, 'rgba(0,255,65,0.3)');
      pg.addColorStop(0.5, 'rgba(125,60,152,0.2)');
      pg.addColorStop(1, 'transparent');
      ctx.fillStyle = pg;
      ctx.fillRect(0, 0, width, height);
    }
    
    if (theme.fx.includes('chemX')) {
      const flash = Math.sin((time || 0) * 0.005) * 0.5 + 0.5;
      if (flash > 0.9) {
        ctx.fillStyle = 'rgba(50,205,50,' + (flash - 0.9) * 2 + ')';
        ctx.fillRect(0, 0, width, height);
      }
    }
    
    if (theme.fx.includes('batSignal')) {
      const sweep = (Math.sin((time || 0) * 0.002) * 0.5 + 0.5);
      ctx.save();
      ctx.translate(width * 0.7, 0);
      ctx.rotate(sweep * 0.3 - 0.15);
      const bg = ctx.createLinearGradient(0, 0, 100, 300);
      bg.addColorStop(0, 'rgba(100,100,150,0.3)');
      bg.addColorStop(1, 'transparent');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(100, 300);
      ctx.lineTo(-20, 300);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
  
  // Stars for dark skies
  if (time && ((time < 6 || time > 20) || theme.skyStart === '#000000')) {
    drawStars(ctx, width, height, time);
  }
  
  // Clouds
  if (theme.clouds > 0) {
    drawClouds(ctx, width, height, theme.clouds, time);
  }
}
