import {STYLE_SWATCHES,drawWindows,drawRooftopDetail,drawRubbleDetail,drawDamageOverlay} from './graphics.js';
const STYLES=['glass','brick','stone','stucco','concrete'];
export class City{
  constructor(w,h){this.width=w;this.height=h;this.ground=h-120;this.buildings=[];this.palette='#4a90e2';this.pulse=0;this.env='auto';this._initBuildings();this.resources={bones:0,quartz:0,diamond:0,gold:0,oil:0};}
  _initBuildings(){this.buildings=[];const cnt=14;for(let i=0;i<cnt;i++){const w=35+Math.round(Math.random()*110),h=50+Math.round(Math.random()*230),style=STYLES[Math.floor(Math.random()*STYLES.length)];this.buildings.push({x:i*(this.width/cnt)+15,w,h,style,intact:true,health:100,damage:0,shakeOffset:0,shakeTime:0});}}
  setPalette(col){this.palette=col;}
  setEnv(env){this.env=env;}
  damageAt(x,radius,power){radius=radius||80;power=power||1;for(const b of this.buildings){const cx=b.x+b.w/2;if(Math.abs(cx-x)<radius&&b.intact){b.health-=25*power;b.damage=Math.max(0,(100-b.health)/100);if(b.health<=0){b.intact=false;this._harvestForDamage();}if(b.shakeTime<=0){b.shakeTime=300;}}}}
  _harvestForDamage(){this.resources.bones+=1;this.resources.quartz+=Math.random()<.3?1:0;if(Math.random()<.05)this.resources.diamond+=1;if(Math.random()<.12)this.resources.gold+=1;this.resources.oil+=1;}
  rebuild(){const cost={bones:2,quartz:1,diamond:0,gold:0,oil:1};let rebuilt=0;for(const b of this.buildings){if(!b.intact&&this._canAfford(cost)){this._spend(cost);b.intact=true;b.health=100;b.damage=0;rebuilt++;}}return rebuilt;}
  _canAfford(cost){for(const k in cost)if(this.resources[k]<cost[k])return false;return true;}
  _spend(cost){for(const k in cost)this.resources[k]-=cost[k];}
  update(dt){this.pulse+=dt*.001;for(const b of this.buildings){if(b.shakeTime>0){b.shakeTime-=dt;b.shakeOffset=(Math.random()-.5)*4*Math.min(1,b.shakeTime/100);}else{b.shakeOffset=0;}if(b.intact&&Math.random()<.002)this.resources.bones+=1;}}
  draw(ctx){for(const b of this.buildings){ctx.save();ctx.translate(b.x+b.shakeOffset,0);this._drawBuilding(ctx,b);ctx.restore();}}
  _drawBuilding(ctx,b){const pal=STYLE_SWATCHES[b.style]||STYLE_SWATCHES.glass;const by=this.ground-b.h;ctx.fillStyle=b.intact?pal[0]:'#333';ctx.fillRect(0,by,b.w,b.h);if(b.intact){ctx.fillStyle=pal[2];ctx.fillRect(0,by+b.h-4,b.w,4);drawWindows(ctx,0,by,b.w,b.h,b.style,this.pulse,.75);drawRooftopDetail(ctx,0,by,b.w,b.style,this.pulse);if(b.damage>0){drawDamageOverlay(ctx,0,by,b.w,b.h,b.damage);}}else{drawRubbleDetail(ctx,0,by,b.w,b.h,this.pulse);}}
  getIntactCount(){return this.buildings.filter(b=>b.intact).length;}
  getTotalHealth(){return this.buildings.reduce((sum,b)=>sum+(b.intact?b.health:0),0);}
}
export {STYLE_SWATCHES};
