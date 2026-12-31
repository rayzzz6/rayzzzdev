(()=>{
const d=document,r=d.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const cv=d.createElement('canvas');
cv.id='ascii-bg';cv.setAttribute('aria-hidden','true');
cv.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:-1;pointer-events:none';
d.body.insertBefore(cv,d.body.firstChild);
const ctx=cv.getContext('2d');if(!ctx)return;
const off=d.createElement('canvas'),oc=off.getContext('2d',{willReadFrequently:true});
const RAMP=' .:-=+*#%@';
const FL=[
{x:.88,y:.30,s:1,rot:-.25,ph:0,bend:.35,par:3},
{x:.10,y:.66,s:.92,rot:.55,ph:2.1,bend:-.3,par:4.5},
{x:.56,y:.93,s:.62,rot:1.25,ph:4.2,bend:.1,par:2}
];
let scale=1,cols=0,rows=0,W=0,H=0,R=0,CW=9,CH=16,FS=15,dpr=1;
let rgb=[182,154,255],hi=[220,205,255],aK=.42;
let mx=.5,my=.5,tx=.5,ty=.5,pxp=-9999,pyp=-9999,last=0,slow=0;
const parts=[],buckets=Array.from({length:10},()=>[]);

function readTheme(){
  const light=r.dataset.theme==='light';
  const ac=getComputedStyle(r).getPropertyValue('--ac').trim();
  const m=/^#([0-9a-f]{6})$/i.exec(ac);
  if(m){const n=parseInt(m[1],16);rgb=[(n>>16)&255,(n>>8)&255,n&255]}
  hi=light?rgb.map(v=>Math.round(v*.7)):rgb.map(v=>Math.round(v+(255-v)*.55));
  aK=light?.32:.42;
}
function resize(){
  dpr=Math.min(devicePixelRatio||1,1.5);
  const w=innerWidth,h=innerHeight,mob=w<700;
  FS=Math.round((mob?12:15)*scale);CW=FS*.6;CH=Math.round(FS*1.08);
  cols=Math.ceil(w/CW);rows=Math.ceil(h/CH);
  off.width=cols;off.height=rows;
  cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.font=FS+'px "JetBrains Mono",ui-monospace,monospace';
  ctx.textBaseline='top';
  W=cols;H=rows*CH/CW;R=Math.min(W,H)*(mob?.5:.34);
  if(!parts.length)for(let i=0;i<70;i++)parts.push({x:Math.random(),y:Math.random(),v:.4+Math.random(),ph:Math.random()*6.28});
}
function petal(len,wid,br){
  const g=oc.createLinearGradient(0,0,len,0);
  g.addColorStop(0,'rgba(255,255,255,'+(.12*br)+')');
  g.addColorStop(.4,'rgba(255,255,255,'+(.5*br)+')');
  g.addColorStop(1,'rgba(255,255,255,'+(.9*br)+')');
  oc.fillStyle=g;oc.beginPath();oc.moveTo(0,0);
  oc.bezierCurveTo(len*.25,-wid*1.15,len*.72,-wid,len,0);
  oc.bezierCurveTo(len*.72,wid,len*.25,wid*1.15,0,0);
  oc.closePath();oc.fill();
  oc.lineWidth=.45;oc.strokeStyle='rgba(255,255,255,'+(.65*br)+')';oc.stroke();
  oc.lineWidth=.3;oc.strokeStyle='rgba(255,255,255,'+(.3*br)+')';
  oc.beginPath();oc.moveTo(len*.12,0);oc.lineTo(len*.88,0);oc.stroke();
}
function flower(f,t){
  const sy=-Math.min(scrollY||0,2200)*.004*f.s;
  const px=f.x*W+(mx-.5)*f.par*2,py=f.y*H+(my-.5)*f.par+sy;
  const rad=R*f.s,sw=Math.sin(t*.0006+f.ph),b=1+Math.sin(t*.0011+f.ph)*.045;
  const bx=px+f.bend*rad*.6+sw*rad*.2,by=H+6;
  oc.lineCap='round';oc.strokeStyle='rgba(255,255,255,.4)';oc.lineWidth=Math.max(.7,rad*.045);
  oc.beginPath();oc.moveTo(px,py);
  oc.quadraticCurveTo(px+f.bend*rad+sw*rad*.12,py+(H-py)*.5,bx,by);oc.stroke();
  if(H-py>rad*.8){
    oc.save();oc.translate(px+f.bend*rad*.35,py+(H-py)*.42);
    oc.rotate(Math.PI/2+(f.bend>0?-.9:.9)+sw*.06);petal(rad*.9,rad*.13,.55);oc.restore();
  }
  oc.save();oc.translate(px+rad*.95,py-rad*.55);oc.rotate(-1.15+sw*.05);
  petal(rad*.55,rad*.11,.8);oc.rotate(.12);petal(rad*.5,rad*.1,.6);oc.restore();
  oc.save();oc.translate(px,py);oc.rotate(f.rot+sw*.06);oc.scale(1,.8);
  for(let ring=0;ring<2;ring++)for(let k=0;k<3;k++){
    oc.save();
    oc.rotate(ring*Math.PI/3+k*Math.PI*2/3+Math.sin(t*.0009+k*1.7+f.ph)*.04);
    petal(rad*(ring?.74:1)*b,rad*(ring?.3:.27),ring?.8:1);
    oc.restore();
  }
  for(let k=0;k<6;k++){
    const a=-1.2+k*.4+Math.sin(t*.001+k+f.ph)*.04,L=rad*(.5+.08*(k%3)),ex=Math.cos(a)*L,ey=Math.sin(a)*L;
    oc.strokeStyle='rgba(255,255,255,.35)';oc.lineWidth=Math.max(.5,rad*.012);
    oc.beginPath();oc.moveTo(0,0);oc.lineTo(ex,ey);oc.stroke();
    oc.fillStyle='rgba(255,255,255,.55)';oc.beginPath();
    oc.ellipse(ex,ey,rad*.045,rad*.02,a,0,Math.PI*2);oc.fill();
  }
  oc.restore();
}
function frame(t){
  mx+=(tx-mx)*.04;my+=(ty-my)*.04;
  oc.globalCompositeOperation='source-over';oc.setTransform(1,0,0,1,0,0);
  oc.fillStyle='#000';oc.fillRect(0,0,cols,rows);
  oc.setTransform(1,0,0,CW/CH,0,0);oc.globalCompositeOperation='lighter';
  for(const f of FL)flower(f,t);
  oc.fillStyle='rgba(255,255,255,.95)';
  for(const p of parts){
    const y=(((p.y-t*p.v*.00012)%1)+1)%1,x=p.x+Math.sin(t*.0006+p.ph)*.015;
    oc.fillRect(x*W,y*H,1.1,1.1);
  }
  const data=oc.getImageData(0,0,cols,rows).data;
  for(const bk of buckets)bk.length=0;
  const gl=fine&&pxp>-999,mcx=pxp/CW,mcy=pyp/CH,k=CH/CW,ts=(t/150)|0;
  for(let y=0,i=0;y<rows;y++)for(let x=0;x<cols;x++,i+=4){
    let v=data[i]/255;
    if(gl){const dx=x-mcx,dy=(y-mcy)*k,q=dx*dx+dy*dy;if(q<260)v+=.55*(1-q/260)}
    if(v>.05){
      const hs=(Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(ts,1274126177))>>>0;
      v+=((hs%97)/97-.5)*.1;
    }
    let l=Math.floor(Math.pow(v>0?v:0,.8)*9.99);
    if(l>9)l=9;
    if(l<1)continue;
    buckets[l].push(x*CW,y*CH);
  }
  ctx.clearRect(0,0,innerWidth,innerHeight);
  for(let l=1;l<10;l++){
    const bk=buckets[l];if(!bk.length)continue;
    const c=l>=8?hi:rgb;
    ctx.fillStyle='rgba('+c[0]+','+c[1]+','+c[2]+','+(aK*(.22+l*.085)).toFixed(3)+')';
    const ch=RAMP[l];
    for(let j=0;j<bk.length;j+=2)ctx.fillText(ch,bk[j],bk[j+1]);
  }
}
function loop(t){
  requestAnimationFrame(loop);
  if(d.hidden||t-last<50)return;
  last=t;
  const s=performance.now();frame(t);
  const dt=performance.now()-s;
  slow=dt>22?slow+1:Math.max(0,slow-1);
  if(slow>25&&scale<1.6){scale*=1.25;slow=0;resize()}
}
readTheme();resize();
let rt;
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{resize();if(rm)frame(1500)},150)});
new MutationObserver(()=>{readTheme();if(rm)frame(1500)}).observe(r,{attributes:true,attributeFilter:['data-theme']});
if(rm){frame(1500)}else{
  addEventListener('pointermove',e=>{tx=e.clientX/innerWidth;ty=e.clientY/innerHeight;pxp=e.clientX;pyp=e.clientY},{passive:true});
  addEventListener('pointerleave',()=>{pxp=pyp=-9999});
  requestAnimationFrame(loop);
}
})();
