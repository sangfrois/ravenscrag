const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement;
root.classList.add('enhanced');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let quiet=reduced.matches;
try{const saved=localStorage.getItem('mi-quiet');if(saved!==null)quiet=saved==='true'||reduced.matches;}catch{}
function setQuiet(value){quiet=value;root.classList.toggle('quiet',value);$('#quiet-toggle').setAttribute('aria-pressed',String(value));$('#quiet-toggle').textContent=value?'Scroll view':'Quiet view';try{localStorage.setItem('mi-quiet',String(value));}catch{} schedule();}
$('#quiet-toggle').addEventListener('click',()=>setQuiet(!quiet));
reduced.addEventListener('change',e=>{if(e.matches)setQuiet(true)});
const menu=$('#chapter-menu');
function toggleMenu(open){menu.hidden=!open;$('#chapters-toggle').setAttribute('aria-expanded',String(open));}
$('#chapters-toggle').addEventListener('click',()=>toggleMenu(menu.hidden));
menu.addEventListener('click',e=>{if(e.target.closest('a'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
document.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!e.target.closest('#chapters-toggle'))toggleMenu(false)});
const scenes=$$('[data-scene]').map(el=>({el,steps:[...el.querySelectorAll('.step')],frames:[...el.querySelectorAll('.stage .frame')],dots:[...el.querySelectorAll('.stage-dots i')],label:el.querySelector('.frame-count'),active:-1}));
const chapters=$$('[data-chapter]');
let ticking=false;
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
function update(){ticking=false;const vh=innerHeight;const mobile=innerWidth<=700;const trigger=vh*(mobile?.74:.53);for(const s of scenes){const box=s.el.getBoundingClientRect();if(box.bottom<0||box.top>vh)continue;let index=0;for(let i=0;i<s.steps.length;i++){if(s.steps[i].getBoundingClientRect().top<=trigger)index=i;}
if(index!==s.active){s.active=index;s.frames.forEach((f,i)=>{const on=i===index;f.classList.toggle('active',on);f.inert=!on;f.setAttribute('aria-hidden',String(!on));});s.dots.forEach((d,i)=>d.classList.toggle('on',i===index));s.label.textContent=`${String(index+1).padStart(2,'0')} / ${String(s.frames.length).padStart(2,'0')}`;}}
const extent=document.documentElement.scrollHeight-vh;const progress=extent>0?Math.max(0,Math.min(100,scrollY/extent*100)):0;$('.progress').style.width=progress+'%';$('#progress-label').textContent=Math.round(progress)+'%';let current='A PUBLIC HISTORY';for(const c of chapters){if(c.getBoundingClientRect().top<vh*.5)current=c.dataset.chapter;}if($('#collaborate').getBoundingClientRect().top<vh*.5)current='AN INVITATION';if($('#archive').getBoundingClientRect().top<vh*.5)current='THE ARCHIVE';if($('#sources').getBoundingClientRect().top<vh*.5)current='NOTES & BIBLIOGRAPHY';$('#current-chapter').textContent=current;}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});addEventListener('load',schedule);document.addEventListener('toggle',schedule,true);setQuiet(quiet);
let sourcesPromise=fetch('sources.json').then(r=>{if(!r.ok)throw Error('Source list unavailable');return r.json()});
const sd=$('#source-dialog'),im=$('#image-dialog');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
let lastFocus;
function show(d){lastFocus=document.activeElement;if(d!==sd&&sd.open)sd.close();if(d!==im&&im.open)im.close();if(!d.open)d.showModal();d.querySelector('.dialog-close').focus();}
for(const d of [sd,im]){d.querySelector('.dialog-close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});d.addEventListener('close',()=>lastFocus?.focus());}
document.addEventListener('click',async e=>{const cite=e.target.closest('[data-ref]');if(cite){const key=cite.dataset.ref;try{const all=await sourcesPromise;const s=all[key];if(!s)return;const n=Object.keys(all).indexOf(key)+1;$('#source-content').innerHTML=`<span class="source-kind">NOTE ${n} / ${esc(s.kind)}</span><h2 id="source-dialog-title">${esc(s.short)}</h2><p>${esc(s.text)}</p>${s.note?`<p class="source-note">${esc(s.note)}</p>`:''}<div class="note-actions"><a href="${esc(s.url)}" target="_blank" rel="noopener">Open source record ↗</a><button data-bib="${key}">In bibliography ↓</button></div>`;show(sd);}catch{$('#source-content').innerHTML='<h2 id="source-dialog-title">Source note</h2><p>The source list could not load. All references are available in the bibliography below.</p><a href="#sources" data-close-source>Open bibliography</a>';show(sd);}return;}
const image=e.target.closest('[data-img]');if(image){let credit=image.dataset.credit;let url='';let rights='';try{const all=await sourcesPromise;const s=all[image.dataset.source];url=s?.url||'';rights=s?.kind==='Photographic archive'?s.note:'';}catch{}$('#image-content').innerHTML=`<img src="assets/${esc(image.dataset.img)}" alt="${esc(image.dataset.alt)}"><p>${esc(credit)}${rights?'<br>'+esc(rights):''}${url?'<br><a href="'+esc(url)+'" target="_blank" rel="noopener">Archive record / source ↗</a>':''}</p>`;show(im);return;}
const bib=e.target.closest('[data-bib]');if(bib){sd.close();const el=$('#source-'+bib.dataset.bib);$('#source-search').value='';filterSources();el.scrollIntoView({behavior:quiet?'auto':'smooth',block:'center'});el.querySelector('a').focus({preventScroll:true});}
if(e.target.closest('[data-close-source]'))sd.close();});
function filterSources(){const term=$('#source-search').value.trim().toLocaleLowerCase();let count=0;$$('.bibliography li').forEach(li=>{li.hidden=!li.dataset.search.includes(term);if(!li.hidden)count++;});$('#source-count').textContent=count?`${count} source record${count===1?'':'s'}`:'No matches. Try an author, title, or source type.';}
$('#source-search').addEventListener('input',filterSources);
