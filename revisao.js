/* Atypia: modo de revisão do banco novo (window.QBX).
   As marcas ficam só neste aparelho (localStorage 'atypia-revisao-v1') até serem copiadas.
   Não altera o conteúdo das questões. Usa window.ATY, que o index.html expõe. */
(function(){
const KEY='atypia-revisao-v1';
const NVL={grad:['Graduação','Med school'],r1:['R1','R1'],r2:['R2','R2'],r3:['R3','R3'],pat:['Patologista','Pathologist'],sub:['Subespecialista','Subspecialist']};
const NVO=['grad','r1','r2','r3','pat','sub'];
const ST={ok:['Ok','OK'],fix:['Corrigir','Fix'],drop:['Descartar','Discard']};
const T={
 h:['Revisão do banco','Bank review'],
 lead:['Veja cada questão com o gabarito e as explicações e marque ok, corrigir ou descartar. As marcas ficam só neste aparelho até você copiar e mandar.','See each question with its answer and explanations, then mark it OK, fix or discard. Marks stay on this device until you copy and send them.'],
 back:['Banco de questões','Question bank'],open:['Revisar novas','Review new'],
 area:['Área','Area'],allA:['Todas as áreas','All areas'],lvl:['Nível','Level'],allL:['Todos','All'],
 show:['Mostrar','Show'],pend:['Pendentes','To review'],all:['Todas','All'],
 samp:['Quantas','How many'],s20:['Amostra de 20','Sample of 20'],sall:['Todas da seleção','Whole selection'],
 of:['de','of'],done:['revisadas','reviewed'],left:['faltam','left'],total:['No banco novo','In the new bank'],
 none:['Nada para mostrar com esses filtros.','Nothing to show with these filters.'],
 allDone:['Todas desta seleção estão revisadas. Troque o filtro "Mostrar" para ver de novo.','Everything in this selection is reviewed. Change "Show" to see them again.'],
 fixq:['O que corrigir?','What should change?'],dropq:['Motivo (opcional)','Reason (optional)'],
 fixph:['Ex.: a alternativa B também está certa; trocar a explicação de C…','E.g. option B is also right; rewrite the explanation for C…'],
 savefix:['Salvar e seguir','Save and go on'],savedrop:['Descartar e seguir','Discard and go on'],cancel:['Cancelar','Cancel'],
 undo:['Desfazer marca','Undo mark'],prev:['‹ Anterior','‹ Previous'],next:['Próxima ›','Next ›'],
 marked:['Marcada','Marked'],changed:['A questão mudou depois da sua marca.','The question changed after you marked it.'],
 keys:['Atalhos no teclado: O = ok, C = corrigir, D = descartar, setas = navegar.','Keyboard: O = OK, C = fix, D = discard, arrows = move.'],
 exh:['Mandar as marcas','Send your marks'],
 exd:['Copie o texto e cole na conversa com o Claude. As questões não mudam até você pedir.','Copy the text and paste it in your chat with Claude. Questions don\'t change until you ask.'],
 copy:['Copiar texto','Copy text'],copyj:['Copiar JSON','Copy JSON'],copied:['Copiado','Copied'],
 send:['Mandar ao Claude','Send to Claude'],sent:['Confira o canal.','Check the channel.'],notsent:['Pode não ter chegado ao Claude. Copie o texto.','This may not have reached Claude. Copy the text.'],
 clear:['Apagar todas as marcas','Clear all marks'],clear2:['Toque de novo para apagar','Tap again to clear'],
 nomarks:['Nenhuma marca ainda.','No marks yet.'],note:['Nota','Note'],ans:['Gabarito','Answer'],img:['imagem','image']
};
let R=load(),mode=null,draft='',clearArm=false,flash='';
function load(){let v=null;try{v=JSON.parse(localStorage.getItem(KEY))}catch(e){}v=v&&typeof v==='object'?v:{};v.m=v.m&&typeof v.m==='object'?v.m:{};v.f=Object.assign({a:'',nv:'all',st:'pend',n:20},v.f||{});return v}
function save(){try{localStorage.setItem(KEY,JSON.stringify(R))}catch(e){}}
const A=()=>window.ATY;
const en=()=>A().lang()==='en';
const t=k=>T[k][en()?1:0];
const E=s=>A().esc(String(s==null?'':s));
const nvn=v=>NVL[v]?NVL[v][en()?1:0]:v;
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
const qhash=q=>hash(JSON.stringify([q.q,q.o,q.k,q.e,q.w]));
const pool=()=>(window.QBX||[]);
const order=l=>l.slice().sort((x,y)=>hash('s'+x.id).localeCompare(hash('s'+y.id))||x.id.localeCompare(y.id));
function base(){const f=R.f;let l=pool().filter(q=>(!f.a||q.a===f.a)&&(f.nv==='all'||q.nv===f.nv));l=order(l);if(f.n===20)l=l.slice(0,20);return l}
function list(){const f=R.f,b=base();if(f.st==='all')return b;if(f.st==='pend')return b.filter(q=>!R.m[q.id]);return b.filter(q=>R.m[q.id]&&R.m[q.id].s===f.st)}
function areas(){const c={};pool().forEach(q=>{c[q.a]=c[q.a]||[0,0];c[q.a][0]++;if(R.m[q.id])c[q.a][1]++});return Object.entries(c).sort((x,y)=>x[0].localeCompare(y[0],'pt'))}
function curQ(l){let q=l.find(x=>x.id===R.cur);if(!q&&l.length){q=l[0];R.cur=q.id}return q}

function render(){
 if(R.f.a&&!pool().some(q=>q.a===R.f.a))R.f.a='';
 const a=A(),f=R.f,b=base(),l=list(),q=curQ(l),i=q?l.indexOf(q):-1;
 const nb=b.filter(x=>R.m[x.id]).length,cnt=s=>b.filter(x=>R.m[x.id]&&R.m[x.id].s===s).length;
 const all=pool().length,alld=pool().filter(x=>R.m[x.id]).length;
 const seg=(k,vals,cls)=>`<div class="seg ${cls||''}" role="group">${vals.map(([v,lb])=>`<button data-rv="f" data-k="${k}" data-v="${v}" aria-pressed="${String(f[k])===String(v)}">${lb}</button>`).join('')}</div>`;
 let h=`<div class="page rvp"><button class="back" data-rv="back">‹ ${t('back')}</button><h1>${t('h')}</h1><p class="lead">${t('lead')}</p>
 <div class="rvbar"><div><b>${nb}</b> ${t('of')} ${b.length} ${t('done')}</div><div class="rvc"><span class="rvt ok">${ST.ok[en()?1:0]} ${cnt('ok')}</span><span class="rvt fix">${ST.fix[en()?1:0]} ${cnt('fix')}</span><span class="rvt drop">${ST.drop[en()?1:0]} ${cnt('drop')}</span></div><div class="bar"><i style="width:${b.length?nb/b.length*100:0}%"></i></div><p class="hint">${t('total')}: ${alld} ${t('of')} ${all} ${t('done')}</p></div>
 <label class="fl" for="rvarea">${t('area')}</label><select class="sel" id="rvarea"><option value="">${t('allA')} (${all})</option>${areas().map(([n,c])=>`<option value="${E(n)}" ${f.a===n?'selected':''}>${E(n)} (${c[1]}/${c[0]})</option>`).join('')}</select>
 <span class="fl">${t('lvl')}</span>${seg('nv',[['all',t('allL')],...NVO.map(v=>[v,nvn(v)])],'rvseg')}
 <span class="fl">${t('samp')}</span>${seg('n',[[20,t('s20')],[0,t('sall')]])}
 <label class="fl" for="rvst">${t('show')}</label><select class="sel" id="rvst">${[['pend',t('pend')],['all',t('all')],['ok',ST.ok[en()?1:0]],['fix',ST.fix[en()?1:0]],['drop',ST.drop[en()?1:0]]].map(([v,lb])=>`<option value="${v}" ${f.st===v?'selected':''}>${lb}</option>`).join('')}</select>`;
 if(!q){h+=`<div class="empty"><p>${b.length&&f.st==='pend'?t('allDone'):t('none')}</p></div>`}
 else{
  const it=a.ITEMS[q.id]||{},m=R.m[q.id],was=m&&m.h!==qhash(q);
  h+=`<section class="rvq" id="rvq" aria-label="${E(q.id)}"><p class="kind kr"><span>${i+1} ${t('of')} ${l.length} · ${E(q.id)} · ${E(q.a)} · ${E(nvn(q.nv))}${q.img?' · '+t('img'):''}</span>${m?`<span class="rvt ${m.s}">${t('marked')}: ${ST[m.s][en()?1:0]}</span>`:''}</p>
  ${was?`<p class="warnx">${t('changed')}</p>`:''}
  ${a.figOf(it)}<h2 class="q">${E(a.tx(q.q))}</h2>${a.optsHTML(it,undefined,true,false)}${a.sumHTML(it)}
  ${m&&m.n?`<p class="sum"><b>${t('note')}:</b> ${E(m.n)}</p>`:''}`;
  if(mode){h+=`<div class="repbox"><label class="fl" for="rvnote" style="margin-top:0">${mode==='fix'?t('fixq'):t('dropq')}</label><textarea id="rvnote" class="sel rvnote" rows="4" placeholder="${E(t('fixph'))}">${E(draft)}</textarea>
   <div class="row2" style="margin-top:10px"><button class="btn ghost" data-rv="cancel">${t('cancel')}</button><button class="btn" data-rv="save" ${mode==='fix'&&!draft.trim()?'disabled':''}>${mode==='fix'?t('savefix'):t('savedrop')}</button></div></div>`}
  else h+=`<div class="rv3"><button class="rvb ok" data-rv="ok" aria-pressed="${!!(m&&m.s==='ok')}">✓ ${ST.ok[en()?1:0]}</button><button class="rvb fix" data-rv="fix" aria-pressed="${!!(m&&m.s==='fix')}">✎ ${ST.fix[en()?1:0]}</button><button class="rvb drop" data-rv="drop" aria-pressed="${!!(m&&m.s==='drop')}">✕ ${ST.drop[en()?1:0]}</button></div>`;
  h+=`<div class="row2" style="margin-top:10px"><button class="btn ghost" data-rv="prev" ${i<=0?'disabled':''}>${t('prev')}</button><button class="btn ghost" data-rv="next" ${i>=l.length-1?'disabled':''}>${t('next')}</button></div>
  ${m?`<button class="repb" data-rv="undo">${t('undo')}</button>`:''}<p class="hint">${t('keys')}</p></section>`;
 }
 const n=Object.keys(R.m).length;
 h+=`<h2 class="s">${t('exh')} (${n})</h2>${n?`<p class="hint">${t('exd')}</p><textarea id="rvtx" class="reptx sel" readonly rows="6">${E(text())}</textarea>
 <div class="row2" style="margin:8px 0 8px"><button class="btn ghost" data-rv="copyj">${t('copyj')}</button><button class="btn" data-rv="copy">${t('copy')}</button></div>
 <button class="btn ghost" data-rv="send" id="rvsend" hidden style="margin-top:4px">${t('send')}</button><p class="hint" id="rvmsg" role="status">${E(flash)}</p>
 <button class="repb" data-rv="clear">${clearArm?t('clear2'):t('clear')}</button>`:`<p class="hint">${t('nomarks')}</p>`}</div>`;
 a.shell(h,'bank');
 const nt=document.getElementById('rvnote');if(nt){nt.focus();nt.setSelectionRange(nt.value.length,nt.value.length)}
 room();
}
function rows(){return pool().filter(q=>R.m[q.id]).map(q=>{const m=R.m[q.id];return {id:q.id,area:q.a,nivel:q.nv,status:{ok:'ok',fix:'corrigir',drop:'descartar'}[m.s],nota:m.n||'',data:m.d,mudou_depois:m.h!==qhash(q),enunciado:q.q,gabarito:q.o[q.k]}})}
function text(){const r=rows(),c=s=>r.filter(x=>x.status===s).length;
 return `Revisão do banco Pathonaut · ${r.length} marcas (ok ${c('ok')}, corrigir ${c('corrigir')}, descartar ${c('descartar')})\n`+r.map(x=>`[${x.status}] ${x.id} · ${x.area} · ${nvn(x.nivel)} · ${x.enunciado.slice(0,90)}${x.enunciado.length>90?'…':''}${x.nota?`\n   nota: ${x.nota}`:''}${x.mudou_depois?'\n   (a questão mudou depois da marca)':''}`).join('\n')}
function json(){return JSON.stringify({app:'Atypia',tipo:'revisao-banco',marcas:rows()},null,1)}
function copy(s,btn){const done=()=>{btn.textContent=t('copied')};let ok=false;const ta=document.createElement('textarea');ta.value=s;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{ok=document.execCommand('copy')}catch(e){}ta.remove();if(ok)return done();try{navigator.clipboard.writeText(s).then(done,()=>{const x=document.getElementById('rvtx');x&&x.select()})}catch(e){}}
let roomP=null;
function room(){const b=document.getElementById('rvsend');if(!b)return;try{if(!roomP&&window.claude&&window.claude.use)roomP=window.claude.use('room')}catch(e){roomP=null}if(!roomP)return;
 roomP.then(async r=>{const can=await (r&&r.canSendToClaudeSession?r.canSendToClaudeSession():Promise.resolve('off')).catch(()=>'off');const bb=document.getElementById('rvsend');if(!bb)return;bb.hidden=can!=='available';
  bb.onclick=()=>{const m=document.getElementById('rvmsg');if(m)m.textContent='';const deliver='userActivation' in MessageEvent.prototype?'send':'stage';
   r.sendToClaudeSession({tipo:'revisao-atypia',texto:text()},{deliver}).then(()=>{flash=t('sent');const x=document.getElementById('rvmsg');if(x)x.textContent=flash}).catch(()=>{flash=t('notsent');const x=document.getElementById('rvmsg');if(x)x.textContent=flash})}}).catch(()=>{})}
function mark(s,note){const l=list(),q=curQ(l);if(!q)return;const i=l.indexOf(q);
 const nxt=l.slice(i+1).find(x=>!R.m[x.id])||l.slice(i+1)[0]||l.slice(0,i).find(x=>!R.m[x.id]);
 R.m[q.id]={s,n:note||'',d:new Date().toLocaleDateString('pt-BR'),h:qhash(q)};
 if(nxt)R.cur=nxt.id;
 mode=null;draft='';flash='';clearArm=false;save();render();top()}
function top(){const x=document.getElementById('rvq');if(x)x.scrollIntoView({block:'start'})}
function move(d){const l=list(),q=curQ(l);if(!q)return;const j=l.indexOf(q)+d;if(j<0||j>=l.length)return;R.cur=l[j].id;mode=null;draft='';save();render();top()}
const app=document.getElementById('app');
app.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||!window.ATY)return;const k=b.dataset.rv;if(!k)return;
 if(k==='open'){mode=null;return A().go('rv')}
 if(A().view()!=='rv')return;
 if(k==='back')return A().go('bank');
 if(k==='f'){const key=b.dataset.k;R.f[key]=key==='n'?+b.dataset.v:b.dataset.v;mode=null;save();return render()}
 if(k==='ok')return mark('ok');
 if(k==='fix'||k==='drop'){const l=list(),q=curQ(l),m=q&&R.m[q.id];mode=k;draft=m&&m.n||'';return render()}
 if(k==='cancel'){mode=null;draft='';return render()}
 if(k==='save'){if(mode==='fix'&&!draft.trim())return;return mark(mode,draft.trim())}
 if(k==='prev')return move(-1);
 if(k==='next')return move(1);
 if(k==='undo'){const q=curQ(list());if(q){delete R.m[q.id];save();render()}return}
 if(k==='copy')return copy(text(),b);
 if(k==='copyj')return copy(json(),b);
 if(k==='clear'){if(!clearArm){clearArm=true;return render()}R.m={};clearArm=false;flash='';save();return render()}
});
app.addEventListener('change',e=>{if(!window.ATY||A().view()!=='rv')return;const x=e.target;if(x.id==='rvarea'){R.f.a=x.value;mode=null;save();render()}if(x.id==='rvst'){R.f.st=x.value;mode=null;save();render()}});
app.addEventListener('input',e=>{if(e.target.id==='rvnote'){draft=e.target.value;const s=app.querySelector('[data-rv=save]');if(s)s.disabled=mode==='fix'&&!draft.trim()}});
document.addEventListener('keydown',e=>{if(!window.ATY||A().view()!=='rv'||document.querySelector('.zoomwrap'))return;const tg=e.target;if(tg&&(tg.tagName==='TEXTAREA'||tg.tagName==='SELECT'||tg.tagName==='INPUT')){if(e.key==='Escape'&&mode){mode=null;draft='';render()}return}
 if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();
 if(k==='o'&&!mode){e.preventDefault();mark('ok')}else if((k==='c'||k==='d')&&!mode){e.preventDefault();const q=curQ(list());mode=k==='c'?'fix':'drop';draft=q&&R.m[q.id]&&R.m[q.id].n||'';render()}
 else if(e.key==='ArrowRight')move(1);else if(e.key==='ArrowLeft')move(-1)});
window.ATYR={render,openBtn:()=>`<button class="btn ghost" data-rv="open" style="margin-top:12px">${t('open')} <small style="color:var(--mute)">(${pool().filter(q=>!R.m[q.id]).length} ${en()?'left':'pendentes'})</small></button>`};
})();
