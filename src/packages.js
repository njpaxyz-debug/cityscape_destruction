export const ENV_PRESETS = {
  auto: {name:'AUTO', skyStart:'#081428', skyEnd:'#05202e', clouds:0.2, fog:0.01},
  clear: {name:'CLEAR', skyStart:'#0b2745', skyEnd:'#062337', clouds:0.12, fog:0},
  dusk: {name:'DUSK', skyStart:'#231f40', skyEnd:'#0d233c', clouds:0.38, fog:0.04},
  storm: {name:'STORM', skyStart:'#101926', skyEnd:'#08161f', clouds:0.82, fog:0.12},
  neon: {name:'NEON', skyStart:'#12182d', skyEnd:'#04101c', clouds:0.25, fog:0.05}
};

export const STYLE_SWATCHES = {
  glass: ['#00d4ff', '#74b9ff', '#141828'],
  brick: ['#a04d2c', '#e67e22', '#341e14'],
  stone: ['#d4c8a0', '#6c757d', '#22201a'],
  stucco: ['#ffd27a', '#ffb86b', '#2a2418'],
  concrete: ['#95a5a6', '#6b7d8d', '#1e2028']
};

export const DESIGN_PACKAGES = [
  {id:'starter', name:'Metro Starter', cost:0, style:'glass', district:'tech', environment:'auto', density:1, tag:'BASE'},
  {id:'neon', name:'Neon Nights', cost:2, style:'glass', district:'tech', environment:'neon', density:3, tag:'GLOW'},
  {id:'harbor', name:'Harbor Industry', cost:3, style:'concrete', district:'industrial', environment:'storm', density:3, tag:'HEAVY'},
  {id:'royal', name:'Royal Quarter', cost:4, style:'stone', district:'cultural', environment:'dusk', density:2, tag:'LUXE'},
  {id:'sunset', name:'Sunset Boulevard', cost:3, style:'stucco', district:'residential', environment:'dusk', density:2, tag:'WARM'},
  {id:'brickworks', name:'Brickworks Row', cost:2, style:'brick', district:'industrial', environment:'clear', density:4, tag:'CLASSIC'}
].map(pkg => ({
  ...pkg,
  palette: STYLE_SWATCHES[pkg.style] || ['#4a90e2','#1e2438','#d6e8ff']
}));

export const TZ_THEMES = {
  'America/New_York':   {name:'NEW YORK',   wall:'#2a1e14', trim:'#3a2e20', win:'rgba(255,232,140,', style:'brick'},
  'America/Chicago':    {name:'CHICAGO',    wall:'#1e2028', trim:'#2a2c38', win:'rgba(160,210,255,', style:'glass'},
  'America/Los_Angeles':{name:'LOS ANGELES',wall:'#2a2418', trim:'#cfc5a0', win:'rgba(255,215,100,', style:'stucco'},
  'Europe/London':      {name:'LONDON',     wall:'#1a1e28', trim:'#282e3a', win:'rgba(140,200,255,', style:'stone'},
  'Asia/Tokyo':         {name:'TOKYO',      wall:'#141828', trim:'#1e243a', win:'rgba(0,235,255,', style:'glass'},
  'Asia/Dubai':         {name:'DUBAI',      wall:'#1e2028', trim:'#c8b880', win:'rgba(255,215,60,', style:'glass'}
};

export function getCityTheme(timeZone) {
  try {
    const tz = timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (TZ_THEMES[tz]) return TZ_THEMES[tz];
    for (const key of Object.keys(TZ_THEMES)) {
      if (tz.startsWith(key.split('/')[0])) return TZ_THEMES[key];
    }
  } catch (error) {
    // fallback
  }
  return {name:'METROPOLIS', wall:'#141828', trim:'#1e2438', win:'rgba(160,210,255,', style:'glass'};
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
