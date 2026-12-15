// HOMEPAGE INTERACTIONS: particles (noise -> Tibil loop), scroll scenes, sliders, smooth scroll.
// Each block is labelled with the section it drives.
import Lenis from 'lenis';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let VH=innerHeight,VW=innerWidth,SY=scrollY,M={};
const markW=()=>Math.min(VW*(VW<760?.86:.44),720);

/* smooth scroll + in-page menu links */
let lenis=null;
if(!RM){lenis=new Lenis({lerp:.1,smoothWheel:true});}
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="#"]');if(!a)return;const u=new URL(a.href,location.href);if(u.pathname!==location.pathname||!u.hash)return;const t=document.getElementById(u.hash.slice(1));if(!t)return;e.preventDefault();history.replaceState(null,'',u.hash);
  const off=u.hash==='#how'?VH*1.1:0;if(lenis)lenis.scrollTo(t,{offset:off});else window.scrollTo({top:t.getBoundingClientRect().top+scrollY+off})});

/* section rail */
const rail=$('#rail'),rs=$$('[data-rail]');
rail.innerHTML=rs.map(s=>`<a href="#${s.id}"><span>${s.dataset.rail}</span><i></i></a>`).join('');const ra=$$('a',rail);

/* 2 · problem: words + people */
const tw=$('#tw');tw.innerHTML=tw.textContent.trim().split(/\s+/).map(w=>`<span>${w.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span>`).join(' ');const tws=$$('span',tw),pps=$$('.pp');

/* 3 · loop: nodes + leader lines */
const nodes=$$('.node'),lines=$('#lines');
function drawLines(pin){
  /* place each step label next to its own point on the loop, with a short leader line */
  if(VW<760){nodes.forEach((n,i)=>n.classList.toggle('on',pin>.32+i*.13));return}
  const mw=markW(),u=mw/234,cx0=VW/2-117*u,cy0=VH*.52-56*u;
  const A=[[LC[0]-56,LC[1],'l'],[RC[0]-6,RC[1]-56,'tr'],[RC[0]+56,RC[1]+4,'r'],[LC[0]+6,LC[1]+56,'bl']];
  let svg='';
  nodes.forEach((n,i)=>{const [lx,ly,side]=A[i];const ax=cx0+lx*u,ay=cy0+ly*u,on=pin>.32+i*.13;const w=n.offsetWidth,h=n.offsetHeight,g=56;
    let x,y,ex,ey;
    if(side==='l'){x=ax-g-w;y=ay-h/2;ex=ax-g+8;ey=ay}
    else if(side==='r'){x=ax+g;y=ay-h/2;ex=ax+g-8;ey=ay}
    else if(side==='tr'){x=ax+g*.6;y=ay-g-h;ex=ax+g*.6;ey=ay-g+2}
    else{x=ax-g*.6-w;y=ay+g;ex=ax-g*.6;ey=ay+g-2}
    x=clamp(x,16,VW-w-16);y=clamp(y,VH*.22,VH-h-16);
    n.classList.toggle('l',side==='l'||side==='bl');n.classList.toggle('r',side==='r'||side==='tr');
    n.style.transform=`translate(${x}px,${y}px)`;n.classList.toggle('on',on);
    svg+=`<line x1="${ax}" y1="${ay}" x2="${ex}" y2="${ey}" class="${on?'on':''}"/><circle cx="${ax}" cy="${ay}" r="4" class="${on?'on':''}"/>`});
  lines.setAttribute('viewBox',`0 0 ${VW} ${VH}`);lines.innerHTML=svg}

/* 4 · models: card visuals + stacking */
$$('.stk svg').forEach(s=>{const v=+s.dataset.v;let h='';
if(v===0){h+=`<rect x="40" y="60" width="150" height="180" rx="14" fill="#0751FF" opacity=".12"/>`;for(let i=0;i<4;i++)h+=`<circle cx="${80+i*30}" cy="150" r="12" fill="#0751FF" opacity="${.35+i*.12}"/>`;h+=`<circle cx="290" cy="150" r="16" fill="#24D8FF"/><path d="M200 150 H270" stroke="#24D8FF" stroke-width="2" stroke-dasharray="4 6"/>`}
if(v===1){h+=`<path d="M60 220 C140 220 150 80 230 80 S330 160 350 60" fill="none" stroke="#fff" stroke-width="3"/>`;[[60,220],[230,80],[350,60]].forEach(([x,y],i)=>{h+=`<circle cx="${x}" cy="${y}" r="${i===2?14:8}" fill="#fff" opacity="${i===2?1:.6}"/>`});h+=`<circle cx="350" cy="60" r="30" fill="none" stroke="#24D8FF" stroke-width="2"/>`}
s.innerHTML=h});const stks=$$('.stk');

/* 5 · why: accordion + small visuals */
$$('.acc .it').forEach((b,i,all)=>{const open=()=>{all.forEach(x=>{x.classList.toggle('open',x===b);x.setAttribute('aria-expanded',x===b)})};b.addEventListener('click',open);b.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches)open()})});
$$('.vis[data-w]').forEach(el=>{const k=+el.dataset.w;let s='<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">';
if(k===0){const c=[[90,80],[310,70],[80,230],[320,230]];c.forEach(([x,y])=>{s+=`<circle cx="${x}" cy="${y}" r="10" fill="#24D8FF" opacity=".7"/><path d="M${x} ${y} L200 150" stroke="#24D8FF" stroke-opacity=".4" stroke-dasharray="3 5"/>`});s+=`<circle cx="200" cy="150" r="18" fill="#0751FF"/>`}
if(k===1){for(let i=0;i<4;i++)s+=`<circle cx="200" cy="150" r="${30+i*28}" fill="none" stroke="#9966FF" stroke-opacity="${.5-i*.1}" stroke-width="2"/>`}
if(k===2){s+=`<rect x="70" y="90" width="110" height="120" rx="12" fill="#0751FF" opacity=".5"/><rect x="220" y="90" width="110" height="120" rx="60" fill="#9966FF" opacity=".5"/><path d="M180 150 H220" stroke="#24D8FF" stroke-width="3"/>`}
el.innerHTML=s+'</svg>'});

/* 6 · sectors split */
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

/* 7 · proof: card visuals + sideways scroll */
const trk=$('#trk'),prf=$('#work');const cols=[['#0751FF','#24D8FF'],['#24D8FF','#9966FF'],['#0751FF','#9966FF'],['#9966FF','#24D8FF']];
$$('.card .vis').forEach(v=>{const i=+v.dataset.c;const[a,b]=cols[i%4];let s='';for(let k=0;k<18;k++){let d='M0 '+(60+k*14);for(let x=0;x<=440;x+=40){d+=` L${x} ${(60+k*14+Math.sin(x/60+k*.4+i)*18*(1+k/9)).toFixed(1)}`}s+=`<path d="${d}" fill="none" stroke="${k%3?a:b}" stroke-width="${k%5?1:2}" opacity="${(.25+k/30).toFixed(2)}"/>`}
v.innerHTML=`<svg viewBox="0 0 440 320" preserveAspectRatio="xMidYMid slice">${s}</svg>`});

/* 8 · maturity check */
const sls=$$('#assessment input[type=range]');
function calc(){const v=sls.map(x=>+x.value);v.forEach((x,i)=>$('#sv'+i).textContent=x);const avg=v.reduce((a,b)=>a+b,0)/v.length,lv=Math.round(avg);
$('#lvB').textContent=lv;$('#ringV').style.strokeDashoffset=553-553*(avg/5);$$('#lvn i').forEach((x,i)=>x.classList.toggle('on',i<lv))}
sls.forEach(x=>x.addEventListener('input',calc));calc();

/* 12 · insights peek */
const peek=$('#peek'),pkS=$('#pkS');let px=0,py=0,tx=0,ty=0;const pkC=[['#0751FF','#24D8FF'],['#9966FF','#24D8FF'],['#0B1533','#0751FF']];
$$('#il a').forEach(a=>{a.addEventListener('mouseenter',()=>{const[c1,c2]=pkC[+a.dataset.p%3];if(a.dataset.img){pkS.innerHTML=`<image href="${a.dataset.img}" width="280" height="200" preserveAspectRatio="xMidYMid slice"/>`;peek.classList.add('on');return}pkS.innerHTML=`<defs><linearGradient id="pk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="280" height="200" fill="url(#pk)"/>`+Array.from({length:40},(_,i)=>`<circle cx="${(i*37)%280}" cy="${(i*53)%200}" r="${2+(i%4)}" fill="#fff" opacity=".35"/>`).join('');peek.classList.add('on')});a.addEventListener('mouseleave',()=>peek.classList.remove('on'))});
addEventListener('mousemove',e=>{tx=e.clientX+24;ty=e.clientY-100});

/* magnetic buttons */
if(matchMedia('(hover:hover)').matches&&!RM)$$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});

/* measurements */
function measure(){VH=innerHeight;VW=innerWidth;const top=el=>el.getBoundingClientRect().top+scrollY;
const t=$('#problem'),l=$('#how');M.tTop=top(t);M.tH=t.offsetHeight;M.lTop=top(l);M.lH=l.offsetHeight;
if(VW>760){const w=trk.scrollWidth;prf.style.height=(w-VW+VH+VW*.1)+'px'}else prf.style.height='';M.pTop=top(prf);M.pH=prf.offsetHeight;M.trW=trk.scrollWidth;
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
$('#mtr').style.width=Math.round(a*100)+'%';$('#mtv').textContent=Math.round(a*100)+'%';
const mw=markW()*(1+.12*eD),cxp=VW/2,cyp=VH*(VW<760?.42:.52)-ex,u=mw/234,oy=cyp-56*u,ox=cxp-117*u;
cv.style.opacity=1-eD;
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
hintTick(a)}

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
const tp=clamp((SY-M.tTop)/(M.tH-VH));const lit=Math.floor(tp*tws.length*1.25);tws.forEach((w,i)=>w.classList.toggle('lit',i<lit));pps.forEach((p,i)=>p.classList.toggle('on',tp>.45+i*.12));
const pin=clamp((SY-M.lTop)/(M.lH-VH));drawLines(pin);
if(!dragged){const r=split.getBoundingClientRect();const v=clamp(1-(r.top+r.height*.5)/VH);setCut(100-ease(clamp(v*1.8))*50)}
if(VW>760){const pp=clamp((SY-M.pTop)/(M.pH-VH));trk.style.transform=`translateX(${-pp*(M.trW-VW+VW*.06)}px)`;$('#pg').style.width=pp*100+'%'}
stks.forEach((s,i)=>{const n=stks[i+1];if(!n){s.style.transform='';return}const r=n.getBoundingClientRect(),sr=s.getBoundingClientRect();const k=clamp(1-(r.top-sr.top)/sr.height);s.style.transform=`scale(${1-k*.05})`;s.style.filter=`brightness(${1-k*.08})`});
let cur=0;M.rails.forEach((y,i)=>{if(SY+VH*.4>=y)cur=i});ra.forEach((a,i)=>a.classList.toggle('on',i===cur))}

function raf(time){if(lenis)lenis.raf(time);fxFrame(time);px+=(tx-px)*.18;py+=(ty-py)*.18;peek.style.transform=`translate(${px}px,${py}px)`;requestAnimationFrame(raf)}
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',()=>{measure();onScroll()});
initFx();measure();onScroll();
if(RM){cv.style.opacity=.9;addEventListener('scroll',()=>{SY=scrollY;fxFrame(0)},{passive:true});SY=scrollY;fxFrame(0)}else requestAnimationFrame(raf);
document.fonts&&document.fonts.ready.then(()=>{measure();onScroll()});
if(location.hash){const t=document.getElementById(location.hash.slice(1));if(t)setTimeout(()=>{measure();window.scrollTo(0,t.getBoundingClientRect().top+scrollY+(location.hash==='#how'?VH*1.1:0))},300)}
