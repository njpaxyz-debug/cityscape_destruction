// Nostalgic Animation Legacy Themes
export const NOSTALGIC_THEMES = {
  PIRATE: {
    name: 'Pirates of Dark Water',
    skyStart: '#003B4A', skyEnd: '#001824',
    clouds: 0.3, fog: 0.08,
    ground: '#1a3028',
    accent: '#C74B2A',
    accent2: '#E3A857',
    buildings: { wall: '#003B4A', trim: '#C74B2A', win: 'rgba(227,168,87,' },
    particles: { debris: '#8B4513', fire: '#ff4400', water: '#006994' },
    ecosystem: { temp: 0.7, food: 0.4, risk: 0.9, disease: 0.3 },
    fx: ['fog', 'waves'],
    epigenetic: { curiosity: 1, cleanliness: -1 }
  },
  ROCKO: {
    name: "Rocko's Modern Life",
    skyStart: '#B2D8D8', skyEnd: '#8ACCCC',
    clouds: 0.4, fog: 0,
    ground: '#EBCB8B',
    accent: '#C41E3A',
    accent2: '#B2D8D8',
    buildings: { wall: '#EBCB8B', trim: '#C41E3A', win: 'rgba(178,216,216,' },
    particles: { debris: '#A0522D', fire: '#ff6633', water: '#B2D8D8' },
    ecosystem: { temp: 0.6, food: 0.7, risk: 0.3, disease: 0.2 },
    fx: ['sunbeams'],
    epigenetic: { sociability: 1 }
  },
  RENSTIMPY: {
    name: 'Ren & Stimpy',
    skyStart: '#000000', skyEnd: '#1a1a1a',
    clouds: 0, fog: 0.15,
    ground: '#2a2a2a',
    accent: '#9ACD32',
    accent2: '#C41E3A',
    buildings: { wall: '#F0C8A0', trim: '#9ACD32', win: 'rgba(154,205,50,' },
    particles: { debris: '#F0C8A0', fire: '#9ACD32', water: '#C41E3A' },
    ecosystem: { temp: 0.3, food: 0.2, risk: 0.7, disease: 0.9 },
    fx: ['static', 'fog'],
    epigenetic: { curiosity: 1, cleanliness: -1 }
  },
  GOOSEBUMPS: {
    name: 'Goosebumps',
    skyStart: '#1B2A47', skyEnd: '#0a0f1a',
    clouds: 0.5, fog: 0.12,
    ground: '#1a1a1a',
    accent: '#FF7518',
    accent2: '#808080',
    buildings: { wall: '#2a2530', trim: '#808080', win: 'rgba(255,117,24,' },
    particles: { debris: '#808080', fire: '#FF7518', water: '#1B2A47' },
    ecosystem: { temp: 0.4, food: 0.5, risk: 0.8, disease: 0.4 },
    fx: ['fog', 'moon'],
    epigenetic: { bravery: 1, playfulness: -1 }
  },
  PPG: {
    name: 'Powerpuff Girls',
    skyStart: '#00CED1', skyEnd: '#007a7a',
    clouds: 0.5, fog: 0,
    ground: '#FF6B9D',
    accent: '#FF6B9D',
    accent2: '#32CD32',
    buildings: { wall: '#FFFFFF', trim: '#FF6B9D', win: 'rgba(255,107,157,' },
    particles: { debris: '#FFFFFF', fire: '#32CD32', water: '#00CED1' },
    ecosystem: { temp: 0.6, food: 0.8, risk: 0.5, disease: 0.1 },
    fx: ['chemX', 'stars'],
    epigenetic: { playfulness: 1, bravery: 1 }
  },
  JACK: {
    name: 'Samurai Jack',
    skyStart: '#000000', skyEnd: '#1a1a1a',
    clouds: 0, fog: 0.02,
    ground: '#F5F5F0',
    accent: '#8B0000',
    accent2: '#FF8C00',
    buildings: { wall: '#F5F5F0', trim: '#8B0000', win: 'rgba(139,0,0,' },
    particles: { debris: '#F5F5F0', fire: '#FF8C00', water: '#1a1a1a' },
    ecosystem: { temp: 0.5, food: 0.3, risk: 0.8, disease: 0.2 },
    fx: ['ink', 'fog'],
    epigenetic: { bravery: 1 }
  },
  PRIMAL: {
    name: 'Primal',
    skyStart: '#DC143C', skyEnd: '#8B0000',
    clouds: 0.2, fog: 0.2,
    ground: '#1C1C1C',
    accent: '#DC143C',
    accent2: '#2E8B57',
    buildings: { wall: '#F5F5DC', trim: '#8B4513', win: 'rgba(46,139,87,' },
    particles: { debris: '#F5F5DC', fire: '#DC143C', water: '#2E8B57' },
    ecosystem: { temp: 0.8, food: 0.2, risk: 1.0, disease: 0.6 },
    fx: ['ash', 'smoke', 'heatRipple'],
    epigenetic: { bravery: 2, cleanliness: -1 }
  },
  RICKMORTY: {
    name: 'Rick and Morty',
    skyStart: '#7D3C98', skyEnd: '#1a0a2e',
    clouds: 0.3, fog: 0.05,
    ground: '#2a2a2a',
    accent: '#00FF41',
    accent2: '#4B9CD3',
    buildings: { wall: '#1a1a3e', trim: '#7D3C98', win: 'rgba(0,255,65,' },
    particles: { debris: '#7D3C98', fire: '#00FF41', water: '#4B9CD3' },
    ecosystem: { temp: 0.5, food: 0.5, risk: 0.5, disease: 0.5 },
    fx: ['portal', 'fog'],
    epigenetic: { curiosity: 2, cleanliness: -1 }
  },
  ZELDA: {
    name: 'Legend of Zelda',
    skyStart: '#228B22', skyEnd: '#0a3a0a',
    clouds: 0.4, fog: 0.05,
    ground: '#696969',
    accent: '#FFD700',
    accent2: '#1E90FF',
    buildings: { wall: '#8B4513', trim: '#228B22', win: 'rgba(255,215,0,' },
    particles: { debris: '#8B4513', fire: '#FFD700', water: '#1E90FF' },
    ecosystem: { temp: 0.5, food: 0.6, risk: 0.6, disease: 0.2 },
    fx: ['magic', 'fog'],
    epigenetic: { bravery: 1, curiosity: 1 }
  },
  MARIO: {
    name: 'Super Mario',
    skyStart: '#87CEEB', skyEnd: '#4682B4',
    clouds: 0.6, fog: 0,
    ground: '#A0522D',
    accent: '#E52521',
    accent2: '#FFFFFF',
    buildings: { wall: '#E52521', trim: '#A0522D', win: 'rgba(255,255,255,' },
    particles: { debris: '#A0522D', fire: '#E52521', water: '#4169E1' },
    ecosystem: { temp: 0.6, food: 0.7, risk: 0.4, disease: 0.3 },
    fx: ['coins', 'clouds'],
    epigenetic: { playfulness: 1 }
  },
  CRASH: {
    name: 'Crash Bandicoot',
    skyStart: '#2E8B57', skyEnd: '#1a4a2a',
    clouds: 0.5, fog: 0.02,
    ground: '#8B4513',
    accent: '#FF7F50',
    accent2: '#008080',
    buildings: { wall: '#8B4513', trim: '#2E8B57', win: 'rgba(255,127,80,' },
    particles: { debris: '#8B4513', fire: '#FF7F50', water: '#2E8B57' },
    ecosystem: { temp: 0.7, food: 0.5, risk: 0.5, disease: 0.4 },
    fx: ['wumpa', 'crates'],
    epigenetic: { playfulness: 1, bravery: 1 }
  },
  MK: {
    name: 'Mortal Kombat',
    skyStart: '#1C1C1C', skyEnd: '#000000',
    clouds: 0.1, fog: 0.2,
    ground: '#2a1a1a',
    accent: '#B22222',
    accent2: '#00A86B',
    buildings: { wall: '#1a1a1a', trim: '#B22222', win: 'rgba(178,34,34,' },
    particles: { debris: '#333', fire: '#B22222', water: '#8B008B' },
    ecosystem: { temp: 0.2, food: 0.3, risk: 0.9, disease: 0.7 },
    fx: ['fire', 'smoke', 'blood'],
    epigenetic: { bravery: 2 }
  },
  GOTHAM: {
    name: 'Batman: The Animated Series',
    skyStart: '#1C1C2A', skyEnd: '#0a0a14',
    clouds: 0.7, fog: 0.15,
    ground: '#1a1a1a',
    accent: '#1C1C1C',
    accent2: '#4CAF50',
    buildings: { wall: '#2a2a3a', trim: '#1C1C1C', win: 'rgba(76,175,80,' },
    particles: { debris: '#333', fire: '#4CAF50', water: '#90CAF9' },
    ecosystem: { temp: 0.4, food: 0.4, risk: 0.7, disease: 0.3 },
    fx: ['rain', 'fog', 'batSignal'],
    epigenetic: { curiosity: 1, bravery: 1 }
  }
};

export function applyTheme(themeKey, city, kaiju) {
  const theme = NOSTALGIC_THEMES[themeKey];
  if (!theme) return;
  
  city.setPalette(theme.buildings.wall);
  city.env = themeKey;
  
  if (kaiju) {
    kaiju.glowColor = theme.accent;
  }
  
  return theme;
}

export function getThemeById(id) {
  return NOSTALGIC_THEMES[id] || null;
}

export function getAllThemes() {
  return Object.entries(NOSTALGIC_THEMES).map(([id, theme]) => ({
    id,
    name: theme.name,
    accent: theme.accent
  }));
}

export function drawThemeBackground(ctx, width, height, theme, time) {
  if (!theme) return;
  
  const g = ctx.createLinearGradient(0, 0, 0, height);
  g.addColorStop(0, theme.skyStart);
  g.addColorStop(1, theme.skyEnd);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);
  
  // Apply theme-specific FX
  if (theme.fx.includes('fog') && theme.fog > 0) {
    const fg = ctx.createLinearGradient(0, height * 0.5, 0, height);
    fg.addColorStop(0, 'transparent');
    fg.addColorStop(1, 'rgba(20,20,30,' + theme.fog + ')');
    ctx.fillStyle = fg;
    ctx.fillRect(0, height * 0.5, width, height * 0.5);
  }
  
  if (theme.fx.includes('rain')) {
    ctx.strokeStyle = 'rgba(150,170,200,0.2)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 100; i++) {
      const x = (i * 37 + time * 0.5) % width;
      const y = (i * 73 + time * 3) % height;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 2, y + 15);
      ctx.stroke();
    }
  }
  
  if (theme.fx.includes('static')) {
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    for (let i = 0; i < 50; i++) {
      ctx.fillRect(Math.random() * width, Math.random() * height, 2, 2);
    }
  }
  
  if (theme.fx.includes('ash')) {
    ctx.fillStyle = 'rgba(100,90,80,0.4)';
    for (let i = 0; i < 30; i++) {
      const x = (i * 89 + time * 0.3) % width;
      const y = (i * 47 - time * 0.5) % height;
      ctx.beginPath();
      ctx.arc(x, y, 2 + Math.random() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawThemeParticles(ctx, theme, x, y, count) {
  if (!theme || !theme.particles) return;
  
  const colors = [theme.particles.debris, theme.particles.fire, theme.particles.water];
  
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[i % colors.length];
    ctx.globalAlpha = 0.6 + Math.random() * 0.4;
    const size = 3 + Math.random() * 5;
    ctx.fillRect(x + (Math.random() - 0.5) * 20, y + (Math.random() - 0.5) * 20, size, size);
  }
  ctx.globalAlpha = 1;
}
