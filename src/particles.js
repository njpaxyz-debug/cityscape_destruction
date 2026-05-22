// Particle system for debris, explosions, and atmospheric effects
export class ParticleSystem {
  constructor() {
    this.particles = [];
    this.maxParticles = 500;
  }

  emit(config) {
    const count = config.count || 10;
    const emitter = config.emitter || { x: 0, y: 0 };
    
    for (let i = 0; i < count; i++) {
      if (this.particles.length >= this.maxParticles) break;
      
      const angle = config.angle !== undefined ? config.angle : Math.random() * Math.PI * 2;
      const spread = config.spread !== undefined ? config.spread : Math.PI * 2;
      const finalAngle = angle + (Math.random() - 0.5) * spread;
      
      const speed = (config.speed || 100) * (0.5 + Math.random() * 0.5);
      const size = (config.size || 4) * (0.5 + Math.random());
      
      this.particles.push({
        x: emitter.x + ((config.offsetX || 0)) * (Math.random() - 0.5),
        y: emitter.y + ((config.offsetY || 0)) * (Math.random() - 0.5),
        vx: Math.cos(finalAngle) * speed,
        vy: Math.sin(finalAngle) * speed - (config.lift || 50),
        size,
        life: 1,
        maxLife: config.lifetime || 1000,
        color: config.colors ? config.colors[Math.floor(Math.random() * config.colors.length)] : config.color || '#888',
        gravity: config.gravity !== undefined ? config.gravity : 200,
        friction: config.friction !== undefined ? config.friction : 0.98,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 5,
        type: config.type || 'debris',
        glow: config.glow || false,
        trail: config.trail || false
      });
    }
  }

  explodeDebris(x, y, intensity) {
    intensity = intensity || 1;
    this.emit({
      emitter: { x, y },
      count: Math.floor(20 * intensity),
      speed: 150 * intensity,
      spread: Math.PI,
      angle: -Math.PI / 2,
      lift: 100,
      gravity: 350,
      colors: ['#555', '#666', '#777', '#444', '#888', '#333'],
      size: 6,
      lifetime: 1500,
      type: 'debris',
      friction: 0.96
    });
    this.emit({
      emitter: { x, y },
      count: Math.floor(8 * intensity),
      speed: 80 * intensity,
      spread: Math.PI * 2,
      lift: 30,
      gravity: -20,
      colors: ['rgba(150,140,130,0.6)', 'rgba(120,110,100,0.5)', 'rgba(180,170,160,0.4)'],
      size: 15,
      lifetime: 2000,
      type: 'dust',
      friction: 0.95
    });
  }

  emitFire(x, y, count) {
    count = count || 3;
    this.emit({
      emitter: { x, y },
      count: count,
      speed: 40,
      spread: Math.PI * 0.5,
      angle: -Math.PI / 2,
      lift: 60,
      gravity: -30,
      colors: ['#ff4400', '#ff6600', '#ffaa00', '#ffcc00', '#ff3300'],
      size: 8,
      lifetime: 600,
      type: 'fire',
      glow: true
    });
  }

  emitSmoke(x, y, count) {
    count = count || 2;
    this.emit({
      emitter: { x, y },
      count: count,
      speed: 25,
      spread: Math.PI * 0.8,
      angle: -Math.PI / 2,
      lift: 40,
      gravity: -15,
      colors: ['rgba(60,55,50,0.5)', 'rgba(80,70,65,0.4)', 'rgba(50,45,40,0.6)'],
      size: 20,
      lifetime: 2500,
      type: 'smoke',
      friction: 0.97
    });
  }

  emitCryo(x, y, count) {
    count = count || 4;
    this.emit({
      emitter: { x, y },
      count: count,
      speed: 60,
      spread: Math.PI * 2,
      lift: 20,
      gravity: 50,
      colors: ['#aaddff', '#88ccff', '#ffffff', '#66bbff'],
      size: 5,
      lifetime: 1000,
      type: 'ice',
      glow: true
    });
  }

  emitDestructionSpark(x, y) {
    this.emit({
      emitter: { x, y },
      count: 12,
      speed: 200,
      spread: Math.PI * 2,
      lift: 80,
      gravity: 150,
      colors: ['#ffff00', '#ff9900', '#ffcc00', '#ffffff'],
      size: 3,
      lifetime: 400,
      type: 'spark',
      glow: true
    });
  }

  update(dt) {
    const dtSec = dt / 1000;
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.vy += p.gravity * dtSec;
      p.vx *= p.friction;
      p.vy *= p.friction;
      p.x += p.vx * dtSec;
      p.y += p.vy * dtSec;
      p.rotation += p.rotationSpeed * dtSec;
      p.life -= dt / p.maxLife;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  draw(ctx) {
    for (const p of this.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      if (p.glow) {
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'dust' || p.type === 'smoke') {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * p.life);
        grad.addColorStop(0, p.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life * 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'debris') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        const s = p.size * p.life;
        ctx.fillRect(-s / 2, -s / 2, s, s);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  clear() {
    this.particles = [];
  }
}
