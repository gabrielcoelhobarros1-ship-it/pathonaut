/* Pathonaut: desenhos de mucosa normal, pólipos e adenocarcinoma (30/12/2026). Cada semente gera um campo diferente do mesmo padrão. Desenho próprio, esquemático. */
{
const N='#4f2c86',D='#33195f',W=320,f=v=>v.toFixed(1);
/* curva suave por pontos, amostrada a cada `p` unidades; lado=1 põe a normal à direita de quem anda */
function curva(c,p,fechada,lado){const n=c.length,at=i=>fechada?c[(i+n)%n]:c[Math.max(0,Math.min(n-1,i))],o=[];let falta=0,ant=null;
 for(let i=0;i<(fechada?n:n-1);i++){const [a,b,d,e]=[at(i-1),at(i),at(i+1),at(i+2)];for(let k=0;k<24;k++){const t=k/24,q=j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t),x=q(0),y=q(1);
  if(ant){falta-=Math.hypot(x-ant[0],y-ant[1]);if(falta<=0){o.push([x,y]);falta+=p}}else{o.push([x,y]);falta=p}ant=[x,y]}}
 const m=o.length;return o.map(([x,y],i)=>{const a=fechada?o[(i-1+m)%m]:o[Math.max(0,i-1)],b=fechada?o[(i+1)%m]:o[Math.min(m-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return {x,y,nx:-(b[1]-a[1])/l*lado,ny:(b[0]-a[0])/l*lado}})}
const poli=(P,d,cor,op='')=>`<polygon points="${P.map((q,i)=>{const k=typeof d==='function'?d(q,i):d;return f(q.x+q.nx*k)+','+f(q.y+q.ny*k)}).join(' ')}" fill="${cor}" ${op}/>`;
const nuc=(x,y,a,b,rot,c)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" transform="rotate(${rot.toFixed(0)} ${f(x)} ${f(y)})" fill="${c}"/>`;
/* epitélio sobre a membrana basal P; a normal aponta para a luz */
function epi(r,P,o){const th=o.th||11,serr=o.serr||(()=>0),d=(q,i)=>th+[1,.35,-1,-.35][i%4]*serr(q),cy=o.cyt||'#f4c0d3';let s='';
 if(o.vilo)s+=poli(P,d,cy)+(o.mucina?poli(P,q=>th*.45,cy):'')+poli(P,0,o.eixo||'#f3c6d4');
 else{s+=poli(P,0,cy);if(o.mucina)s+=poli(P,th*.42,'#fdf3f8');s+=poli(P,d,o.luz||'#fffafc')}
 if(o.vilo&&o.mucina)s=poli(P,d,'#fdf3f8')+poli(P,th*.5,cy)+poli(P,0,o.eixo||'#f3c6d4');
 P.forEach((q,i)=>{const g=Math.atan2(q.ny,q.nx)*57.3,em=k=>[q.x+q.nx*k,q.y+q.ny*k];
  if(o.gob&&i%2&&r()<(typeof o.gob==='function'?o.gob(q):o.gob)){const [x,y]=em(th*.64);s+=nuc(x,y,th*.33,3.1,g,'#c9d6f2')}
  if(o.n==='d'){for(let k=0;k<2;k++){const [x,y]=em(2.8+r()*th*.52+k*1.4);s+=nuc(x+(r()-.5)*1.6,y+(r()-.5)*1.6,4.1+r()*.9,1.45,g+(r()-.5)*16,r()<.6?D:N)}}
  else if(o.n==='x'){for(let k=0;k<2;k++){const [x,y]=em(2.6+r()*th*.6);s+=nuc(x,y,2.6+r()*2.2,1.8+r()*1.4,r()*180,D);if(r()<.3)s+=`<circle cx="${f(x)}" cy="${f(y)}" r=".8" fill="#e08fb0"/>`}}
  else if(o.n==='c'){if(i%2){const [x,y]=em(th*.5);s+=nuc(x,y,2.1,2.1,0,N)}}
  else if(o.n==='b'){if(i%2){const [x,y]=em(1.4);s+=nuc(x,y,1.1,2.3,g,N)}}
  else{const [x,y]=em(2.9);s+=nuc(x,y,2.5,1.75,g,N)}});
 return s}
const DISP={n:'d',cyt:'#e3a3c4',th:12};
/* fundo: luz, lâmina própria, muscular da mucosa, submucosa */
function fundo(r,o={}){const y0=o.topo??18,mm=o.mm??190;let s=`<rect width="320" height="220" fill="#fffafc"/><rect y="${y0}" width="320" height="${220-y0}" fill="${o.lp||'#f3c6d4'}"/>`;
 for(let i=0;i<(o.cel??90);i++){const x=r()*W,y=y0+6+r()*(mm-y0-8);s+=r()<.72?`<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.5+r()*.6)}" fill="${D}" opacity=".8"/>`:nuc(x,y,3,1,r()*180,N)}
 if(mm<220)s+=musc(r,mm,o.quebra);return s}
function musc(r,y,quebra){let s=`<rect y="${y+9}" width="320" height="${220-y}" fill="#fbe7ee"/>`;for(const [a,b] of quebra||[[0,320]]){s+=`<rect x="${a}" y="${y}" width="${b-a}" height="10" fill="#e58aa8" ${quebra?'rx="4"':''}/>`;for(let x=a+5;x<b-4;x+=11)s+=nuc(x+r()*4,y+3+r()*4,3.6,.9,r()*8-4,N)}return s}
/* superfície plana entre as bocas das criptas */
function sup(r,y,o){let s=`<rect y="${y-8}" width="320" height="10" fill="${o.cyt||'#f8d6e2'}"/>`;for(let x=3;x<W;x+=o.n==='d'?4:6)s+=nuc(x+r()*1.5,y-(o.n==='d'?r()*3.5:0),o.n==='d'?3.6:2.2,1.5,90,o.n==='d'?D:N);return s}
const anel=(r,x,y,a,b,j=.06)=>{const c=[],n=9,g=r()*6;for(let i=0;i<n;i++){const t=g+i/n*6.283,k=1+(r()-.5)*2*j;c.push([x+Math.cos(t)*a*k,y+Math.sin(t)*b*k])}return c};
const gl=(r,c,o)=>epi(r,curva(c,o.p||5.2,1,1),o);
const cripta=(r,c,o)=>epi(r,curva(c,o.p||5.2,0,-1),o);
/* tubo reto: larguras no topo e na base */
const tubo=(x,y0,y1,w0,w1,d=0)=>[[x-w0,y0],[x-w0+d*.3,y0+(y1-y0)*.3],[x-(w0+w1)/2+d*.6,y0+(y1-y0)*.6],[x-w1+d,y1-w1],[x+d,y1],[x+w1+d,y1-w1],[x+(w0+w1)/2+d*.6,y0+(y1-y0)*.6],[x+w0+d*.3,y0+(y1-y0)*.3],[x+w0,y0]];
const dedo=(x,y0,y1,w,d=0)=>[[x-w,y1],[x-w+d*.3,y1-(y1-y0)*.35],[x-w+d*.7,y0+(y1-y0)*.25],[x-w*.8+d,y0+w],[x+d,y0],[x+w*.8+d,y0+w],[x+w+d*.7,y0+(y1-y0)*.25],[x+w+d*.3,y1-(y1-y0)*.35],[x+w,y1]];
const vilo=(r,c,o)=>epi(r,curva(c,o.p||5.2,0,-1),{...o,vilo:1});
/* preenche uma faixa com perfis de glândula sem sobrepor */
function enche(r,x0,x1,y0,y1,a0,a1,o,j){const C=[];let s='';for(let t=0;t<2600&&C.length<70;t++){const k=t<900?1:t<1800?.82:.66,a=(a0+r()*(a1-a0))*k,b=a*(.72+r()*.4),x=x0+a+r()*(x1-x0-2*a),y=y0+b+r()*(y1-y0-2*b);if(y1-y0<2*b||C.some(q=>Math.hypot(q[0]-x,q[1]-y)<q[2]+Math.max(a,b)+(o.folga??.6)))continue;C.push([x,y,Math.max(a,b)]);s+=gl(r,anel(r,x,y,a,b,j),typeof o.fn==='function'?o.fn(a):o)}return s}
const X=window.DRAWX=window.DRAWX||{};
const j=(r,k)=>(r()-.5)*k;
Object.assign(X,{
 pnorm(r){let s=fundo(r)+sup(r,20,{});const e=50+r()*8,x0=18+r()*12;for(let x=x0;x<W+10;x+=e)s+=cripta(r,tubo(x,12,183+j(r,5),14.5,14,j(r,5)),{th:11.5,gob:.85});return s},
 phip(r){let s=fundo(r)+sup(r,20,{});const e=52+r()*6,x0=16+r()*14;for(let x=x0;x<W+14;x+=e){const w=20+r()*3;s+=cripta(r,[[x-w,10],[x-w,55],[x-w+1,100],[x-10,134],[x-8.5,160],[x-7,178],[x,183],[x+7,178],[x+8.5,160],[x+10,134],[x+w-1,100],[x+w,55],[x+w,10]],{th:10.5,gob:.4,cyt:'#f2c3d5',serr:q=>q.y<122?5.4:0,p:4.4})}return s},
 pssl(r){let s=fundo(r)+sup(r,20,{});const x0=36+r()*10,m=Math.floor(r()*3);[0,1,2,3].forEach(i=>{const x=x0+i*80,k=(i+m)%3,d=r()<.5?-1:1,w=15+r()*2;let c;
   if(k===0)c=[[x-w,10],[x-w,60],[x-w,115],[x-w-4,146],[x-33,153],[x-37,169],[x-28,182],[x,184],[x+28,182],[x+37,169],[x+33,153],[x+w+4,146],[x+w,115],[x+w,60],[x+w,10]];
   else if(k===1){c=[[x-w,10],[x-w,60],[x-w,120],[x-w-1,165],[x-w+4,182],[x+12,184],[x+38,183],[x+45,168],[x+36,153],[x+w+3,146],[x+w,115],[x+w,60],[x+w,10]];if(d<0)c=c.map(([a,b])=>[2*x-a,b]).reverse()}
   else c=[[x-w,10],[x-w+2,60],[x-w,105],[x-25,140],[x-28,168],[x-12,184],[x+12,184],[x+28,168],[x+25,140],[x+w,105],[x+w-2,60],[x+w,10]];
   s+=cripta(r,c,{th:10,gob:.45,cyt:'#f2c3d5',serr:()=>5.2,p:4.4})});return s},
 patub(r){let s=fundo(r,{cel:70})+sup(r,20,{...DISP});const e=46+r()*5,x0=18+r()*12;const xs=[];for(let x=x0;x<W+8;x+=e){const y1=70+r()*26;xs.push([x,y1]);s+=cripta(r,tubo(x,10,y1,15,14,j(r,8)),{...DISP,gob:.08})}
  return s+enche(r,-14,334,92,188,16,21,{...DISP,gob:.08},.05)},
 pavil(r){let s=`<rect width="320" height="220" fill="#fffafc"/><rect y="192" width="320" height="28" fill="#f3c6d4"/>`+musc(r,206);const e=52+r()*5,x0=14+r()*14;for(let x=x0;x<W+16;x+=e){const t=10+r()*22,w=6+r()*2;s+=vilo(r,dedo(x,t+14,204,w,j(r,26)),{...DISP,th:14,gob:.06});for(let y=t+36;y<196;y+=17)s+=nuc(x+j(r,6),y,3,1,80,N)}return s},
 patv(r){const m=r()<.5;let s=`<rect width="320" height="220" fill="#fffafc"/><rect x="150" y="18" width="170" height="180" fill="#f3c6d4"/><rect y="188" width="320" height="32" fill="#f3c6d4"/>`;for(let i=0;i<40;i++)s+=`<circle cx="${f(158+r()*160)}" cy="${f(28+r()*158)}" r="1.7" fill="${D}" opacity=".8"/>`;s+=musc(r,200);
  [24+j(r,8),82+j(r,8),134+j(r,4)].forEach(x=>{s+=vilo(r,dedo(x,24+r()*22,202,7,j(r,10)),{...DISP,th:13,gob:.06})});
  s+=`<g>${enche(r,158,334,16,198,15,20,{...DISP,gob:.08},.05)}</g>`;return m?`<g transform="translate(320 0) scale(-1 1)">${s}</g>`:s},
 padenoca(r){const q=90+r()*40;let s=`<rect width="320" height="220" fill="#f1cbd8"/>`;
  for(let i=0;i<60;i++){const x=r()*W,y=60+r()*160,l=30+r()*50,a=j(r,1.2);s+=`<path d="M${f(x)} ${f(y)} q${f(l/2)} ${f(j(r,22))} ${f(l)} ${f(l*Math.sin(a))}" stroke="${r()<.5?'#fbe3ec':'#e3a2bb'}" stroke-width="${f(1+r()*2)}" fill="none"/>`}
  for(let i=0;i<50;i++)s+=nuc(r()*W,60+r()*160,4,1.1,j(r,70),N);
  s+=`<rect width="320" height="52" fill="#f3c6d4"/>`+enche(r,-14,334,-14,52,14,18,{...DISP,gob:.06},.05)+musc(r,52,[[0,q-22],[q+70+r()*30,320]]).replace(/<rect y="61"[^>]*>/,'');
  const inv={fn:a=>({n:'x',cyt:'#dc97ba',th:9+r()*2,luz:'#fbeef3',folga:9,p:4.8}),folga:9};
  s+=enche(r,-6,326,72,222,18,32,inv,.26);
  for(let i=0;i<7;i++){const x=20+r()*280,y=80+r()*130;for(let k=0;k<4;k++)s+=nuc(x+j(r,11),y+j(r,9),3,2.2,r()*180,D)}
  return s},
 gantro(r){let s=fundo(r,{topo:16})+sup(r,18,{cyt:'#fdf3f8'});const fo={mucina:1,cyt:'#f6c9da',th:11};const e=54+r()*6;for(let x=20+r()*14;x<W+14;x+=e)s+=cripta(r,tubo(x,8,100+j(r,16),17,11,j(r,8)),fo);return s+enche(r,-8,328,110,188,10,13,{n:'b',cyt:'#fbeaf2',th:7.5,p:4.4},.06)},
 gcorpo(r){let s=fundo(r,{topo:16,cel:30})+sup(r,18,{cyt:'#fdf3f8'});const e=40+r()*3;for(let x=12+r()*10;x<W+14;x+=e){s+=cripta(r,tubo(x,8,58+j(r,8),14,10,0),{mucina:1,cyt:'#f6c9da',th:10});[-10,10].forEach(d=>{const X0=x+d,m=j(r,3);s+=cripta(r,tubo(X0,60,142,8.6,8.6,m),{n:'c',cyt:'#ee93b0',th:7.4,p:4.6})+cripta(r,tubo(X0+m,134,187,8.6,8.6,j(r,3)),{n:'b',cyt:'#b9a8dc',th:7.4,p:4.6})})}return s},
 ghip(r){let s=fundo(r,{topo:16,lp:'#fae2ea',cel:120})+sup(r,18,{cyt:'#fdf3f8'});const fo={mucina:1,cyt:'#f6c9da',th:10.5};
  [40+j(r,12),150+j(r,16),262+j(r,12)].forEach((x,i)=>{const a=14+r()*5,c=[[x-15,6]],R=[[x+15,6]];for(let k=1;k<5;k++){const y=6+k*26,dx=(k%2?1:-1)*(9+r()*7)*(i%2?1:-1),w=k===3?24+r()*8:a;c.push([x+dx-w,y]);R.push([x+dx+w,y])}const y=140+r()*10;s+=cripta(r,[...c,[x-10,y],[x,y+8],[x+10,y],...R.reverse()],fo)});
  [[95,70],[206,64],[92,160],[205,150],[310,150],[20,166],[150,182]].forEach(([x,y])=>{const a=14+r()*12;s+=gl(r,anel(r,x+j(r,8),y+j(r,8),a,a*(.7+r()*.3),.1),{...fo,th:9})});return s},
 gfund(r){let s=fundo(r,{topo:16,cel:36})+sup(r,18,{cyt:'#fdf3f8'});for(let x=20+r()*12;x<W;x+=62)s+=cripta(r,tubo(x,8,42+r()*8,13,9,0),{mucina:1,cyt:'#f6c9da',th:9.5});
  const C=[[70+j(r,20),104,30,24],[176+j(r,20),92,36,24],[272+j(r,14),124,27,34],[130+j(r,16),156,32,20]];C.forEach(([x,y,a,b])=>{s+=gl(r,anel(r,x,y,a,b,.09),{n:'b',cyt:r()<.5?'#ee93b0':'#cfa9cf',th:5.5,p:4.6})});
  for(let t=0,n=0;t<700&&n<26;t++){const x=r()*W,y=62+r()*122;if(C.some(q=>((q[0]-x)/(q[2]+13))**2+((q[1]-y)/(q[3]+12))**2<1))continue;C.push([x,y,9,8]);n++;s+=gl(r,anel(r,x,y,9.5,9,.05),{n:'c',cyt:y>140?'#b9a8dc':'#ee93b0',th:7.6,p:4.6})}return s},
 dnorm(r){let s=`<rect width="320" height="220" fill="#fffafc"/><rect y="130" width="320" height="90" fill="#f3c6d4"/>`;const e=52+r()*6;for(let x=16+r()*14;x<W+16;x+=e){s+=vilo(r,dedo(x,22+r()*12,142,8,j(r,12)),{th:10,gob:.3});for(let y=40;y<136;y+=15)s+=`<circle cx="${f(x+j(r,8))}" cy="${y}" r="1.7" fill="${D}"/>`}
  for(let x=8+r()*8;x<W+8;x+=29)s+=cripta(r,tubo(x,136,176,10,10,0),{th:7.6,gob:.3,p:4.4});s+=musc(r,182);for(let x=20;x<W;x+=26)s+=gl(r,anel(r,x+j(r,5),206,10,9,.05),{n:'b',cyt:'#fbeef4',th:7.4,p:4.4});return s},
 dadeno(r){let s=`<rect width="320" height="220" fill="#fffafc"/><rect y="140" width="320" height="80" fill="#f3c6d4"/>`;const e=52+r()*4;for(let x=16+r()*12;x<W+16;x+=e)s+=vilo(r,dedo(x,30+r()*14,150,7,j(r,10)),{...DISP,th:12.5,gob:.12});
  s+=enche(r,-8,328,148,184,11,14,{...DISP,th:9.5,p:4.8},.05)+musc(r,184);for(let x=20;x<W;x+=26)s+=gl(r,anel(r,x+j(r,5),208,10,9,.05),{n:'b',cyt:'#fbeef4',th:7.4,p:4.4});return s}
});
window.VARIA=['pnorm','phip','pssl','patub','patv','pavil','padenoca','gantro','gcorpo','ghip','gfund','dnorm','dadeno'];
window.PD={curva,cripta,vilo,gl,anel,tubo,dedo,fundo,sup,musc,enche,DISP,nuc};
}
/* barras de arrastar: o desenho muda aos poucos */
{
const {cripta,vilo,gl,anel,tubo,dedo,fundo,sup,musc,enche,DISP,nuc}=window.PD,X=window.DRAWX;
const R=z=>()=>{z|=0;z=z+0x6D2B79F5|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let VT,VV;const lp=(a,b,k)=>a+(b-a)*k;
/* componente viloso: 0 a 10 = 0 a 100% */
const vilo100={n:10,rot:['Arraste para mudar a parte vilosa','Drag to change the villous part'],
 passo(v){const p=Math.round(v*10),pc=[`Componente viloso: ${p}%`,`Villous component: ${p}%`];return p<25?{t:['Adenoma tubular','Tubular adenoma'],p:pc}:p<=75?{t:['Adenoma túbulo-viloso','Tubulovillous adenoma'],p:pc}:{t:['Adenoma viloso','Villous adenoma'],p:pc}},
 svg(v){VT=VT||X.patub(R(77));VV=VV||X.pavil(R(31));const x=320*(1-v/10);return `<defs><clipPath id="vca"><rect width="${x}" height="200"/></clipPath><clipPath id="vcb"><rect x="${x}" width="${320-x}" height="200"/></clipPath></defs><g clip-path="url(#vca)">${VT}</g><g clip-path="url(#vcb)">${VV}</g><path d="M${x} 0V200" stroke="#4a2bd6" stroke-width="2" stroke-dasharray="5 4"/>`}};
/* serrilhado: 0 normal, 1 hiperplásico, 2 lesão serrilhada séssil */
const FN=[[-14.5,10],[-14.5,60],[-14.5,115],[-14.5,140],[-14.5,158],[-14,172],[-8,181]],FH=[[-21,10],[-21,55],[-20,100],[-10,134],[-8.5,158],[-7,174],[-4,181]],FS=[[-16,10],[-16,60],[-16,115],[-20,146],[-33,154],[-36,170],[-26,182]];
const serra={n:2,rot:['Arraste do normal à lesão serrilhada séssil','Drag from normal to sessile serrated lesion'],
 passo(v){return [{t:['Mucosa normal','Normal mucosa'],p:['Cripta reta, com muitas caliciformes. A luz é lisa.','Straight crypt with many goblet cells. The lumen is smooth.']},{t:['Pólipo hiperplásico','Hyperplastic polyp'],p:['Serrilhado na metade de cima. A base é estreita e reta.','Serration in the upper half. The base is narrow and straight.']},{t:['Lesão serrilhada séssil','Sessile serrated lesion'],p:['O serrilhado chega à base, que alarga e corre deitada.','Serration reaches the base, which widens and runs flat.']}][Math.round(v)]},
 svg(v){const r=R(5),k=v%1||(v===2?1:0),[A,B]=v<1?[FN,FH]:[FH,FS],m=A.map((p,i)=>[lp(p[0],B[i][0],k),lp(p[1],B[i][1],k)]),fim=v<=1?122:lp(122,200,v-1),amp=v<=1?v*5.4:5.4;let s=fundo(r,{cel:60})+sup(r,20,{});
  [42,120,198,276].forEach(x=>{s+=cripta(r,[...m.map(([a,b])=>[x+a,b]),[x,184],...m.slice().reverse().map(([a,b])=>[x-a,b])],{th:lp(11.5,10,Math.min(1,v)),gob:lp(.85,.42,Math.min(1,v)),cyt:'#f4c0d3',serr:q=>q.y<fim?amp:0,p:4.5})});return s}};
/* invasão no cólon: quatro cenas que se fundem */
let CEN;const cenas=()=>CEN||(CEN=[0,1,2,3].map(i=>{const r=R(40+i),mm=116;let s=`<rect width="320" height="200" fill="#f3c6d4"/>`;
  if(i===3){s+=`<rect y="${mm+8}" width="320" height="80" fill="#efc3d2"/>`;for(let k=0;k<34;k++)s+=`<path d="M${(r()*300).toFixed(0)} ${(128+r()*70).toFixed(0)} q20 ${(r()*16-8).toFixed(0)} 46 ${(r()*14-7).toFixed(0)}" stroke="${r()<.5?'#fbe3ec':'#df9cb6'}" stroke-width="2" fill="none"/>`}else s+=`<rect y="${mm+8}" width="320" height="80" fill="#fbe7ee"/>`;
  const alto={n:'x',cyt:'#dc97ba',th:12,luz:'#fbeef3'};
  if(i===0)s+=enche(r,-12,332,4,mm-2,15,20,{...DISP,gob:.1},.05);
  if(i===1)s+=enche(r,-12,332,4,mm-2,20,30,{...alto,folga:-1},.12);
  if(i>=2){s+=enche(r,-12,332,4,mm-2,16,26,{...alto,folga:2},.28);for(let k=0;k<26;k++)s+=nuc(r()*320,8+r()*(mm-14),3,2.2,r()*180,'#33195f')}
  s+=musc(r,mm,i===3?[[0,96],[214,320]]:null).replace(/<rect y="125"[^>]*>/,'');
  if(i===3)s+=enche(r,84,236,mm-10,198,14,24,{...alto,th:9,folga:5},.28)+enche(r,20,300,134,198,12,18,{...alto,th:8,folga:9},.28);
  else for(let k=0;k<12;k++)s+=nuc(r()*320,134+r()*60,4,1,r()*30,'#4f2c86');
  return s}));
const inv={n:3,rot:['Arraste do adenoma ao carcinoma invasor','Drag from adenoma to invasive carcinoma'],
 passo(v){return [{t:['Displasia de baixo grau','Low-grade dysplasia'],p:['Núcleos em lápis, ainda alinhados. A faixa rosa, a muscular da mucosa, está inteira.','Pencil-like nuclei, still aligned. The pink band, the muscularis mucosae, is intact.']},{t:['Displasia de alto grau','High-grade dysplasia'],p:['Núcleos redondos e desalinhados, glândulas coladas. Ainda dentro da membrana basal.','Round, disordered nuclei, glands packed together. Still within the basement membrane.']},{t:['Carcinoma intramucoso','Intramucosal carcinoma'],p:['Glândulas irregulares e células soltas na lâmina própria. No cólon, ainda é pTis.','Irregular glands and single cells in the lamina propria. In the colon this is still pTis.']},{t:['Carcinoma invasor da submucosa','Submucosal invasive carcinoma'],p:['O tumor atravessou a muscular da mucosa e provocou estroma reativo. No cólon, é pT1.','The tumour crossed the muscularis mucosae and caused a reactive stroma. In the colon this is pT1.']}][Math.round(v)]},
 svg(v){const c=cenas(),i=Math.min(2,Math.floor(v)),k=Math.max(0,Math.min(1,(v-i-.38)/.24));return `<g>${c[i]}</g>${k>.02?`<g opacity="${k.toFixed(2)}">${c[i+1]}</g>`:''}`}};
window.BARRAS={vilo:vilo100,serra,inv};
}
