'use strict';
const $=id=>document.getElementById(id), tools=window.TOOLS||[];
const FILTERS=['search','learning','cost','account','age','sort'];
const state={category:'',search:'',learning:'',cost:'',account:'',age:'',sort:'rank'};
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=s=>/^https?:\/\//i.test(s||'')?s:'#';
const FEEDBACK='https://docs.google.com/forms/d/e/1FAIpQLSfxuPsCw3OmJP6ZdyE_b3Qc7igKQGMFu15fjNTFvwb2Mu1iWA/viewform?usp=header';
const AGE_CHECKED='2026-12-15';

// ---- Account and age helpers (columns: account_required, min_age, under_16, age_note) ----
const noAccount=t=>/^(no|optional)$/i.test(t.account_required||'');
const u16=t=>(t.under_16||'').toLowerCase();
const ACCOUNT_TEXT={no:'No account needed.',optional:'Optional. It works without an account; sign in to save work or unlock more.',yes:'Yes. You need to sign up for an account.'};
const U16_TEXT={'yes':'Yes','with permission':'With a parent’s, guardian’s or school’s permission','no':'No','not stated':'Not stated by the provider'};
const badge=t=>`<span class="badge ${t.learning_curve==='Easy start'?'easy':''}">${esc(t.learning_curve)}</span><span class="badge">${esc(t.cost)}</span>`
 +(noAccount(t)?'<span class="badge easy">No account needed</span>':'')
 +(u16(t)==='no'?`<span class="badge warn">${esc(t.min_age||'Adults')} only</span>`:'');

// Cover names follow the stable spreadsheet ID, not the display name.
const cover=t=>`<img class="tool-cover" src="covers/${encodeURIComponent(t.id)}.png" alt="" loading="lazy" decoding="async">`;
// Capture image errors (which do not bubble) and remove missing/broken covers.
document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement && e.target.classList.contains('tool-cover'))e.target.remove()},true);

// ---- Search: every word must appear somewhere in the tool's text ----
const SEARCH_FIELDS=['name','category','best_for','description','platform','cost','free_features','paid_features','limitations','free_verdict','student_activity','age_note'];
const haystack=t=>SEARCH_FIELDS.map(f=>t[f]||'').join(' ').toLowerCase();
const terms=q=>q.toLowerCase().split(/\s+/).filter(Boolean);
// Words match from the start of a word ("edit" finds "editing"). Words of 3 letters or fewer
// must match a whole word, so "mac" finds "Mac" but not "machine".
const wordRe=w=>new RegExp('(^|[^a-z0-9])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+(w.length<=3?'(?![a-z0-9])':''));
function searchScore(t,words){
 const name=t.name.toLowerCase(), top=[t.best_for,t.category].join(' ').toLowerCase(), all=haystack(t);
 let score=0;
 for(const w of words){ const re=wordRe(w); if(!re.test(all))return -1; score+=re.test(name)?20:re.test(top)?5:1; }
 if(name.startsWith(words.join(' ')))score+=50;
 return score;
}

// ---- Similar tools: pinned ids first, then a relevance score ----
const STOP=new Set('about after also and any are around before both but can could each easy for from get has have into its just like make more most much not one only or other over own such than that the their them then there these they this those through use used uses using very what when where which while will with without work works your you yours project projects student students simple short small tool tools free paid plan plans first installed install application app open source desktop browser online core account accounts feature features version supports support'.split(' '));
const stem=w=>w.replace(/(ing|ers|er|es|s)$/,'');
const keywords=t=>new Set([t.name,t.best_for,t.description,t.student_activity].join(' ').toLowerCase().match(/[a-z0-9]+/g)?.filter(w=>w.length>3&&!STOP.has(w)).map(stem)||[]);
const KW=new Map(tools.map(t=>[t.id,keywords(t)]));
const isFree=t=>/free/i.test(t.cost||'');
function similar(t,n=3){
 const pinned=(t.similar||'').split(/[,\s]+/).map(s=>s.trim()).filter(Boolean).map(id=>tools.find(x=>x.id===id)).filter(x=>x&&x.id!==t.id);
 const mine=KW.get(t.id);
 const scored=tools.filter(x=>x.id!==t.id&&!pinned.includes(x)).map(x=>{
  let shared=0; for(const w of KW.get(x.id)) if(mine.has(w)) shared++;
  const s=(x.category===t.category?4:0)+Math.min(shared,6)*0.75+(x.learning_curve===t.learning_curve?0.5:0)+(isFree(x)===isFree(t)?0.5:0);
  return {x,s};
 }).sort((a,b)=>b.s-a.s||a.x.rank-b.x.rank).map(o=>o.x);
 return [...pinned,...scored].slice(0,n);
}

let opener=null;
function categories(){ $('categories').innerHTML=['',...new Set(tools.map(t=>t.category))].map((c,i)=>`<button data-category="${esc(c)}" class="${state.category===c?'active':''}" aria-pressed="${state.category===c}">${i===0?'◈ &nbsp; All tools':esc(c)}</button>`).join(''); }
function render(){
 const words=terms(state.search);
 const scores=new Map();
 const list=tools.filter(t=>{
  if(state.category&&t.category!==state.category)return false;
  if(state.learning&&t.learning_curve!==state.learning)return false;
  if(state.cost&&(state.cost==='free'?!isFree(t):isFree(t)))return false;
  if(state.account==='none'&&!noAccount(t))return false;
  if(state.age==='u16'&&!['yes','with permission'].includes(u16(t)))return false;
  if(state.age==='u16free'&&u16(t)!=='yes')return false;
  if(words.length){const s=searchScore(t,words); if(s<0)return false; scores.set(t.id,s);}
  return true;
 });
 const levels={'Easy start':0,'Some practice':1,'More learning':2,'Not assessed':3};
 list.sort((a,b)=>state.sort==='name'?a.name.localeCompare(b.name):state.sort==='ease'?(levels[a.learning_curve]-levels[b.learning_curve]||a.rank-b.rank):words.length?(scores.get(b.id)-scores.get(a.id)||a.rank-b.rank):a.rank-b.rank);
 $('title').textContent=state.category||'All tools';$('count').textContent=`${list.length} tools`;
 $('grid').innerHTML=list.length?list.map(t=>`<button class="card" data-id="${esc(t.id)}" aria-label="View ${esc(t.name)} details">${cover(t)}<div class="cardtop"><span class="icon" aria-hidden="true">${esc(t.name.slice(0,2))}</span><div><h3>${esc(t.name)}</h3><span class="category">${esc(t.category)}</span></div></div><p>${esc(t.description||t.best_for)}</p><div class="badges">${badge(t)}</div><div class="cardbottom"><span>View tool</span><span aria-hidden="true">↗</span></div></button>`).join(''):'<div class="empty"><h3>No matching tools</h3><p>Try a different search or reset your filters.</p></div>';
}

// ---- Links to a single tool: #tool=<id> ----
const toolLink=t=>location.href.split('#')[0]+'#tool='+encodeURIComponent(t.id);
const setHash=h=>{try{history.replaceState(null,'',h||location.pathname+location.search)}catch(e){}};
function openFromHash(){
 const m=location.hash.match(/^#tool=([a-z0-9-]+)$/i);
 const t=m&&tools.find(x=>x.id===decodeURIComponent(m[1]).toLowerCase());
 if(t)open(t,null); else if($('detail').open&&!location.hash)$('detail').close();
}

function open(t,button){
 if(button)opener=button;
 const field=(title,value)=>`<h3>${title}</h3><p>${esc(value||'Not yet reviewed.')}</p>`;
 const acct=ACCOUNT_TEXT[(t.account_required||'').toLowerCase()]||t.account_required||'Not yet reviewed.';
 const ageBlock=`<h3>Account and age</h3><div class="facts"><p><strong>Account:</strong> ${esc(acct)}</p><p><strong>Minimum age:</strong> ${esc(t.min_age||'Not yet reviewed')}</p><p><strong>Under-16s:</strong> ${esc(U16_TEXT[u16(t)]||t.under_16||'Not yet reviewed')}</p></div>${t.age_note?`<p>${esc(t.age_note)}</p>`:''}`;
 const plan=t.tier_status?`Plan information: ${esc(t.tier_status)}.${t.last_checked&&!t.tier_status.includes(t.last_checked)?` Last checked: ${esc(t.last_checked)}.`:''}`:`Plan information last checked: ${esc(t.last_checked||'Not recorded')}.`;
 $('detailContent').innerHTML=`<p class="eyebrow">TOOL OVERVIEW</p>${cover(t)}<span class="icon">${esc(t.name.slice(0,2))}</span><h2 id="detailTitle">${esc(t.name)}</h2><p>${esc(t.category)}</p><div class="badges">${badge(t)}</div><p>${esc(t.description)}</p><a class="primary" href="${esc(url(t.website))}" target="_blank" rel="noopener noreferrer">Open ${esc(t.name)} ↗</a><div class="share"><button class="quiet" id="copyLink" type="button">Copy a link to this tool</button><span id="copyStatus" role="status" aria-live="polite"></span><input id="linkBox" class="linkbox" type="text" readonly hidden aria-label="Link to this tool" value="${esc(toolLink(t))}"></div>${field('Best for',t.best_for)}${field('Getting started',t.learning_curve+' · '+({'Easy start':'Try one small project; little guidance is usually needed.','Some practice':'Follow a beginner tutorial and practise the core features.','More learning':'Start with a guided project to learn the specialist concepts.'}[t.learning_curve]||'Learning curve not assessed.'))}${field('Try a first project',t.student_activity)}${field('Where it runs',t.platform)}${ageBlock}<h3>Free vs paid</h3><div class="tier free"><h3>Free access</h3><p>${esc(t.free_features||'Not yet reviewed. Check the official plan.')}</p></div><div class="tier"><h3>Paid options</h3><p>${esc(t.paid_features||'Not yet reviewed. Check the official plan.')}</p></div>${field('Is free enough?',t.free_verdict)}${field('Things to know',t.limitations)}${t.pricing_url?`<p><a href="${esc(url(t.pricing_url))}" target="_blank" rel="noopener noreferrer">Check official plans ↗</a></p>`:''}${t.tutorial?`<p><a href="${esc(url(t.tutorial))}" target="_blank" rel="noopener noreferrer">Beginner tutorial ↗</a></p>`:''}<h3>Similar tools</h3><p>${similar(t).map(x=>`<button class="quiet" data-related="${esc(x.id)}">${esc(x.name)} <span class="muted">· ${esc(x.category)}</span> →</button>`).join('<br>')||'Explore the directory for more options.'}</p><hr><p>${plan} Account and age details summarise each provider’s terms as checked on ${AGE_CHECKED}; they aren’t a content-safety rating. Learning curves are editorial guidance, not measured scores.</p><section class="feedback-note"><p>Spotted something wrong, or want a tool added? <a href="${FEEDBACK}" target="_blank" rel="noopener noreferrer">Let us know with the resource request form ↗</a></p></section>`;
 setHash('#tool='+encodeURIComponent(t.id));
 if(!$('detail').open)$('detail').showModal();$('detail').scrollTop=0;$('close').focus();
}
async function copyLink(){
 const box=$('linkBox'), status=$('copyStatus');
 try{ await navigator.clipboard.writeText(box.value); status.textContent='Link copied'; box.hidden=true; }
 catch(e){ box.hidden=false; box.focus(); box.select(); status.textContent='Copy the link below'; }
}

$('categories').onclick=e=>{const b=e.target.closest('[data-category]');if(b){state.category=b.dataset.category;categories();render()}};
$('grid').onclick=e=>{const b=e.target.closest('[data-id]');if(b)open(tools.find(t=>t.id===b.dataset.id),b)};
$('detailContent').onclick=e=>{const b=e.target.closest('[data-related]');if(b){open(tools.find(t=>t.id===b.dataset.related),null);return}if(e.target.closest('#copyLink'))copyLink()};
$('close').onclick=()=>$('detail').close();
$('detail').addEventListener('close',()=>{if(location.hash.startsWith('#tool='))setHash('');opener?.focus();opener=null});
$('detail').addEventListener('click',e=>{if(e.target===$('detail')){const r=$('detail').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('detail').close()}});
for(const k of FILTERS)$(k).addEventListener(k==='search'?'input':'change',()=>{state[k]=$(k).value;render()});
$('reset').onclick=()=>{Object.assign(state,{category:'',search:'',learning:'',cost:'',account:'',age:'',sort:'rank'});for(const k of FILTERS)$(k).value=state[k];categories();render()};
window.addEventListener('hashchange',openFromHash);
categories();render();openFromHash();
