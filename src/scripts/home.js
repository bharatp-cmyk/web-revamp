// HOMEPAGE INTERACTIONS. Each block is labelled with the section it drives:
// hero art · message · loop (labels + travelling light) · ways to work · sectors · our work · services · people · particles.
import Lenis from 'lenis';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let VH=innerHeight,VW=innerWidth,SY=scrollY,M={};
const markW=()=>Math.min(VW*(VW<760?.86:.44),720);

/* smooth scroll + in-page menu links */
let lenis=null;
if(!RM){lenis=new Lenis({lerp:.1,smoothWheel:true});}
const jumpOff=h=>h==='#how'?VH*.95:0;
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="#"]');if(!a)return;const u=new URL(a.href,location.href);if(u.pathname!==location.pathname||!u.hash)return;const t=document.getElementById(u.hash.slice(1));if(!t)return;e.preventDefault();history.replaceState(null,'',u.hash);
  if(lenis)lenis.scrollTo(t,{offset:jumpOff(u.hash)});else window.scrollTo({top:t.getBoundingClientRect().top+scrollY+jumpOff(u.hash)})});

/* section rail */
const rail=$('#rail'),rs=$$('[data-rail]');
rail.innerHTML=rs.map(s=>`<a href="#${s.id}"><span>${s.dataset.rail}</span><i></i></a>`).join('');const ra=$$('a',rail);

/* ===== 1 · hero art: people (left) and AI (right) stream into one figure-eight and change colour where they meet ===== */
const HA=(()=>{const c=$('#heroArt');if(!c)return{frame(){}};const g=c.getContext('2d');let S=0,dpr=1,last=0,emit=0,flash=0,parts=[];
  const VIO=[138,92,246],CYN=[22,196,238],BLU=[7,81,255];
  const people=[150,168,186,204,222].map((d,i)=>({a:d*Math.PI/180,r:.40,k:i})),ai=[[-46,.40],[-23,.42],[0,.40],[23,.42],[46,.40],[-12,.30],[14,.30]].map(([d,r],i)=>({a:d*Math.PI/180,r,k:i}));
  const links=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,1],[5,6],[6,3],[6,2],[2,5],[6,4]];
  function size(){const r=c.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);S=r.width;c.width=S*dpr;c.height=S*dpr;g.setTransform(dpr,0,0,dpr,0,0)}
  const CX=()=>S*.5,CY=()=>S*.52,A=()=>S*.27;
  const L=t=>{const s=Math.sin(t),co=Math.cos(t),d=1+s*s;return[CX()+A()*co/d,CY()+A()*s*co/d]};
  const pos=(n,t)=>{const b=Math.sin(t*1.3+n.k*1.7)*S*.006;return[CX()+Math.cos(n.a)*n.r*S,CY()+Math.sin(n.a)*n.r*S+b]};
  const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k|0);
  function spawn(t){const isP=parts.length%2===0,src=isP?people[(Math.random()*people.length)|0]:ai[(Math.random()*5)|0];
    parts.push({p:isP,n:src,u:0,t:isP?Math.PI:0,ph:0,life:0,col:isP?VIO:CYN,k:0,h:[],cr:false,w:.6+Math.random()*.7,lane:(Math.random()-.5)*S*.012})}
  function step(dt,t){emit+=dt;while(emit>.11){emit-=.11;if(parts.length<130)spawn(t)}
    flash=Math.max(0,flash-dt*1.4);
    for(const q of parts){let x,y;
      if(q.ph===0){q.u+=dt/1.5;const [gx,gy]=pos(q.n,t),[ex,ey]=L(q.t),mx=(gx+ex)/2,my=(gy+ey)/2,nx=-(ey-gy),ny=ex-gx,cl=Math.hypot(nx,ny)||1,bend=(q.p?-1:1)*S*.08;
        const cxp=mx+nx/cl*bend,cyp=my+ny/cl*bend,u=ease(clamp(q.u)),iu=1-u;x=iu*iu*gx+2*iu*u*cxp+u*u*ex;y=iu*iu*gy+2*iu*u*cyp+u*u*ey;if(q.u>=1)q.ph=1}
      else{const pt=q.t;q.t+=dt*.95;q.life+=dt;[x,y]=L(q.t);const nxl=x-CX(),nyl=y-CY();x+=nyl*0;y+=q.lane;
        const a1=Math.cos(pt),a2=Math.cos(q.t);if(a1*a2<0){q.cr=true;flash=Math.min(1,flash+.12)}if(q.cr)q.k=Math.min(1,q.k+dt*1.6)}
      q.h.push([x,y]);if(q.h.length>9)q.h.shift()}
    parts=parts.filter(q=>q.life<7.5)}
  function draw(t){g.clearRect(0,0,S,S);
    /* meeting glow */
    const gr=g.createRadialGradient(CX(),CY(),0,CX(),CY(),S*.2);gr.addColorStop(0,`rgba(7,81,255,${.10+flash*.22})`);gr.addColorStop(1,'rgba(7,81,255,0)');g.fillStyle=gr;g.fillRect(0,0,S,S);
    /* the figure-eight */
    g.beginPath();for(let i=0;i<=240;i++){const[x,y]=L(i/240*Math.PI*2);i?g.lineTo(x,y):g.moveTo(x,y)}
    const lg=g.createLinearGradient(CX()-A(),0,CX()+A(),0);lg.addColorStop(0,'rgba(138,92,246,.16)');lg.addColorStop(.5,'rgba(7,81,255,.22)');lg.addColorStop(1,'rgba(22,196,238,.18)');
    g.strokeStyle=lg;g.lineWidth=S*.045;g.lineCap='round';g.stroke();g.strokeStyle='rgba(7,81,255,.22)';g.lineWidth=1.2;g.stroke();
    /* AI network */
    const ap=ai.map(n=>pos(n,t));g.lineWidth=1.2;
    links.forEach(([a,b],i)=>{g.strokeStyle='rgba(22,196,238,.35)';g.beginPath();g.moveTo(...ap[a]);g.lineTo(...ap[b]);g.stroke();
      const f=(t*.5+i*.37)%1,px=ap[a][0]+(ap[b][0]-ap[a][0])*f,py=ap[a][1]+(ap[b][1]-ap[a][1])*f;g.fillStyle='rgba(22,196,238,.9)';g.beginPath();g.arc(px,py,S*.004,0,7);g.fill()});
    ap.forEach(([x,y],i)=>{const r=S*(i>4?.016:.022),pul=1+.12*Math.sin(t*2+i);g.fillStyle='#fff';g.beginPath();g.arc(x,y,r*1.9,0,7);g.fill();g.strokeStyle='rgba(22,196,238,.35)';g.stroke();
      g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillStyle=i%2?'#16C4EE':'#0598C2';const z=r*pul;g.beginPath();g.roundRect(-z/1.3,-z/1.3,z*1.54,z*1.54,z*.35);g.fill();g.restore()});
    /* people */
    people.forEach((n,i)=>{const[x,y]=pos(n,t),r=S*.052;g.fillStyle='#fff';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='rgba(138,92,246,.3)';g.lineWidth=1.2;g.stroke();
      const tone=['#8A5CF6','#6E45E0','#B597FF','#7A45F0','#9D7BFA'][i];g.save();g.beginPath();g.arc(x,y,r-2,0,7);g.clip();
      g.fillStyle=tone;g.beginPath();g.ellipse(x,y+r*.78,r*.62,r*.52,0,Math.PI,0);g.fill();g.fillRect(x-r*.62,y+r*.78,r*1.24,r);
      g.fillStyle=['#F2C1A0','#E8B48F','#FFD9C2','#C98F6B','#F2C1A0'][i];g.beginPath();g.arc(x,y-r*.12,r*.3,0,7);g.fill();g.restore()});
    /* particles with short trails */
    for(const q of parts){const col=mix(q.col,BLU,q.k),fade=q.ph?clamp((7.5-q.life)/1.2):clamp(q.u*3);const h=q.h;
      for(let i=1;i<h.length;i++){g.strokeStyle=`rgba(${col},${(i/h.length)*.5*fade})`;g.lineWidth=S*.006*q.w;g.beginPath();g.moveTo(...h[i-1]);g.lineTo(...h[i]);g.stroke()}
      const[x,y]=h[h.length-1];g.fillStyle=`rgba(${col},${.95*fade})`;g.beginPath();g.arc(x,y,S*.0055*(q.w+.3),0,7);g.fill()}
    /* centre spark */
    g.fillStyle=`rgba(255,255,255,${.6+flash*.4})`;g.beginPath();g.arc(CX(),CY(),S*(.008+flash*.006),0,7);g.fill()}
  size();addEventListener('resize',size);
  if(RM){for(let k=0;k<400;k++)step(.05,k*.05);draw(0)}
  return{frame(time){if(RM||SY>VH*1.1)return;const t=time/1000,dt=Math.min(.05,t-last||0);last=t;step(dt,t);draw(t)}}})();

/* ===== 2 · message: words light up, client tiles appear ===== */
const tw=$('#tw');{let h='';tw.childNodes.forEach(n=>{const em=n.nodeType!==3;(n.textContent||'').split(/(\s+)/).forEach(w=>{if(!w)return;h+=/^\s+$/.test(w)?w:`<span${em?' class="k"':''}>${w.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span>`})});tw.innerHTML=h}
const tws=$$('span',tw),msg=$('#message');

/* ===== 3 · loop: labels sit beside the ring, a light travels the loop and each label appears as the light reaches it ===== */
const nodes=$$('.node'),lines=$('#lines');let LAP=0,ORDER=null;
const DIAG=[[-1,-1],[1,1],[1,-1],[-1,1]].map(([x,y])=>[x*Math.SQRT1_2,y*Math.SQRT1_2]);/* TL, BR, TR, BL */
const ringOf=d=>d[0]<0?LC:RC;
function planOrder(){/* where each diagonal sits along the particle path, measured from top-left in the flow's direction */
  const idx=DIAG.map(d=>{const c=ringOf(d),tx=c[0]+d[0]*45.5,ty=c[1]+d[1]*45.5;let b=0,bd=1e9;PATH.forEach((p,k)=>{const dd=(p[0]-tx)**2+(p[1]-ty)**2;if(dd<bd){bd=dd;b=k}});return b});
  const off=idx.map(k=>((k-idx[0])%PL+PL)%PL/PL);
  const sorted=[0,1,2,3].sort((a,b)=>off[a]-off[b]);/* step n goes to the n-th diagonal the light reaches */
  ORDER={i0:idx[0],slots:sorted.map(k=>({d:DIAG[k],o:off[k]}))}}
function drawLines(){if(!ORDER)return;
  let cur=-1;ORDER.slots.forEach((s,i)=>{if(LAP>=s.o-.0001&&LAP>0)cur=i});
  if(VW<760){nodes.forEach((n,i)=>{n.classList.toggle('on',i<=cur);n.classList.toggle('cur',i===cur)});return}
  const mw=markW(),u=mw/234,cx0=VW/2-117*u,cy0=VH*.52-56*u;let svg='';
  nodes.forEach((n,i)=>{const {d}=ORDER.slots[i],c=ringOf(d),ax=cx0+(c[0]+d[0]*57)*u,ay=cy0+(c[1]+d[1]*57)*u,ex=ax+d[0]*30,ey=ay+d[1]*30;
    const w=n.offsetWidth,h=n.offsetHeight,left=d[0]<0;let x=left?ex-22-w:ex+22,y=ey-h/2;x=clamp(x,12,VW-w-12);y=clamp(y,Math.max(150,VH*.2),VH-h-12);
    const lx=left?x+w:x,ly=clamp(ey,y+14,y+h-14);const on=i<=cur;
    n.style.transform=`translate(${x}px,${y}px)`;n.classList.toggle('on',on);n.classList.toggle('cur',i===cur);
    svg+=`<path class="${on?'on':''}" d="M${ax} ${ay} L${ex} ${ey} L${lx} ${ly}"/><circle cx="${ax}" cy="${ay}" r="4.5" class="${on?'on':''}"/>`});
  lines.setAttribute('viewBox',`0 0 ${VW} ${VH}`);lines.innerHTML=svg}
function drawComet(ox,oy,u,vis){if(!ORDER||vis<.3||LAP<=0||LAP>=1)return;const head=ORDER.i0+LAP*PL;
  for(let k=60;k>=0;k--){const p=PATH[((Math.floor(head-k*1.4))%PL+PL)%PL],al=(1-k/60);cx.fillStyle=`rgba(255,255,255,${al*.9*vis})`;const r=(1.2+al*3.2)*u*.55;cx.beginPath();cx.arc(ox+p[0]*u,oy+p[1]*u,r,0,7);cx.fill()}
  const p=PATH[Math.floor(head)%PL],x=ox+p[0]*u,y=oy+p[1]*u,gr=cx.createRadialGradient(x,y,0,x,y,22*u*.5);gr.addColorStop(0,`rgba(255,255,255,${vis})`);gr.addColorStop(.4,`rgba(36,216,255,${.6*vis})`);gr.addColorStop(1,'rgba(36,216,255,0)');cx.fillStyle=gr;cx.beginPath();cx.arc(x,y,22*u*.5,0,7);cx.fill()}

/* ===== 4 · ways to work: second card slides over the first while the title stays ===== */
const mdl=$('#models'),cards=$$('#models .card'),pills=$$('#models .pill');
pills.forEach((p,i)=>p.addEventListener('click',e=>{if(VW<760)return;e.preventDefault();const y=M.mTop+(i?.62:0)*(M.mH-VH)+2;if(lenis)lenis.scrollTo(y);else scrollTo(0,y)}));

/* ===== 6 · sectors split ===== */
const split=$('#split'),hB=$('#hdlB');let cut=50,dragged=false;
function setCut(v){cut=clamp(v,4,96);split.style.setProperty('--cut',cut+'%');hB.setAttribute('aria-valuenow',Math.round(cut))}
let drag=false;hB.addEventListener('pointerdown',e=>{drag=true;dragged=true;hB.setPointerCapture(e.pointerId)});
hB.addEventListener('pointermove',e=>{if(!drag)return;const r=split.getBoundingClientRect();setCut((e.clientX-r.left)/r.width*100)});hB.addEventListener('pointerup',()=>drag=false);
split.addEventListener('click',e=>{if(e.target.closest('a,button'))return;dragged=true;const r=split.getBoundingClientRect();setCut((e.clientX-r.left)/r.width*100)});
hB.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){dragged=true;setCut(cut-5)}if(e.key==='ArrowRight'){dragged=true;setCut(cut+5)}});
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
(function(){let h='';for(let x=0;x<26;x++)for(let y=0;y<14;y++){const v=Math.sin(x*.5)*Math.cos(y*.45)+rnd()*.6;const s=v>.6?7:v>.2?4:2;h+=`<rect x="${x*40+20-s/2}" y="${y*40+20-s/2}" width="${s}" height="${s}" fill="${v>.6?'#0751FF':'#7d9cf0'}" opacity="${v>.6?.9:.45}"/>`}
for(let i=0;i<9;i++){const x=80+i*110,hh=60+rnd()*200;h+=`<rect x="${x}" y="${560-hh}" width="36" height="${hh}" rx="4" fill="#0751FF" opacity="${.12+i*.05}"/>`}$('#entSvg').innerHTML=h;
let g='';const cs=[[220,180],[520,320],[820,160],[700,430],[300,420],[930,380]];cs.forEach(([cx,cy],k)=>{for(let i=0;i<26+k*4;i++){const a=rnd()*6.28,r=Math.pow(rnd(),.6)*70;g+=`<circle cx="${(cx+Math.cos(a)*r).toFixed(1)}" cy="${(cy+Math.sin(a)*r).toFixed(1)}" r="${(2+rnd()*4).toFixed(1)}" fill="${rnd()>.5?'#9966FF':'#24D8FF'}" opacity="${(.35+rnd()*.5).toFixed(2)}"/>`}});
for(let i=0;i<cs.length-1;i++)g+=`<path d="M${cs[i][0]} ${cs[i][1]} Q ${(cs[i][0]+cs[i+1][0])/2} ${(cs[i][1]+cs[i+1][1])/2-80} ${cs[i+1][0]} ${cs[i+1][1]}" fill="none" stroke="#9966FF" stroke-opacity=".35" stroke-dasharray="4 6"/>`;$('#socSvg').innerHTML=g})();

/* ===== 7 · our work: sideways scroll ===== */
const trk=$('#trk'),prf=$('#work');

/* ===== 8 · services: tabs advance every 7 s while on screen; a click stops the auto-advance ===== */
const tabs=$$('#services .tab'),panes=$$('#services .pane');let svI=0,svT=0,svAuto=true;const SVD=7000;
function svGo(i){svI=i;svT=performance.now();tabs.forEach((t,k)=>{t.classList.toggle('on',k===i);t.setAttribute('aria-selected',k===i)});panes.forEach((p,k)=>p.classList.toggle('on',k===i))}
tabs.forEach((t,i)=>t.addEventListener('click',()=>{svAuto=false;svGo(i)}));
const dStep=$('#dStep');let dK=0;if(dStep)setInterval(()=>{dK=(dK+1)%3;dStep.textContent=['Ingest','Clean','Join'][dK]},1400);
function svTick(now){const sv=$('#services'),r=sv.getBoundingClientRect(),vis=r.top<VH*.6&&r.bottom>VH*.4;if(!vis){svT=now;return}
  const k=svAuto?clamp((now-svT)/SVD):1;tabs.forEach((t,i)=>{const b=t.querySelector('.pb b');if(b)b.style.width=(i===svI?k*100:0)+'%'});if(svAuto&&k>=1)svGo((svI+1)%tabs.length)}

/* ===== 9 · people: photos cross-fade ===== */
const phs=$$('#show .pho'),pdots=$$('#show .dots i');let phI=0;if(phs.length>1&&!RM)setInterval(()=>{phs[phI].classList.remove('on');pdots[phI]?.classList.remove('on');phI=(phI+1)%phs.length;phs[phI].classList.add('on');pdots[phI]?.classList.add('on')},5200);

/* magnetic buttons */
if(matchMedia('(hover:hover)').matches&&!RM)$$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});

/* measurements */
function measure(){VH=innerHeight;VW=innerWidth;const top=el=>el.getBoundingClientRect().top+scrollY;
M.tTop=top(msg);M.tH=msg.offsetHeight;const l=$('#how');M.lTop=top(l);M.lH=l.offsetHeight;M.mTop=top(mdl);M.mH=mdl.offsetHeight;
if(VW>760){const w=trk.scrollWidth;prf.style.height=(w-VW+VH+VW*.15)+'px'}else prf.style.height='';M.pTop=top(prf);M.pH=prf.offsetHeight;M.trW=trk.scrollWidth;
M.rails=rs.map(s=>top(s));sizeFx()}

/* ===== particles: noise to the Tibil loop ===== */
const cv=$('#fx'),cx=cv.getContext('2d');let DPR=1,N=0,P=null,buckets=[],mouse={x:-999,y:-999,seen:false,last:0};
let MK=null;/* mask: logo bitmap for flow + colour lookup */
addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;mouse.seen=true;mouse.last=performance.now()});
function sizeFx(){DPR=Math.min(devicePixelRatio||1,2);cv.width=VW*DPR;cv.height=VH*DPR;cx.setTransform(DPR,0,0,DPR,0,0)}
function sample(){const S=4,W=234*S,H=112*S,oc=document.createElement('canvas');oc.width=W;oc.height=H;const o=oc.getContext('2d');o.scale(S,S);
$$('#lm path,#lm circle').forEach(el=>{let p;if(el.tagName==='circle'){p=new Path2D();p.arc(+el.getAttribute('cx'),+el.getAttribute('cy'),+el.getAttribute('r'),0,7)}else p=new Path2D(el.getAttribute('d'));
const g=el.dataset.g;if(g){const[a,b,c,d]=g.split(',').map(Number);const gr=o.createLinearGradient(a,b,c,d);gr.addColorStop(0,'#0751ff');gr.addColorStop(1,'#24d8ff');o.fillStyle=gr}else o.fillStyle=el.getAttribute('fill');o.fill(p)});
const d=o.getImageData(0,0,W,H).data;
/* colour buckets for every opaque pixel */
const map=new Map(),bix=new Int16Array(W*H).fill(-1);
for(let i=0,j=0;i<d.length;i+=4,j++){if(d[i+3]>150){const k=Math.round(d[i]/40)*40+','+Math.round(d[i+1]/40)*40+','+Math.round(d[i+2]/40)*40;if(!map.has(k))map.set(k,map.size);bix[j]=map.get(k)}}
buckets=[...map.keys()].map(k=>({c:k.split(',').map(v=>Math.min(255,+v)),ix:[]}));
MK={W,H,bix};
const pts=[];const st=VW<760?7:5;for(let y=0;y<H;y+=st)for(let x=0;x<W;x+=st){const j=y*W+x;if(bix[j]>=0)pts.push([x/W*234,y/H*112,bix[j]])}
return pts}
/* logo units: left ring centre (55.6,55.7), right ring centre (173.5,55.7) */
const LC=[55.6,55.7],RC=[173.5,55.7];
function onMask(lx,ly){const px=lx/234*MK.W|0,py=ly/112*MK.H|0;return(px>=0&&py>=0&&px<MK.W&&py<MK.H)?MK.bix[py*MK.W+px]:-1}
/* figure-eight path in logo units: left ring, cross through the middle, right ring the other way, cross back */
let PATH=[],PL=0;
function buildPath(){const R=45.5,c1=LC,c2=RC,Mx=(c1[0]+c2[0])/2,My=c1[1],h=(c2[0]-c1[0])/2,an=Math.acos(R/h),raw=[];
for(let k=0;k<=240;k++){const th=an+(2*Math.PI-2*an)*k/240;raw.push([c1[0]+R*Math.cos(th),c1[1]+R*Math.sin(th)])}
const A=raw[raw.length-1],B=[2*Mx-A[0],2*My-A[1]];for(let k=1;k<40;k++)raw.push([A[0]+(B[0]-A[0])*k/40,A[1]+(B[1]-A[1])*k/40]);
for(let k=0;k<=240;k++){const th=(Math.PI-an)-(2*Math.PI-2*an)*k/240;raw.push([c2[0]+R*Math.cos(th),c2[1]+R*Math.sin(th)])}
const C=raw[raw.length-1],E=[2*Mx-C[0],2*My-C[1]];for(let k=1;k<40;k++)raw.push([C[0]+(E[0]-C[0])*k/40,C[1]+(E[1]-C[1])*k/40]);
/* resample to 1-unit steps with normals */
PATH=[];let acc=0;PATH.push(raw[0]);for(let k=1;k<=raw.length;k++){const p0=raw[k-1],p1=raw[k%raw.length],seg=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);let tt=1-acc;while(tt<=seg){const f=tt/seg;PATH.push([p0[0]+(p1[0]-p0[0])*f,p0[1]+(p1[1]-p0[1])*f]);tt+=1}acc=seg-(tt-1)}
PL=PATH.length;PATH=PATH.map((p,k)=>{const q=PATH[(k+1)%PL],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1;return[p[0],p[1],-dy/l,dx/l]})}
function initFx(){const pts=sample();buildPath();
/* points near the path are replaced by travelling particles; the rest (dot, edges) stay put */
const near=(x,y)=>{for(let k=0;k<PL;k+=2){const q=PATH[k];if(Math.abs(q[0]-x)<12&&Math.abs(q[1]-y)<12&&Math.hypot(q[0]-x,q[1]-y)<11.5)return true}return false};
const base=pts.filter(p=>!near(p[0],p[1])).map(p=>[p[0],p[1],p[2],0,0,0]);
const st=VW<760?7:5,cnt=Math.round(PL*22*.9/((st/4)**2)),extra=[];
for(let q=0;q<cnt;q++){const tau=Math.random()*PL,off=(Math.random()*2-1)*11,pt=PATH[tau|0];extra.push([pt[0]+pt[2]*off,pt[1]+pt[3]*off,0,1,tau,off])}
const all=base.concat(extra);N=all.length;
P={hx:new Float32Array(N),hy:new Float32Array(N),lx:new Float32Array(N),ly:new Float32Array(N),ring:new Int8Array(N),r:new Float32Array(N),ph:new Float32Array(N),b0:new Int16Array(N),sd:new Float32Array(N),sz:new Float32Array(N)};
all.forEach((p,i)=>{P.lx[i]=p[0];P.ly[i]=p[1];P.ring[i]=p[3];P.ph[i]=p[4];P.r[i]=p[5];const b=p[3]?onMask(p[0],p[1]):p[2];P.b0[i]=b<0?0:b;P.hx[i]=Math.random();P.hy[i]=Math.random();P.sd[i]=Math.random();P.sz[i]=1+Math.random()*1.6})}
let FLOW=0,lastT=0;const DRAW=[];
function fxFrame(time){const t=time/1000,dt=Math.min(.05,t-lastT||0);lastT=t;cx.clearRect(0,0,VW,VH);
const raw=clamp(SY/(M.lTop+M.lH*.28)),a=Math.pow(raw,1.35),ex=Math.max(0,SY-(M.lTop+M.lH-VH)),D=clamp(ex/(VH*.95)),eD=ease(D);
const mw=markW()*(1+.12*eD),cxp=VW/2,cyp=VH*(VW<760?.42:.52)-ex,u=mw/234,oy=cyp-56*u,ox=cxp-117*u;
cv.style.opacity=(1-eD)*clamp((SY-VH*.25)/(VH*.6));if(SY<VH*.2&&!RM){hintTick(a);return}
/* loop flow: only once the mark has formed; integrated so it starts smoothly */
const flowOn=ease(clamp((a-.88)/.12));FLOW+=dt*16*flowOn;
/* cursor wave strength: strong while moving, settles when still; hero only */
const hero=clamp(1.2-SY/(VH*.8)),act=.35+.65*Math.exp(-(performance.now()-mouse.last)/1400),amp=hero*act;
const m=ease(clamp(a*1.15-.05));
for(const b of buckets)b.ix.length=0;
for(let i=0;i<N;i++){const s=P.sd[i];
let nx=P.hx[i]*VW+Math.sin(t*.25+s*40)*36+Math.sin(t*.11+s*9)*60,ny=P.hy[i]*VH+Math.cos(t*.21+s*30)*30;
if(amp>.01&&mouse.seen){const dx=nx-mouse.x,dy=ny-mouse.y,dd=Math.hypot(dx,dy);if(dd<280&&dd>.1){const f=1-dd/280,wv=Math.sin(dd*.045-t*4.2)*16*f*f+34*f*f*f;nx+=dx/dd*wv*amp;ny+=dy/dd*wv*amp}}
let lx=P.lx[i],ly=P.ly[i],bk=P.b0[i],vis=true;
if(P.ring[i]){const tq=((P.ph[i]+FLOW)%PL+PL)%PL,pt=PATH[tq|0];lx=pt[0]+pt[2]*P.r[i];ly=pt[1]+pt[3]*P.r[i];
const j=onMask(lx,ly);if(j<0)vis=false;else bk=j}
const Tx=ox+lx*u+Math.sin(t*1.7+s*60)*.8,Ty=oy+ly*u+Math.cos(t*1.5+s*50)*.8;
const ai=ease(clamp((a-s*.32)/.68));if(!vis&&ai>.55)continue;
let x,y;if(ai<=0){x=nx;y=ny}else{const dx=nx-Tx,dy=ny-Ty,k=1-ai,an=Math.sin(ai*Math.PI)*(1.1+s*1.4),c=Math.cos(an),sn=Math.sin(an);x=Tx+(dx*c-dy*sn)*k;y=Ty+(dx*sn+dy*c)*k}
if(D>0){const an=s*6.283+P.hx[i]*2,dd=eD*(90+s*220);x+=Math.cos(an)*dd;y+=Math.sin(an)*dd-eD*80}
DRAW[i*3]=x;DRAW[i*3+1]=y;DRAW[i*3+2]=P.sz[i]*(1-.25*ai)+(VW<760?.2:.4);buckets[bk].ix.push(i)}
/* pastel at the top, full brand colour once formed */
for(const b of buckets){if(!b.ix.length)continue;const p=.72*(1-m);const r=b.c[0]+(255-b.c[0])*p|0,g=b.c[1]+(255-b.c[1])*p|0,bl=b.c[2]+(255-b.c[2])*p|0;
cx.fillStyle=`rgba(${r},${g},${bl},${.55+.43*m})`;for(const i of b.ix){const z=DRAW[i*3+2];cx.fillRect(DRAW[i*3],DRAW[i*3+1],z,z)}}
drawComet(ox,oy,u,flowOn*(1-eD));hintTick(a)}

/* hint arrow: every 5-10s, points from the cursor to the hero button */
const hint=$('#hint'),cta=$('#heroCta');let hintAt=performance.now()+5000,hintOn=false;
function nearBtn(){const r=cta.getBoundingClientRect();const dx=Math.max(r.left-mouse.x,0,mouse.x-r.right),dy=Math.max(r.top-mouse.y,0,mouse.y-r.bottom);return Math.hypot(dx,dy)<20}
function hintTick(a){const now=performance.now();
if(hintOn&&(nearBtn()||SY>VH*.5)){hint.classList.remove('on');hintOn=false;hintAt=now+5000+Math.random()*5000}
if(!hintOn&&now>hintAt){hintAt=now+5000+Math.random()*5000;if(SY>VH*.5||nearBtn())return;
const r=cta.getBoundingClientRect(),bx=r.left+r.width/2,by=r.top+r.height/2;const sx=mouse.seen?mouse.x:VW*.35,sy=mouse.seen?mouse.y:VH*.45;
const ang=Math.atan2(by-sy,bx-sx),dist=Math.hypot(bx-sx,by-sy);if(dist<70)return;const off=Math.min(60,dist*.3);
hint.style.left=(sx+Math.cos(ang)*off)+'px';hint.style.top=(sy+Math.sin(ang)*off)+'px';hint.style.setProperty('--a',ang+'rad');
hint.classList.remove('on');void hint.offsetWidth;hint.classList.add('on');hintOn=true;setTimeout(()=>{hint.classList.remove('on');hintOn=false},2600)}}



/* scroll-driven UI */
function onScroll(){SY=scrollY;
/* 2 */const tp=VW<900?1:clamp((SY-M.tTop+VH*.3)/(M.tH-VH*.7));const lit=Math.floor(tp*tws.length*1.15);tws.forEach((w,i)=>w.classList.toggle('lit',i<lit));msg.classList.toggle('on',VW<900||tp>.12);
/* 3 */const pin=clamp((SY-M.lTop)/(M.lH-VH));LAP=clamp((pin-.36)/.5);drawLines();
/* 4 */if(VW>760){const pm=clamp((SY-M.mTop)/(M.mH-VH)),k=ease(clamp((pm-.36)/.28));if(cards[1])cards[1].style.transform=`translateY(${(1-k)*110}%)`;if(cards[0]){cards[0].style.transform=`scale(${1-k*.05}) translateY(${-k*12}px)`;cards[0].style.filter=`brightness(${1-k*.1})`}pills.forEach((p,i)=>p.classList.toggle('on',i===(k>.5?1:0)))}
/* 6 */if(!dragged){const r=split.getBoundingClientRect();const v=clamp(1-(r.top+r.height*.5)/VH);setCut(100-ease(clamp(v*1.8))*50)}
/* 7 */if(VW>760){const pp=clamp((SY-M.pTop)/(M.pH-VH));trk.style.transform=`translateX(${-pp*(M.trW-VW+VW*.08)}px)`;$('#pg').style.width=pp*100+'%'}
let cur=0;M.rails.forEach((y,i)=>{if(SY+VH*.4>=y)cur=i});ra.forEach((a,i)=>a.classList.toggle('on',i===cur))}

function raf(time){if(lenis)lenis.raf(time);HA.frame(time);fxFrame(time);svTick(time);requestAnimationFrame(raf)}
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',()=>{measure();onScroll()});
initFx();planOrder();measure();onScroll();svGo(0);
if(RM){cv.style.opacity=.9;addEventListener('scroll',()=>{SY=scrollY;fxFrame(0)},{passive:true});SY=scrollY;fxFrame(0)}else requestAnimationFrame(raf);
document.fonts&&document.fonts.ready.then(()=>{measure();onScroll()});
if(location.hash){const t=document.getElementById(location.hash.slice(1));if(t)setTimeout(()=>{measure();window.scrollTo(0,t.getBoundingClientRect().top+scrollY+jumpOff(location.hash))},300)}
