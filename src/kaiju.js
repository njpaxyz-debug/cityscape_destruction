const KAIJU_TYPES = {
  rex: { name: 'Giga-Rex', baseColor: '#1e5c1e', accentColor: '#2ecc71', eyeColor: '#ff3366', glowColor: '#ff3366', sizeMult: 1.2, shape: 'standard' },
  shadow: { name: 'Shadowfang', baseColor: '#1a1a3e', accentColor: '#6c3483', eyeColor: '#ff1111', glowColor: '#ff1111', sizeMult: 1, shape: 'wolf' },
  pyro: { name: 'Pyro-Saur', baseColor: '#5a1a0a', accentColor: '#e74c3c', eyeColor: '#ff9f43', glowColor: '#ff6b00', sizeMult: 1.15, shape: 'standard', fiery: true },
  kraken: { name: 'Kraken', baseColor: '#1a0a3e', accentColor: '#6c3483', eyeColor: '#1abc9c', glowColor: '#00ffcc', sizeMult: 1.3, shape: 'kraken' },
  golem: { name: 'Golemzilla', baseColor: '#3a3a3a', accentColor: '#7f8c8d', eyeColor: '#e74c3c', glowColor: '#ff0000', sizeMult: 1.4, shape: 'golem' },
  thnd: { name: 'Thunderwing', baseColor: '#3a2a0a', accentColor: '#f39c12', eyeColor: '#00d4ff', glowColor: '#00aaff', sizeMult: 0.9, shape: 'wing' },
  cycl: { name: 'Cycloptron', baseColor: '#1a2a3a', accentColor: '#34495e', eyeColor: '#00d4ff', glowColor: '#00ffff', sizeMult: 1.25, shape: 'cyborg' },
  frost: { name: 'Frostback', baseColor: '#1a3a5a', accentColor: '#74b9ff', eyeColor: '#00d4ff', glowColor: '#00ccff', sizeMult: 1.35, shape: 'bear', cryo: true }
};

export class Kaiju {
  constructor(x, y, type) {
    this.x = x || 100;
    this.y = y || 200;
    this.type = type || 'rex';
    this.baseSize = 120;
    this.vx = 1.2;
    this.vy = 0;
    this.attacking = false;
    this.attackPhase = 0;
    this.idlePhase = 0;
    this.glow = 0;
    this.fireTimer = 0;
    this.breathTrail = [];
    this._initType();
  }

  _initType() {
    const t = KAIJU_TYPES[this.type] || KAIJU_TYPES.rex;
    Object.assign(this, t);
    this.size = this.baseSize * t.sizeMult;
  }

  setType(type) {
    this.type = type;
    this._initType();
    this.breathTrail = [];
  }

  spawn(x, y) {
    this.x = x !== undefined ? x : this.x;
    this.y = y !== undefined ? y : this.y;
    this.attacking = false;
    this.glow = 0;
    this.breathTrail = [];
  }

  toggleAttack() {
    this.attacking = !this.attacking;
    if (this.attacking) this.attackPhase = 0;
  }

  update(dt, bounds) {
    this.idlePhase += dt * 0.005;
    this.fireTimer += dt;
    
    if (this.attacking) {
      this.attackPhase += dt * 0.008;
      this.x += this.vx * dt * 0.06;
      this.glow = Math.min(1, this.glow + dt * 0.002);
      
      // Generate particle events for fire/cryo types
      if (this.fiery && this.fireTimer > 80) {
        this.fireTimer = 0;
        return { emitFire: true, x: this.x + this.size * 0.6, y: this.y - this.size * 0.1 };
      }
      if (this.cryo && this.fireTimer > 100) {
        this.fireTimer = 0;
        return { emitCryo: true, x: this.x + this.size * 0.6, y: this.y - this.size * 0.1 };
      }
    } else {
      this.x += Math.sin(this.idlePhase) * 0.3;
      this.glow = Math.max(0, this.glow - dt * 0.003);
    }
    
    if (this.x > bounds.width + 200) this.x = -200;
    return null;
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    
    const wob = Math.sin(this.idlePhase) * 4;
    const attackWob = this.attacking ? Math.sin(this.attackPhase * 2) * 6 : 0;
    
    if (this.glow > 0) {
      ctx.shadowColor = this.glowColor;
      ctx.shadowBlur = 20 * this.glow;
    }
    
    ctx.fillStyle = this.baseColor;
    this._drawShape(ctx, wob + attackWob);
    
    if (this.fiery || this.cryo) {
      this._drawElementalBreath(ctx);
    }
    
    this._drawEyes(ctx, wob);
    ctx.restore();
  }

  _drawShape(ctx, wob) {
    switch (this.shape) {
      case 'wolf': this._drawWolf(ctx, wob); break;
      case 'kraken': this._drawKraken(ctx, wob); break;
      case 'golem': this._drawGolem(ctx, wob); break;
      case 'wing': this._drawWing(ctx, wob); break;
      case 'cyborg': this._drawCyborg(ctx, wob); break;
      case 'bear': this._drawBear(ctx, wob); break;
      default: this._drawStandard(ctx, wob);
    }
  }

  _drawStandard(ctx, wob) {
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 0.6 + wob, this.size * 0.4 + wob * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = this.accentColor;
    ctx.beginPath();
    ctx.ellipse(-this.size * 0.3, -this.size * 0.15, this.size * 0.15, this.size * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawWolf(ctx, wob) {
    ctx.beginPath();
    ctx.moveTo(-this.size * 0.5, 0);
    ctx.lineTo(0, -this.size * 0.6 - wob);
    ctx.lineTo(this.size * 0.5, 0);
    ctx.lineTo(0, this.size * 0.3 + wob);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = this.accentColor;
    ctx.beginPath();
    ctx.moveTo(-this.size * 0.15, -this.size * 0.25);
    ctx.lineTo(this.size * 0.15, -this.size * 0.25);
    ctx.stroke();
  }

  _drawKraken(ctx, wob) {
    ctx.beginPath();
    ctx.ellipse(0, -this.size * 0.2, this.size * 0.5 + wob, this.size * 0.35 + wob * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      const wx = Math.cos(a) * this.size * 0.4;
      const wy = Math.sin(a) * this.size * 0.2 - this.size * 0.2;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.quadraticCurveTo(
        Math.cos(a) * this.size * 0.7,
        Math.sin(a) * this.size * 0.5 + wob,
        Math.cos(a) * this.size * 0.8,
        this.size * 0.4 + wob
      );
      ctx.lineWidth = 8;
      ctx.strokeStyle = this.baseColor;
      ctx.stroke();
    }
  }

  _drawGolem(ctx, wob) {
    ctx.fillRect(-this.size * 0.4, -this.size * 0.6 - wob, this.size * 0.8, this.size * 0.8);
    ctx.fillStyle = this.accentColor;
    ctx.fillRect(-this.size * 0.15, -this.size * 0.7 - wob, this.size * 0.3, this.size * 0.3);
  }

  _drawWing(ctx, wob) {
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 0.4 + wob, this.size * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = this.accentColor;
    // Left wing
    ctx.beginPath();
    ctx.moveTo(-this.size * 0.6, -this.size * 0.2);
    ctx.lineTo(-this.size * 1.2, -this.size * 0.5 - wob);
    ctx.lineTo(-this.size * 0.6, this.size * 0.2);
    ctx.closePath();
    ctx.fill();
    // Right wing
    ctx.beginPath();
    ctx.moveTo(this.size * 0.6, -this.size * 0.2);
    ctx.lineTo(this.size * 1.2, -this.size * 0.5 - wob);
    ctx.lineTo(this.size * 0.6, this.size * 0.2);
    ctx.closePath();
    ctx.fill();
  }

  _drawCyborg(ctx, wob) {
    ctx.fillRect(-this.size * 0.4, -this.size * 0.5 - wob, this.size * 0.8, this.size * 0.7);
    ctx.fillStyle = this.glowColor;
    ctx.fillRect(-this.size * 0.35, -this.size * 0.4 - wob, this.size * 0.7, this.size * 0.15);
    ctx.fillStyle = '#666';
    ctx.fillRect(-this.size * 0.2, -this.size * 0.55 - wob, this.size * 0.4, this.size * 0.2);
    // Mechanical details
    ctx.fillStyle = '#444';
    ctx.fillRect(-this.size * 0.35, this.size * 0.1, 6, 10);
    ctx.fillRect(this.size * 0.35 - 6, this.size * 0.1, 6, 10);
  }

  _drawBear(ctx, wob) {
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 0.5 + wob, this.size * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = this.baseColor;
    // Ears
    ctx.beginPath();
    ctx.ellipse(-this.size * 0.4, -this.size * 0.3, this.size * 0.15, this.size * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(this.size * 0.4, -this.size * 0.3, this.size * 0.15, this.size * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawEyes(ctx, wob) {
    ctx.fillStyle = this.eyeColor;
    ctx.shadowColor = this.eyeColor;
    ctx.shadowBlur = 5;
    if (this.shape === 'cyborg') {
      ctx.fillRect(-this.size * 0.2, -this.size * 0.4 - wob, this.size * 0.4, this.size * 0.1);
    } else if (this.shape === 'golem') {
      ctx.fillRect(-this.size * 0.25, -this.size * 0.55 - wob, this.size * 0.12, this.size * 0.12);
      ctx.fillRect(this.size * 0.13, -this.size * 0.55 - wob, this.size * 0.12, this.size * 0.12);
    } else {
      ctx.beginPath();
      ctx.arc(-this.size * 0.15, -this.size * 0.2 + wob * 0.3, this.size * 0.05, 0, Math.PI * 2);
      ctx.arc(this.size * 0.15, -this.size * 0.2 + wob * 0.3, this.size * 0.05, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawElementalBreath(ctx) {
    ctx.save();
    ctx.translate(this.size * 0.5, -this.size * 0.1);
    const phase = Date.now() * 0.01;
    const f = 0.3 + Math.sin(phase) * 0.3 + 0.3;
    
    if (this.fiery) {
      const grad = ctx.createLinearGradient(0, 0, this.size * 0.8, 0);
      grad.addColorStop(0, `rgba(255,200,50,${f})`);
      grad.addColorStop(0.5, `rgba(255,100,0,${f * 0.8})`);
      grad.addColorStop(1, `rgba(200,50,0,${f * 0.4})`);
      ctx.fillStyle = grad;
    } else if (this.cryo) {
      const grad = ctx.createLinearGradient(0, 0, this.size * 0.8, 0);
      grad.addColorStop(0, `rgba(150,220,255,${f})`);
      grad.addColorStop(0.5, `rgba(100,180,255,${f * 0.8})`);
      grad.addColorStop(1, `rgba(200,240,255,${f * 0.4})`);
      ctx.fillStyle = grad;
    }
    
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(this.size * 0.8, this.size * 0.15 * Math.sin(phase));
    ctx.lineTo(this.size * 0.8 + Math.sin(phase * 2) * 5, 0);
    ctx.lineTo(this.size * 0.8, -this.size * 0.15 * Math.sin(phase));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  getAttackHitboxes() {
    return [{ x: this.x + this.size * 0.3, y: this.y - this.size * 0.3, w: this.size * 0.5, h: this.size * 0.6 }];
  }
}

export { KAIJU_TYPES };
