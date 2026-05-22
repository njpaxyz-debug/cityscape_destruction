// Centralized animation and timing system
export class AnimationController{
  constructor(){
    this.animations=[];this.time=0;this.timeScale=1;this.screenShake={intensity:0,duration:0,x:0,y:0};this.slowMo={active:false,remaining:0,duration:0};
  }
  add(anim){this.animations.push(anim);return anim;}
  remove(anim){const idx=this.animations.indexOf(anim);if(idx!==-1)this.animations.splice(idx,1);}
  update(dt){const scaledDt=this.timeScale*dt;this.time+=scaledDt;for(let i=this.animations.length-1;i>=0;i--){const a=this.animations[i];if(a.update)this.animations[i].update(scaledDt,this.time);if(a.done)this.animations.splice(i,1);}if(this.screenShake.duration>0){this.screenShake.duration-=dt;const prog=this.screenShake.duration/this.screenShake.maxDuration;this.screenShake.x=(Math.random()-.5)*this.screenShake.intensity*prog;this.screenShake.y=(Math.random()-.5)*this.screenShake.intensity*prog;}else{this.screenShake.x=0;this.screenShake.y=0;}if(this.slowMo.active){this.slowMo.remaining-=dt;if(this.slowMo.remaining<=0){this.slowMo.active=false;this.timeScale=1;}}}
  triggerShake(intensity,duration){this.screenShake={intensity,duration,maxDuration:duration};
  }
  triggerSlowMo(duration,speed){this.slowMo={active:true,remaining:duration,duration,duration};this.timeScale=speed||.25;
  }
  easeInOut(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}
  easeOutElastic(t){const c4=(2*Math.PI)/3;return t===0?0:t===1?1:Math.pow(2,-10*t)*Math.sin((t*c4-c4/4)*c4)+1;}
  easeOutBack(t){const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2);}
  lerp(a,b,t){return a+(b-a)*t;}
  lerpColor(a,b,t){const ah=parseInt(a.replace('#',''),16),bh=parseInt(b.replace('#',''),16);const ar=(ah>>16)&0xff,ag=(ah>>8)&0xff,ab=ah&0xff,br=(bh>>16)&0xff,bg=(bh>>8)&0xff,bb=bh&0xff;const rr=Math.round(this.lerp(ar,br,t)),rg=Math.round(this.lerp(ag,bg,t)),rb=Math.round(this.lerp(ab,bb,t));return'rgb('+rr+','+rg+','+rb+')';}
}
export function createBuildingAnim(b,type,controller){switch(type){
  case'collapse':return controller.add({target:b,startY:b.y,endY:b.y+50,startRot:0,endRot:(Math.random()-.5)*.3,duration:800,elapsed:0,done:false,update(dt){this.elapsed+=dt;const t=Math.min(1,this.elapsed/this.duration);this.target.y=controller.easeOutBack(t);this.target.rotation=controller.lerp(this.startRot,this.endRot,t);if(t>=1)this.done=true;}});
  case'flash':return controller.add({target:b,flashIntensity:1,duration:200,elapsed:0,done:false,update(dt){this.elapsed+=dt;this.flashIntensity=1-this.elapsed/this.duration;if(this.elapsed>=this.duration)this.done=true;}});
  default:return null;
}}
export function createKaijuAttackAnim(kaiju,controller){return controller.add({kaiju,phase:0,duration:500,elapsed:0,done:false,update(dt){this.elapsed+=dt;this.phase=Math.min(1,this.elapsed/this.duration)*Math.PI*2;kaiju.attackPhase=this.phase;if(this.elapsed>=this.duration)this.done=true;}});}
export function createParticleAnim(particle,x,y,targetX,targetY,controller){return controller.add({particle,x,y,targetX,targetY,duration:300,elapsed:0,done:false,update(dt){this.elapsed+=dt;const t=Math.min(1,this.elapsed/this.duration);const curved=controller.easeOutElastic(t);this.particle.x=controller.lerp(this.x,this.targetX,curved);this.particle.y=controller.lerp(this.y,this.targetY,curved);if(t>=1)this.done=true;}});}
export function tween(from,to,duration,fn,controller){return controller.add({from,to,current:from,duration,elapsed:0,done:false,update(dt){this.elapsed+=dt;const t=Math.min(1,this.elapsed/this.duration);this.current=fn(this.from,this.to,t);if(this.elapsed>=this.duration)this.done=true;}});}
export function sequence(anims,controller){let idx=0;const seq={anims,idx,done:false,_next(){if(this.idx<this.anims.length){const curr=this.anims[this.idx++];controller.add(curr);}}};controller.add({seq,update(dt){if(seq.idx<seq.anims.length)seq._next();else seq.done=true;}});return seq;}
