// HOMEPAGE INTERACTIONS. Each block is labelled with the section it drives:
// hero art · message · loop (labels + travelling light) · ways to work · sectors · our work · services · people · particles.
import Lenis from 'lenis';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let VH=innerHeight,VW=innerWidth,SY=scrollY,M={};
let HB=200;/* loop: bottom of the loop title, measured; the mark sits in the space below it */
const markW=()=>VW<760?Math.min(VW*.86,720):Math.min(VW*.42,720,Math.max(240,(VH-HB-110)/.479*.9));
const markY=()=>VW<760?VH*.42:HB+(VH-HB-40)/2+6;

/* smooth scroll + in-page menu links */
let lenis=null;
if(!RM){lenis=new Lenis({lerp:.1,smoothWheel:true});}
const jumpOff=h=>h==='#how'?VH*.95:0;
document.addEventListener('click',e=>{if(e.defaultPrevented)return;const a=e.target.closest('a[href*="#"]');if(!a)return;const u=new URL(a.href,location.href);if(u.pathname!==location.pathname||!u.hash)return;const t=document.getElementById(u.hash.slice(1));if(!t)return;e.preventDefault();history.replaceState(null,'',u.hash);
  if(lenis)lenis.scrollTo(t,{offset:jumpOff(u.hash)});else window.scrollTo({top:t.getBoundingClientRect().top+scrollY+jumpOff(u.hash)})});

/* section rail */
const rail=$('#rail'),rs=$$('[data-rail]');
rail.innerHTML=rs.map(s=>`<a href="#${s.id}"><span>${s.dataset.rail}</span><i></i></a>`).join('');const ra=$$('a',rail);

/* ===== 1 · hero art: two currents meet. Left: soft hand-drawn lines (people). Right: stepped pixel lines (AI).
   They pinch together at a bright centre where they meet; sparks cross from one side to the other and change colour. ===== */
const HA=(()=>{const c=$('#heroArt');if(!c)return{frame(){}};const g=c.getContext('2d');let S=0,dpr=1,last=0,sparks=[],emit=0,pulse=0;
  const NL=13,VIO=[138,92,246],CYN=[22,196,238],BLU=[7,81,255],mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k|0);
  function size(){const r=c.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);S=r.width;c.width=S*dpr;c.height=S*dpr;g.setTransform(dpr,0,0,dpr,0,0)}
  const CX=()=>S*.5,CY=()=>S*.5;
  /* y of strand i at horizontal position u (-1 left edge … 0 centre … 1 right edge) */
  function Y(i,u,t){const o=(i/(NL-1))*2-1,sp=Math.pow(Math.abs(u),1.35),side=u<0?0:1;
    const w=Math.sin(u*5.2+t*(side?1.6:1.1)+i*.55)*S*.035*sp;return CY()+o*S*.36*sp+w}
  function spawn(){const side=Math.random()<.5?0:1;sparks.push({side,i:(Math.random()*NL)|0,u:side?1:-1,v:(.28+Math.random()*.22)*(side?-1:1),k:0,h:[]})}
  function step(dt,t){emit+=dt;while(emit>.07){emit-=.07;if(sparks.length<90)spawn()}pulse=Math.max(0,pulse-dt*1.2);
    for(const q of sparks){const pu=q.u;q.u+=q.v*dt;if(pu*q.u<=0){pulse=Math.min(1,pulse+.15);q.crossed=true}if(q.crossed)q.k=Math.min(1,q.k+dt*1.5);
      const x=CX()+q.u*S*.47,y=Y(q.i,q.u,t);q.h.push([x,y]);if(q.h.length>10)q.h.shift()}
    sparks=sparks.filter(q=>Math.abs(q.u)<=1.02)}
  function draw(t){g.clearRect(0,0,S,S);
    const gr=g.createRadialGradient(CX(),CY(),0,CX(),CY(),S*.26);gr.addColorStop(0,`rgba(7,81,255,${.16+pulse*.16})`);gr.addColorStop(1,'rgba(7,81,255,0)');g.fillStyle=gr;g.fillRect(0,0,S,S);
    /* people side: smooth strands */
    for(let i=0;i<NL;i++){g.beginPath();for(let k=0;k<=60;k++){const u=-1+k/60,x=CX()+u*S*.47,y=Y(i,u,t);k?g.lineTo(x,y):g.moveTo(x,y)}
      const lg=g.createLinearGradient(CX()-S*.47,0,CX(),0);lg.addColorStop(0,'rgba(138,92,246,.05)');lg.addColorStop(.55,'rgba(138,92,246,.45)');lg.addColorStop(1,'rgba(7,81,255,.9)');
      g.strokeStyle=lg;g.lineWidth=i%4?1.1:1.8;g.stroke()}
    /* AI side: stepped pixels */
    const st=S*.012;for(let i=0;i<NL;i++){for(let k=0;k<=34;k++){const u=k/34;if(u<.02)continue;const x=CX()+u*S*.47,y=Math.round(Y(i,u,t)/st)*st,a=.15+.75*(1-u);
      g.fillStyle=`rgba(${mix(CYN,BLU,1-u)},${a})`;const z=st*(i%4?.42:.6);g.fillRect(x-z/2,y-z/2,z,z)}}
    /* sparks */
    for(const q of sparks){const col=mix(q.side?CYN:VIO,BLU,q.k),h=q.h;for(let i=1;i<h.length;i++){g.strokeStyle=`rgba(${col},${i/h.length*.6})`;g.lineWidth=S*.006;g.beginPath();g.moveTo(...h[i-1]);g.lineTo(...h[i]);g.stroke()}
      const[x,y]=h[h.length-1];g.fillStyle=`rgba(${col},.95)`;if(q.side&&!q.crossed){const z=S*.011;g.fillRect(x-z/2,y-z/2,z,z)}else{g.beginPath();g.arc(x,y,S*.0055,0,7);g.fill()}}
    /* meeting point */
    const r=S*(.022+pulse*.01);g.fillStyle='#fff';g.beginPath();g.arc(CX(),CY(),r*1.9,0,7);g.fill();g.fillStyle='#0751FF';g.beginPath();g.arc(CX(),CY(),r,0,7);g.fill();
    g.strokeStyle=`rgba(36,216,255,${.6-pulse*.3})`;g.lineWidth=2;g.beginPath();g.arc(CX(),CY(),r*1.9+pulse*S*.04,0,7);g.stroke()}
  size();addEventListener('resize',size);
  if(RM){for(let k=0;k<300;k++)step(.05,k*.05);draw(0)}
  return{frame(time){if(RM||SY>VH*1.1||c.closest('[data-v="2"],[data-v="3"]'))return;if(!S)size();const t=time/1000,dt=Math.min(.05,t-last||0);last=t;step(dt,t);draw(t)}}})();

/* ===== 2 · message: words light up, client tiles appear ===== */
const tw=$('#tw');{let h='';tw.childNodes.forEach(n=>{if(n.nodeName==='BR'){h+='<br>';return}const em=n.nodeType!==3;(n.textContent||'').split(/(\s+)/).forEach(w=>{if(!w)return;h+=/^\s+$/.test(w)?w:`<span${em?' class="k"':''}>${w.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span>`})});tw.innerHTML=h}
const tws=$$('span',tw),msg=$('#message');
/* logos: scattered positions → one ring around the Tibil mark, driven by scroll (k: 0 scattered … 1 ring) */
const cloud=$('#cloud'),lgs=$$('#cloud .lg'),wires=$('#wires');let LK=-1;
/* scattered: a loose 5×3 grid with jitter, so logos spread over the whole area without piling up */
const scat=lgs.map((_,i)=>{const c=i%5,r=(i/5|0),jx=(((i*37)%7)-3)/7*.07,jy=(((i*53)%7)-3)/7*.1;return[.1+c*.2+jx,.17+r*.33+jy+(c%2?.08:-.04),(((i*53)%9)-4)*3]});
function placeLogos(k){if(VW<900||!cloud)return;if(Math.abs(k-LK)<.002)return;LK=k;const W=cloud.clientWidth,H=cloud.clientHeight,n=lgs.length,inner=6;let ln='';
  lgs.forEach((el,i)=>{const w=el.offsetWidth,h=el.offsetHeight;const ring=i<inner?0:1,j=ring?i-inner:i,cnt=ring?n-inner:inner,a=-Math.PI/2+j/cnt*Math.PI*2+(ring?Math.PI/cnt:0);
    const rx=ring?.43:.25,ry=ring?.44:.24,tx=.5+Math.cos(a)*rx,ty=.5+Math.sin(a)*ry,[sx,sy,rot]=scat[i];
    const x=(sx+(tx-sx)*k)*W-w/2,y=(sy+(ty-sy)*k)*H-h/2;el.style.transform=`translate(${x}px,${y}px) rotate(${rot*(1-k)}deg) scale(${.86+.14*k})`;el.style.opacity=.55+.45*Math.min(1,k*1.6+.2);
    ln+=`<line x1="${W/2}" y1="${H/2}" x2="${x+w/2}" y2="${y+h/2}" opacity="${k*k}"/>`});
  wires.innerHTML=ln;cloud.style.setProperty('--k',clamp((k-.55)/.4))}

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
  const mw=markW(),u=mw/234,cx0=VW/2-117*u,cy0=markY()-56*u;let svg='';
  nodes.forEach((n,i)=>{const {d}=ORDER.slots[i],c=ringOf(d),ax=cx0+(c[0]+d[0]*57)*u,ay=cy0+(c[1]+d[1]*57)*u,ex=ax+d[0]*30,ey=ay+d[1]*30;
    const w=n.offsetWidth,h=n.offsetHeight,left=d[0]<0;let x=left?ex-22-w:ex+22,y=ey-h/2;x=clamp(x,12,VW-w-12);y=clamp(y,HB+8,VH-h-40);
    const lx=left?x+w:x,ly=clamp(ey,y+14,y+h-14);const on=i<=cur;
    n.style.transform=`translate(${x}px,${y}px)`;n.classList.toggle('on',on);n.classList.toggle('cur',i===cur);
    svg+=`<path class="${on?'on':''}" d="M${ax} ${ay} L${ex} ${ey} L${lx} ${ly}"/><circle cx="${ax}" cy="${ay}" r="4.5" class="${on?'on':''}"/>`});
  lines.setAttribute('viewBox',`0 0 ${VW} ${VH}`);lines.innerHTML=svg}
function drawComet(ox,oy,u,vis){if(!ORDER||vis<.3||LAP<=0||LAP>=1)return;const head=ORDER.i0+LAP*PL;
  for(let k=60;k>=0;k--){const p=PATH[((Math.floor(head-k*1.4))%PL+PL)%PL],al=(1-k/60);cx.fillStyle=`rgba(255,255,255,${al*.9*vis})`;const r=(1.2+al*3.2)*u*.55;cx.beginPath();cx.arc(ox+p[0]*u,oy+p[1]*u,r,0,7);cx.fill()}
  const p=PATH[Math.floor(head)%PL],x=ox+p[0]*u,y=oy+p[1]*u,gr=cx.createRadialGradient(x,y,0,x,y,22*u*.5);gr.addColorStop(0,`rgba(255,255,255,${vis})`);gr.addColorStop(.4,`rgba(36,216,255,${.6*vis})`);gr.addColorStop(1,'rgba(36,216,255,0)');cx.fillStyle=gr;cx.beginPath();cx.arc(x,y,22*u*.5,0,7);cx.fill()}

/* ===== 4 · ways to work: second card slides over the first while the title stays ===== */
const mdl=$('#models'),cards=$$('#models .card'),pills=$$('#models .pill');
const CARDAT=[0,.46,.92];/* scroll position (0–1 of the section) where each card is fully in place */
pills.forEach((p,i)=>p.addEventListener('click',e=>{if(VW<760)return;e.preventDefault();e.stopPropagation();const y=M.mTop+CARDAT[i]*(M.mH-VH)+2;if(lenis)lenis.scrollTo(y,{duration:1});else scrollTo(0,y)}));

/* ===== 6 · sectors split ===== */
const split=$('#split'),hB=$('#hdlB');let cut=50,dragged=true;
function setCut(v){cut=clamp(v,4,96);split.style.setProperty('--cut',cut+'%');hB.setAttribute('aria-valuenow',Math.round(cut))}
let drag=false;hB.addEventListener('pointerdown',e=>{drag=true;dragged=true;hB.setPointerCapture(e.pointerId)});
hB.addEventListener('pointermove',e=>{if(!drag)return;const r=split.getBoundingClientRect();setCut((e.clientX-r.left)/r.width*100)});hB.addEventListener('pointerup',()=>drag=false);
split.addEventListener('click',e=>{if(e.target.closest('a,button'))return;dragged=true;const r=split.getBoundingClientRect();setCut((e.clientX-r.left)/r.width*100)});
hB.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){dragged=true;setCut(cut-5)}if(e.key==='ArrowRight'){dragged=true;setCut(cut+5)}});
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
(function(){let h='';for(let x=0;x<26;x++)for(let y=0;y<14;y++){const v=Math.sin(x*.5)*Math.cos(y*.45)+rnd()*.6;const s=v>.6?7:v>.2?4:2;h+=`<rect x="${x*40+20-s/2}" y="${y*40+20-s/2}" width="${s}" height="${s}" fill="${v>.6?'#8FAEFF':'#B9CCF7'}" opacity="${v>.6?.75:.5}"/>`}
for(let i=0;i<9;i++){const x=80+i*110,hh=60+rnd()*200;h+=`<rect x="${x}" y="${560-hh}" width="36" height="${hh}" rx="4" fill="#7FA2FF" opacity="${.08+i*.025}"/>`}$('#entSvg').innerHTML=h;
let g='';const cs=[[220,180],[520,320],[820,160],[700,430],[300,420],[930,380]];cs.forEach(([cx,cy],k)=>{for(let i=0;i<26+k*4;i++){const a=rnd()*6.28,r=Math.pow(rnd(),.6)*70;g+=`<circle cx="${(cx+Math.cos(a)*r).toFixed(1)}" cy="${(cy+Math.sin(a)*r).toFixed(1)}" r="${(2+rnd()*4).toFixed(1)}" fill="${rnd()>.5?'#B99CFF':'#7FE6FF'}" opacity="${(.2+rnd()*.3).toFixed(2)}"/>`}});
for(let i=0;i<cs.length-1;i++)g+=`<path d="M${cs[i][0]} ${cs[i][1]} Q ${(cs[i][0]+cs[i+1][0])/2} ${(cs[i][1]+cs[i+1][1])/2-80} ${cs[i+1][0]} ${cs[i+1][1]}" fill="none" stroke="#9966FF" stroke-opacity=".35" stroke-dasharray="4 6"/>`;$('#socSvg').innerHTML=g})();

/* ===== 7 · our work: sideways scroll ===== */
const trk=$('#trk'),prf=$('#work');

/* ===== 8 · services: tabs advance every 7 s while on screen; a click stops the auto-advance ===== */
const tabs=$$('#services .tab'),panes=$$('#services .pane');let svI=0,svT=0,svAuto=true;const SVD=7000;
function svGo(i){svI=i;svT=performance.now();tabs.forEach((t,k)=>{t.classList.toggle('on',k===i);t.setAttribute('aria-selected',k===i)});panes.forEach((p,k)=>p.classList.toggle('on',k===i))}
tabs.forEach((t,i)=>t.addEventListener('click',()=>{svAuto=false;svGo(i)}));
function svTick(now){const sv=$('#services'),r=sv.getBoundingClientRect(),vis=r.top<VH*.6&&r.bottom>VH*.4;if(!vis){svT=now;return}
  const k=svAuto?clamp((now-svT)/SVD):1;tabs.forEach((t,i)=>{const b=t.querySelector('.pb b');if(b)b.style.width=(i===svI?k*100:0)+'%'});if(svAuto&&k>=1)svGo((svI+1)%tabs.length)}

/* ===== problem: cards appear one by one as you scroll, or by themselves after 2.5 s without scrolling ===== */
document.documentElement.classList.add('js');
const prb=$('#problem'),pcs=$$('#problem .pc');let PSHOWN=0,PLAST=0,PSTEP=0;
function prbShow(n){PSHOWN=Math.max(PSHOWN,Math.min(n,pcs.length));pcs.forEach((c,i)=>c.classList.toggle('on',i<PSHOWN))}
function prbScroll(){if(!prb)return;const r=prb.getBoundingClientRect();if(VW<760){prbShow(r.top<VH*.85?pcs.length:0);return}const p=clamp((VH*.95-r.top)/(VH*.75));prbShow(Math.floor(p*(pcs.length+.999)));PLAST=performance.now()}
function prbIdle(now){if(!prb||PSHOWN>=pcs.length)return;const r=prb.getBoundingClientRect();if(r.top<VH*.6&&r.bottom>VH*.4&&now-PLAST>2500&&now-PSTEP>650){PSTEP=now;prbShow(PSHOWN+1)}}

/* magnetic buttons */
if(matchMedia('(hover:hover)').matches&&!RM)$$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});

/* measurements */
function measure(){VH=innerHeight;VW=innerWidth;const top=el=>el.getBoundingClientRect().top+scrollY;
M.tTop=top(msg);M.tH=msg.offsetHeight;const l=$('#how');M.lTop=top(l);M.lH=l.offsetHeight;M.mTop=top(mdl);M.mH=mdl.offsetHeight;
if(VW>760){const w=trk.scrollWidth;prf.style.height=(w-VW+VH+VW*.15)+'px'}else prf.style.height='';M.pTop=top(prf);M.pH=prf.offsetHeight;M.trW=trk.scrollWidth;
M.rails=rs.map(s=>top(s));const hg=$('#how .hdg');HB=hg.offsetTop+hg.offsetHeight;LK=-1;sizeFx()}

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
const mw=markW()*(1+.12*eD),cxp=VW/2,cyp=markY()-ex,u=mw/234,oy=cyp-56*u,ox=cxp-117*u;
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
/* 2 */const tp=VW<900?1:clamp((SY-M.tTop+VH*.3)/(M.tH-VH*.7));const lit=Math.floor(tp*tws.length*1.15);tws.forEach((w,i)=>w.classList.toggle('lit',i<lit));placeLogos(ease(clamp((tp-.05)/.75)));
/* 3 */PIN=clamp((SY-M.lTop)/(M.lH-VH));SLAP=clamp((PIN-.36)/.5);if(PIN<=0)ALAP=0;LAP=Math.max(SLAP,ALAP);drawLines();LASTS=performance.now();
/* 4 */if(VW>760){const pm=clamp((SY-M.mTop)/(M.mH-VH)),k1=ease(clamp((pm-.16)/.3)),k2=ease(clamp((pm-.62)/.3));
  if(cards[1])cards[1].style.transform=`translateY(${(1-k1)*105}vh) scale(${1-k2*.05}) translateY(${-k2*12}px)`;if(cards[2])cards[2].style.transform=`translateY(${(1-k2)*105}vh)`;
  if(cards[0]){cards[0].style.transform=`scale(${1-k1*.05-k2*.04}) translateY(${-k1*12-k2*10}px)`;cards[0].style.filter=`brightness(${1-k1*.1-k2*.06})`}if(cards[1])cards[1].style.filter=`brightness(${1-k2*.12})`;
  const act=k2>.5?2:k1>.5?1:0;pills.forEach((p,i)=>p.classList.toggle('on',i===act))}
/* 7 */if(VW>760){const pp=clamp((SY-M.pTop)/(M.pH-VH));trk.style.transform=`translateX(${-pp*(M.trW-VW+VW*.08)}px)`;$('#pg').style.width=pp*100+'%'}
prbScroll();let cur=0;M.rails.forEach((y,i)=>{if(SY+VH*.4>=y)cur=i});ra.forEach((a,i)=>a.classList.toggle('on',i===cur))}

/* loop: if the visitor stops scrolling inside the loop for 3 s, the light keeps travelling and the cards appear one by one */
let PIN=0,SLAP=0,ALAP=0,LASTS=0,LT=0;
function loopIdle(now){const dt=Math.min(.05,(now-LT)/1000||0);LT=now;if(PIN>.3&&PIN<.99&&now-LASTS>3000&&LAP<1){ALAP=Math.min(1,Math.max(ALAP,SLAP)+dt*.11);LAP=Math.max(SLAP,ALAP);drawLines()}}
function raf(time){if(lenis)lenis.raf(time);loopIdle(time);prbIdle(time);HA.frame(time);fxFrame(time);svTick(time);requestAnimationFrame(raf)}
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',()=>{measure();onScroll()});
initFx();planOrder();setCut(50);measure();onScroll();svGo(0);
if(RM){cv.style.opacity=.9;addEventListener('scroll',()=>{SY=scrollY;fxFrame(0)},{passive:true});SY=scrollY;fxFrame(0)}else requestAnimationFrame(raf);
document.fonts&&document.fonts.ready.then(()=>{measure();onScroll()});
if(location.hash){const t=document.getElementById(location.hash.slice(1));if(t)setTimeout(()=>{measure();window.scrollTo(0,t.getBoundingClientRect().top+scrollY+jumpOff(location.hash))},300)}
