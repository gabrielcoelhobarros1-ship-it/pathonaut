/* Pathonaut: "toque na pista" (10 questões), barra do processamento (29/12/2026). Texto próprio, de conhecimento geral. Rascunho, sem revisão de patologista. */
{
/* z: áreas na ordem em que são testadas. e = elipse [cx,cy,rx,ry], r = retângulo [x,y,l,a]; a última vale para o resto do desenho. a = índice da área certa. */
const T=(id,img,q,z,a,ex)=>({id,k:'tap',img,q,o:z.map(x=>x[0]),z:z.map(x=>x[1]),a,ex});
window.PISTA={
 tp1:[
  T('tp1a','skin',['Pele normal. Toque na camada de queratina.','Normal skin. Tap the keratin layer.'],[
   [['Camada de queratina','Keratin layer'],{r:[0,0,320,32]}],[['Epiderme com núcleos','Epidermis with nuclei'],{r:[0,32,320,72]}],[['Derme','Dermis'],0]],0,
   ['A queratina é a capa rosa sem núcleos, na superfície. Embaixo dela vêm a epiderme, cheia de núcleos, e a derme.','Keratin is the pink cap without nuclei, on the surface. Below it come the epidermis, full of nuclei, and the dermis.']),
  T('tp1b','nmfigado',['Fígado normal. Toque na veia central.','Normal liver. Tap the central vein.'],[
   [['Veia central','Central vein'],{e:[160,110,34,34]}],[['Espaço porta','Portal tract'],{e:[24,24,38,38]}],[['Cordões de hepatócitos','Hepatocyte plates'],0]],0,
   ['A veia central fica sozinha, no ponto de onde saem os cordões. No espaço porta há três estruturas juntas: veia, artéria e ducto biliar.','The central vein stands alone, at the point the plates spread from. The portal tract holds three structures together: vein, artery and bile duct.']),
  T('tp1c','nmrim',['Rim normal. Toque onde o sangue é filtrado.','Normal kidney. Tap where blood is filtered.'],[
   [['Glomérulo','Glomerulus'],{e:[160,112,62,62]}],[['Túbulos','Tubules'],0]],0,
   ['O sangue é filtrado no glomérulo, o novelo de capilares dentro de uma cápsula. Os túbulos em volta reabsorvem parte do filtrado.','Blood is filtered in the glomerulus, the tuft of capillaries inside a capsule. The tubules around it reabsorb part of the filtrate.']),
  T('tp1d','vilos',['Intestino delgado normal. Toque na parte que aumenta a área de absorção.','Normal small bowel. Tap the part that increases the absorptive area.'],[
   [['Vilosidades','Villi'],{r:[0,0,320,136]}],[['Criptas','Crypts'],{r:[0,136,320,52]}],[['Muscular da mucosa','Muscularis mucosae'],0]],0,
   ['As vilosidades são os dedos voltados para a luz. As criptas ficam embaixo e renovam o epitélio.','Villi are the fingers facing the lumen. Crypts lie below and renew the epithelium.']),
  T('tp1e','caseoso',['Granuloma. Toque na necrose caseosa.','Granuloma. Tap the caseous necrosis.'],[
   [['Necrose caseosa','Caseous necrosis'],{e:[160,111,60,42]}],[['Células epitelioides','Epithelioid cells'],{e:[160,110,108,90]}],[['Linfócitos e estroma','Lymphocytes and stroma'],0]],0,
   ['A necrose fica no centro: rosa, granulosa e sem contorno de células. Em volta estão as células epitelioides e, por fora, os linfócitos.','Necrosis sits in the centre: pink, granular and without cell outlines. Around it are epithelioid cells and, outside, lymphocytes.']),
  T('tp1f','nmcalcio',['Toque no lado que mostra calcificação metastática.','Tap the side that shows metastatic calcification.'],[
   [['Esquerda: tecido saudável e muito cálcio no sangue','Left: healthy tissue and a lot of calcium in the blood'],{r:[0,0,160,220]}],[['Direita: tecido lesado e cálcio normal no sangue','Right: damaged tissue and normal calcium in the blood'],0]],0,
   ['Na metastática, o tecido é saudável e o cálcio do sangue está alto. No outro lado, o cálcio se deposita no tecido lesado: é a distrófica.','In metastatic calcification the tissue is healthy and blood calcium is high. On the other side, calcium settles in damaged tissue: that is dystrophic.'])],
 tp2:[
  T('tp2a','hpylori',['Biópsia de estômago. Toque onde se procura o H. pylori.','Stomach biopsy. Tap where you look for H. pylori.'],[
   [['Muco da superfície','Surface mucus'],{r:[0,24,320,48]}],[['Luz do estômago','Gastric lumen'],{r:[0,0,320,24]}],[['Epitélio','Epithelium'],{r:[0,72,320,42]}],[['Lâmina própria','Lamina propria'],0]],0,
   ['O H. pylori vive no muco, encostado na superfície do epitélio. Ele não costuma ser achado dentro da lâmina própria.','H. pylori lives in the mucus, right against the surface of the epithelium. It is not usually found inside the lamina propria.']),
  T('tp2b','barrett',['Biópsia de esôfago. Toque no epitélio com metaplasia intestinal.','Oesophageal biopsy. Tap the epithelium with intestinal metaplasia.'],[
   [['Epitélio colunar com células caliciformes','Columnar epithelium with goblet cells'],{r:[128,0,192,124]}],[['Epitélio escamoso','Squamous epithelium'],{r:[0,0,128,112]}],[['Lâmina própria','Lamina propria'],0]],0,
   ['As células caliciformes, com a gota clara de mucina, mostram a metaplasia intestinal. O lado em camadas é o epitélio escamoso normal do esôfago.','Goblet cells, with their pale drop of mucin, show intestinal metaplasia. The layered side is the normal squamous epithelium of the oesophagus.']),
  T('tp2c','celiaca',['Duodeno sem vilosidades. Toque onde contar os linfócitos intraepiteliais.','Duodenum without villi. Tap where to count intraepithelial lymphocytes.'],[
   [['Epitélio da superfície','Surface epithelium'],{r:[0,12,320,38]}],[['Criptas','Crypts'],{r:[0,50,320,138]}],[['Muscular da mucosa','Muscularis mucosae'],0]],0,
   ['Os linfócitos intraepiteliais são contados no epitélio da superfície. Criptas longas e superfície plana completam o quadro, mas não bastam para dizer a causa.','Intraepithelial lymphocytes are counted in the surface epithelium. Long crypts and a flat surface complete the picture, but do not prove the cause.'])],
 p1:[
  T('p1t1','apendagudo',['Parede do apêndice. Toque na camada que, com neutrófilos, confirma apendicite aguda.','Appendix wall. Tap the layer that, with neutrophils, confirms acute appendicitis.'],[
   [['Muscular própria','Muscularis propria'],{r:[0,98,320,86]}],[['Mucosa','Mucosa'],{r:[0,0,320,64]}],[['Submucosa','Submucosa'],{r:[0,64,320,34]}],[['Serosa e gordura','Serosa and fat'],0]],0,
   ['A faixa rosa é a muscular própria. Neutrófilos ali confirmam a apendicite aguda. Só na serosa, procure a causa fora do apêndice.','The pink band is the muscularis propria. Neutrophils there confirm acute appendicitis. If only on the serosa, look for a cause outside the appendix.'])]
};

/* ---------- barra: do frasco à lâmina ---------- */
const N='#4f2c86',mix=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
const P=[],r=(z=>()=>(z=(z*16807)%2147483647)/2147483647)(4711);
for(let y=0;y<5;y++)for(let x=0;x<8;x++)P.push([78+x*23+(r()-.5)*9,50+y*24+(r()-.5)*8,r()]);
/* passos: tecido, gotas, núcleo, espessura */
const PS=[
 {t:['Formalina','Formalin'],p:['Para a autólise e firma o tecido. As gotas azuis são a água.','Stops autolysis and firms the tissue. The blue drops are water.'],b:'#e9d3c4',g:'#5fa3d0',n:'#cdb4a6'},
 {t:['Álcool','Alcohol'],p:['Entra aos poucos e tira a água.','Enters gradually and removes the water.'],b:'#eadbd0',g:'#a98fe0',n:'#cdb9ad'},
 {t:['Xilol','Xylene'],p:['Tira o álcool e deixa o tecido translúcido.','Removes the alcohol and makes the tissue translucent.'],b:'#f3ebe4',g:'#7fcf9f',n:'#dccfc6'},
 {t:['Parafina','Paraffin'],p:['Preenche o tecido e endurece: agora é um bloco.','Fills the tissue and hardens: now it is a block.'],b:'#f4ead2',g:'#f0b429',n:'#d9cdb8'},
 {t:['Corte','Section'],p:['O micrótomo tira uma fatia fina, quase sem cor. Depois a parafina sai, para o corante entrar.','The microtome takes a thin slice, almost colourless. Then the paraffin is removed so the dye can enter.'],b:'#f7f3ee',g:'#f7f3ee',n:'#e4dcd6'},
 {t:['Hematoxilina','Haematoxylin'],p:['Cora os núcleos de azul-arroxeado.','Stains the nuclei blue-purple.'],b:'#f3eff6',g:'#f3eff6',n:N},
 {t:['Eosina','Eosin'],p:['Cora citoplasma e colágeno de rosa. A lâmina está pronta.','Stains cytoplasm and collagen pink. The slide is ready.'],b:'#f3b3c8',g:'#f3b3c8',n:N}];
window.PROC={n:PS.length-1,passo:v=>PS[Math.round(v)],svg(v){const i=Math.min(PS.length-2,Math.floor(v)),k=v-i,a=PS[i],b=PS[i+1],cor=mix(a.b,b.b,k),nu=mix(a.n,b.n,k);
 const alto=v<=3?1:v>=4?0:4-v,fat=v>3.05;let s='<rect width="320" height="200" fill="#f6f3ec"/>';
 if(v>=4.2)s+=`<rect x="24" y="22" width="272" height="156" rx="8" fill="#fff" stroke="#b9c6cf" stroke-width="2" opacity="${Math.min(1,(v-4.2)/.5).toFixed(2)}"/>`;
 if(alto>0)s+=`<rect x="${(62+14*alto).toFixed(1)}" y="${(34+14*alto).toFixed(1)}" width="196" height="128" rx="14" fill="${mix(cor,'#8a7a6a',.35)}"/>`;
 if(v>=2.5&&v<4)s+=`<rect x="52" y="24" width="216" height="148" rx="6" fill="#f7e2a4" opacity="${(Math.min(1,(v-2.5)*2)*(fat?Math.max(0,4-v):1)).toFixed(2)}"/>`;
 s+=`<rect x="62" y="34" width="196" height="128" rx="14" fill="${cor}" stroke="#1c1917" stroke-width="2"/>`;
 P.forEach(([x,y,q],j)=>{if(j%2){s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6.4" ry="5" fill="${nu}"/>`}else if(v<4){const c=q<k?b.g:a.g;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.4" fill="${c}" opacity="${v>3?(4-v).toFixed(2):1}"/>`}});
 if(v>3&&v<4){const y=34+(v-3)*128;s+=`<rect x="40" y="${(y-5).toFixed(1)}" width="240" height="9" rx="2" fill="#9aa6b2" stroke="#1c1917" stroke-width="1.6"/>`}
 return s}};
}
