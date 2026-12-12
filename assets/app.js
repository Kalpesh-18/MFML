/* MFML study site app (core registry is in core.js). Works from file://. */
(function(){
'use strict';
const M = window.MFML;
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- storage ---------- */
const KEY = 'mfml.v1';
let S = {problems:{}, read:{}, diag:{}, mocks:[], settings:{}, notes:{}};
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY)||'{}')); } catch(e){}
const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} };
const pstat = id => (S.problems[id]||{}).s || '';
function setStat(id, s){ S.problems[id] = {s, t: Date.now()}; save(); }

/* ---------- helpers ---------- */
/* minimal markdown for auto-imported problems; LaTeX is protected, everything else HTML-escaped */
function md(src){
  if(!src) return '';
  const keep = [];
  let s = String(src).replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, m => { keep.push(m); return '\u0000'+(keep.length-1)+'\u0000'; });
  s = s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  s = s.replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/`([^`\n]+)`/g, '<code>$1</code>');
  const out = []; let inList = false;
  s.split('\n').forEach(line => {
    const li = line.match(/^\s*[-*]\s+(.*)$/);
    if(li){ if(!inList){ out.push('<ul>'); inList = true; } out.push('<li>'+li[1]+'</li>'); return; }
    if(inList){ out.push('</ul>'); inList = false; }
    out.push(line.trim()? '<p style="margin:.3em 0">'+line+'</p>' : '');
  });
  if(inList) out.push('</ul>');
  return out.join('\n').replace(/\u0000(\d+)\u0000/g, (_, i) => keep[+i].replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])));
}
M.md = md;
function typeset(el){
  if(window.renderMathInElement){
    try{ renderMathInElement(el, {delimiters:[{left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false}], throwOnError:false}); }catch(e){console.warn(e);}
  }
}
const topicList = () => (M.meta && M.meta.topics) || [];
const topicProblems = id => M.problems.filter(p => p.topic === id);
function topicProgress(id){
  const ps = topicProblems(id); let done=0, wrong=0;
  ps.forEach(p => { const s=pstat(p.id); if(s==='done') done++; if(s==='wrong') wrong++; });
  return {n:ps.length, done, wrong};
}
function examDate(){ return new Date(S.settings.exam || (M.meta && M.meta.examDefault) || '2026-12-13T09:30'); }

/* ---------- views ---------- */
const view = $('#main');
const routes = [];
const route = (re, fn) => routes.push([re, fn]);

function nav(){
  const h = location.hash.replace(/^#/, '') || '/';
  for(const [re, fn] of routes){ const m = h.match(re); if(m){ view.innerHTML=''; fn(m); typeset(view); window.scrollTo(0,0); buildSide(h); document.body.classList.remove('menu'); return; } }
  view.innerHTML = '<h2>Not found</h2><p><a href="#/">Home</a></p>';
}
window.addEventListener('hashchange', nav);

function buildSide(h){
  const tl = topicList();
  let html = '<h1>MFML · ZC416</h1>';
  const link = (href, label, extra='') => `<a href="#${href}" class="${h===href?'on':''} ${extra}">${label}</a>`;
  html += link('/', '🏠 Home');
  html += '<div class="grp">Topics (priority order)</div>';
  tl.forEach(t => {
    const built = !!M.topics[t.id];
    const pr = topicProgress(t.id);
    html += `<a href="#/topic/${t.id}" class="${h.startsWith('/topic/'+t.id)?'on':''} ${built?'':'planned'}">${esc(t.short)}<span class="pill">${built? (pr.n? pr.done+'/'+pr.n:'') : 'soon'}</span></a>`;
  });
  html += '<div class="grp">Exam tools</div>';
  html += link('/diagnostic','🧪 Diagnostic test') + link('/mock','⏱ Mock exams') + link('/revision','📄 Revision sheets') + link('/formulas','∑ Formula sheet') + link('/mistakes','🔁 Redo my mistakes');
  html += '<div class="grp">Plan & coverage</div>';
  html += link('/plan','📅 Study plan') + link('/strategy','🎯 Exam strategy') + link('/coverage','✅ Coverage table') + link('/issues','⚠ Errors in course files');
  $('#side').innerHTML = html;
}

/* Home */
route(/^\/$/, () => {
  const tl = topicList();
  const left = examDate() - new Date();
  const hrs = Math.floor(left/36e5), mins = Math.floor((left%36e5)/6e4);
  let tot=0, done=0, wrong=0; M.problems.forEach(p => { tot++; const s=pstat(p.id); if(s==='done')done++; if(s==='wrong')wrong++; });
  view.innerHTML = `
  <h2>MFML (AIML ZC416) – exam prep</h2>
  <div class="grid">
   <div class="card"><div class="small">Time to exam (${esc(examDate().toLocaleString())})</div><div class="kpi">${left>0? (hrs>=48? Math.floor(hrs/24)+' days '+(hrs%24)+' h' : hrs+' h '+mins+' min') : 'Exam time!'}</div><div class="small">Change the start time in <a href="#/plan">Study plan</a>.</div></div>
   <div class="card"><div class="small">Problems done</div><div class="kpi">${done} / ${tot}</div><div class="bar"><i style="width:${tot?100*done/tot:0}%"></i></div><div class="small">${wrong} in your redo list</div></div>
   <div class="card"><div class="small">Start here</div><p><a class="btn primary" href="#/plan">What to do now</a> <a class="btn" href="#/diagnostic">Diagnostic</a> <a class="btn" href="#/strategy">Exam strategy</a></p></div>
  </div>
  <h3>Topics</h3><div class="grid">` + tl.map(t => {
    const built = !!M.topics[t.id]; const pr = topicProgress(t.id);
    return `<a class="card" style="text-decoration:none;color:inherit;${built?'':'opacity:.55'}" href="#/topic/${t.id}"><b>${esc(t.title)}</b><div class="small">${esc(t.sessions)} · priority ${t.priority}${built?'':' · <i>being built</i>'}</div>
      <div class="bar" style="margin-top:8px"><i style="width:${pr.n?100*pr.done/pr.n:0}%"></i></div><div class="small">${pr.done}/${pr.n} problems${pr.wrong?` · ${pr.wrong} to redo`:''}</div></a>`;
  }).join('') + `</div>
  <div class="note small">Course problems are labelled <span class="tag course">course</span>; any problem I wrote myself is labelled <span class="tag extra">extra</span>. Priority order is my own judgement (no past papers were provided).</div>`;
});

/* Topic page */
const TABS = [['intuition','Intuition'],['essentials','Essentials'],['types','Problem types'],['examples','Worked examples'],['mistakes','Common mistakes'],['practice','Practice']];
route(/^\/topic\/([\w-]+)(?:\/(\w+))?$/, m => {
  const id = m[1], tab = m[2] || 'intuition';
  const meta = topicList().find(t => t.id === id); const T = M.topics[id];
  if(!T){
    const ps = topicProblems(id);
    view.innerHTML = `<h2>${esc(meta?meta.title:id)}</h2><div class="small">${esc(meta?meta.sessions:'')}</div><div class="warn">The teaching notes for this topic (intuition, essentials, methods, worked examples) are still being written. The course problems below are already here, with the course's own solutions. Use your slides and the <a href="#/formulas">formula sheet</a> alongside.</div><h3>Practice (${ps.length} course problems)</h3><div id="pb"></div>`;
    renderPractice($('#pb'), ps); typeset(view); return;
  }
  S.read[id+':'+tab] = 1; save();
  const pr = topicProgress(id);
  view.innerHTML = `<h2>${esc(T.title)}</h2><div class="small">${esc(T.sessions)} · slides: ${esc(T.slides||'')}</div>
  <div class="tabs">${TABS.map(([k,l]) => `<button data-t="${k}" class="${k===tab?'on':''}">${l}${k==='practice'?` (${pr.done}/${pr.n})`:''}</button>`).join('')}<button data-t="revision">One-page sheet</button></div><div id="tabbody"></div>`;
  $$('.tabs button', view).forEach(b => b.onclick = () => { if(b.dataset.t==='revision') location.hash='#/revision/'+id; else location.hash = `#/topic/${id}/${b.dataset.t}`; });
  const body = $('#tabbody');
  if(tab==='intuition'){ body.innerHTML = T.intuition || ''; (T.visuals||[]).forEach(v => { const box=document.createElement('div'); box.className='card'; body.appendChild(box); if(M.visuals[v]) M.visuals[v](box); }); }
  else if(tab==='essentials') body.innerHTML = T.essentials || '';
  else if(tab==='types') body.innerHTML = (T.types||[]).map(t => `<details open><summary>${esc(t.name)}</summary><div class="body"><p><b>Recognise it:</b> ${t.recognise}</p><b>Method</b>${t.steps}${t.pitfall?`<div class="mistake"><b>Watch out:</b> ${t.pitfall}</div>`:''}</div></details>`).join('');
  else if(tab==='examples') body.innerHTML = (T.examples||[]).map((e,i) => `<details ${i===0?'open':''}><summary>${esc(e.title)} <span class="tag ${e.level}">${e.level}</span></summary><div class="body">${e.body}</div></details>`).join('');
  else if(tab==='mistakes') body.innerHTML = T.mistakes || '';
  else if(tab==='practice') renderPractice(body, topicProblems(id));
  typeset(body);
});

/* Practice list */
function renderPractice(body, ps, opts={}){
  if(!ps.length){ body.innerHTML = '<div class="warn">No problems yet.</div>'; return; }
  const filt = document.createElement('div'); filt.className='small';
  filt.innerHTML = `Filter: <select id="fl"><option value="">all</option><option value="todo">not done</option><option value="wrong">to redo</option><option value="done">done</option></select> · <span id="cnt"></span>`;
  body.appendChild(filt);
  const list = document.createElement('div'); body.appendChild(list);
  const draw = () => {
    const f = $('#fl', filt).value;
    list.innerHTML = '';
    let n=0;
    ps.forEach(p => {
      const s = pstat(p.id);
      if(f==='todo' && s==='done') return; if(f==='wrong' && s!=='wrong') return; if(f==='done' && s!=='done') return;
      n++; list.appendChild(problemCard(p, draw));
    });
    $('#cnt', filt).textContent = n+' shown';
    typeset(list);
  };
  $('#fl', filt).onchange = draw; draw();
}
function pq(p){ return p.fmt==='md' ? md(p.q) : p.q; }
function psol(p){
  if(p.fmt==='md') return p.sol ? `<div class="warn small"><b>Course solution as provided (condensed).</b> A fully written-out exam-style version is not yet on the site for this problem; follow the course steps below and use the topic's “Problem types” method to structure your own answer.</div>${md(p.sol)}` : '<div class="small">The statement block above already contains the course\'s working.</div>';
  return p.sol;
}
function problemCard(p, onChange){
  const s = pstat(p.id);
  const el = document.createElement('div'); el.className = 'prob s-'+(s||'none');
  const lbl = {done:'✔ done', wrong:'✘ redo', hint:'◐ needed hints'}[s] || '';
  el.innerHTML = `<header><b>${esc(p.id)}</b><span class="tag ${p.kind}">${p.kind==='extra'?'extra (created for this site)':'course'}</span><span class="tag ${p.level||''}">${esc(p.level||'')}</span>${p.marks?`<span class="tag">${p.marks} M</span>`:''}<span class="tag">${esc((p.type||'').slice(0,60))}</span><span class="st">${lbl}</span></header>
  <div class="pb"><div class="small">Source: ${esc(p.src)}${(p.aliases&&p.aliases.length)?' · same problem also appears as '+esc(p.aliases.join(', ')):''}</div>
  <div class="q">${pq(p)}</div>
  <div class="hints"></div>
  <p><button class="btn" data-a="hint">💡 Next hint (${(p.hints||[]).length})</button> <button class="btn primary" data-a="sol">Show full solution</button></p>
  <div class="solbox hide"><h4>Solution${p.fmt==='md'?'':' (as you should write it)'}</h4>${psol(p)}${p.ans?`<div class="final">${p.ans}</div>`:''}
   ${p.marksLost?`<div class="mistake"><b>Where marks are lost:</b> ${p.marksLost}</div>`:''}
   ${p.agree==='differs'?`<div class="warn"><b>My answer differs from the course file.</b> Provided: ${p.provided}</div>`:(p.provided?`<div class="small">Course file's answer: ${p.provided} ${p.agree==='ok'?'(matches)':''}</div>`:'<div class="small">The course file gave no solution for this one.</div>')}
   ${p.note?`<div class="warn">${p.note}</div>`:''}
   <p>How did it go? <button class="btn good" data-a="done">✔ Got it</button> <button class="btn" data-a="hint">◐ needed hints</button> <button class="btn badb" data-a="wrong">✘ Got it wrong – add to redo list</button></p></div></div>`;
  let hi = 0;
  el.querySelector('header').onclick = () => { el.classList.toggle('open'); };
  el.addEventListener('click', e => {
    const b = e.target.closest('button[data-a]'); if(!b) return;
    const a = b.dataset.a;
    if(a==='hint' && b.textContent.includes('Next')){ const hs=p.hints||[]; if(hi<hs.length){ const d=document.createElement('div'); d.className='tip'; d.innerHTML='<b>Hint '+(hi+1)+':</b> '+hs[hi++]; el.querySelector('.hints').appendChild(d); typeset(d); if(!pstat(p.id)) setStat(p.id,'hint'); } else b.disabled=true; }
    else if(a==='sol'){ el.querySelector('.solbox').classList.remove('hide'); typeset(el.querySelector('.solbox')); b.disabled=true; }
    else if(a==='done'||a==='wrong'||(a==='hint')){ setStat(p.id, a==='hint'?'hint':a); el.className = el.className.replace(/s-\w+/, 's-'+(a)); el.querySelector('.st').textContent = {done:'✔ done',wrong:'✘ redo',hint:'◐ needed hints'}[a]; buildSide(location.hash.replace(/^#/,'')||'/'); }
  });
  return el;
}

/* Mistakes */
route(/^\/mistakes$/, () => {
  const ps = M.problems.filter(p => pstat(p.id)==='wrong' || pstat(p.id)==='hint');
  view.innerHTML = `<h2>Redo my mistakes</h2><p>Problems you marked "got it wrong" or "needed hints". Re-attempt without the solution; mark ✔ when you can do it cold and it leaves this list.</p>`;
  const b = document.createElement('div'); view.appendChild(b);
  if(!ps.length){ b.innerHTML = '<div class="tip">Nothing here yet – mark problems as you practise.</div>'; return; }
  renderPractice(b, ps);
});

/* Formula sheet */
route(/^\/formulas$/, () => {
  view.innerHTML = `<h2>Formula sheet</h2><input type="search" id="q" placeholder="Search formulas, e.g. 'SVD', 'Adam', 'margin', 'trace'…"><div id="fx"></div><p class="small">Each formula shows where it is in your slides (L = lecture number, p = PDF page). Formulas with a ⚠ are NOT in your slides: they appear only in the companion documents or textbook, so memorise them.</p>`;
  const draw = () => {
    const q = $('#q').value.toLowerCase().trim();
    const hits = M.formulas.filter(f => !q || (f.name+' '+f.topic+' '+(f.tags||'')+' '+f.cond+' '+f.tex).toLowerCase().includes(q));
    $('#fx').innerHTML = hits.map(f => `<div class="fx"><div class="nm">${esc(f.name)}<div class="small">${esc((topicList().find(t=>t.id===f.topic)||{}).short||f.topic)}</div></div><div style="flex:1">$$${f.tex}$$<div class="small">${f.cond||''}</div></div><div class="small" style="min-width:120px">${f.slide?esc(f.slide):'⚠ not in slides'}</div></div>`).join('') || '<p>No match.</p>';
    typeset($('#fx'));
  };
  $('#q').oninput = draw; draw();
});

/* Revision sheets */
route(/^\/revision(?:\/([\w-]+))?$/, m => {
  const id = m[1];
  if(!id){ view.innerHTML = '<h2>One-page revision sheets</h2><div class="grid">' + topicList().map(t => `<a class="card" style="text-decoration:none;color:inherit;${M.topics[t.id]?'':'opacity:.5'}" href="#/revision/${t.id}"><b>${esc(t.title)}</b><div class="small">${esc(t.sessions)}</div></a>`).join('') + '</div><p><a class="btn" href="javascript:window.print()">Print / save as PDF</a></p>'; return; }
  const T = M.topics[id]; view.innerHTML = `<h2>${esc(T?T.title:id)} – one page</h2>` + (T && T.revision ? T.revision : '<div class="warn">Not built yet.</div>') + `<p><a class="btn" href="javascript:window.print()">Print</a> <a class="btn" href="#/topic/${id}">Back to topic</a></p>`;
});

/* Diagnostic */
route(/^\/diagnostic$/, () => {
  const qs = M.quiz;
  view.innerHTML = '<h2>Diagnostic test</h2>';
  if(!qs.length){ view.innerHTML += '<div class="warn">Diagnostic questions are still being written.</div>'; return; }
  view.innerHTML += `<p>${qs.length} quick questions across topics (about ${Math.ceil(qs.length*1.2)} minutes). No peeking – answer, then see which topics need work.</p><form id="dq"></form><p><button class="btn primary" id="dsub">Submit</button></p><div id="dres"></div>`;
  $('#dq').innerHTML = qs.map((q,i) => `<div class="card"><div class="small">${esc((topicList().find(t=>t.id===q.topic)||{}).short||q.topic)}</div><div>${i+1}. ${q.q}</div>${q.opts.map((o,j) => `<label style="display:block;margin:4px 0"><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join('')}</div>`).join('');
  typeset($('#dq'));
  $('#dsub').onclick = () => {
    const per = {}; let tot=0;
    qs.forEach((q,i) => { const sel = $(`input[name=q${i}]:checked`); const ok = sel && +sel.value===q.ans; per[q.topic] = per[q.topic]||{n:0,ok:0}; per[q.topic].n++; if(ok){per[q.topic].ok++; tot++;}
      const card = $$('#dq .card')[i]; const ex = document.createElement('div'); ex.className = ok?'tip':'mistake'; ex.innerHTML = (ok?'✔ ':'✘ ')+'Answer: '+q.opts[q.ans]+'. '+(q.why||''); card.appendChild(ex); });
    S.diag = {when:Date.now(), per, tot, n:qs.length}; save();
    $('#dres').innerHTML = `<h3>Result: ${tot}/${qs.length}</h3>` + Object.entries(per).map(([t,v]) => { const tt = topicList().find(x=>x.id===t); return `<div class="card"><b>${esc(tt?tt.title:t)}</b>: ${v.ok}/${v.n} — ${v.ok/v.n<0.6?'<span style="color:var(--bad)">weak: study this first</span>':'ok'} · <a href="#/topic/${t}">open topic</a></div>`; }).join('');
    typeset(view); $('#dres').scrollIntoView();
  };
});

/* Mock exams */
route(/^\/mock(?:\/([\w-]+))?$/, m => {
  const id = m[1];
  if(!id){ view.innerHTML = '<h2>Timed mock exams</h2><p>Format: 150 minutes, open book (slides only), about 40 marks, 7 questions. That is about 3.75 minutes per mark.</p>' + (M.mocks.length? M.mocks.map(k => `<a class="card" style="display:block;text-decoration:none;color:inherit" href="#/mock/${k.id}"><b>${esc(k.title)}</b><div class="small">${esc(k.desc||'')} · ${k.items.length} questions</div></a>`).join('') : '<div class="warn">Mock papers are still being assembled.</div>'); return; }
  const k = M.mocks.find(x => x.id===id); if(!k){ view.innerHTML='Not found'; return; }
  const total = k.items.reduce((a,i) => a+(i.marks||0),0);
  view.innerHTML = `<h2>${esc(k.title)}</h2><div class="card"><div class="timer" id="tm">${k.minutes||150}:00</div><button class="btn primary" id="st">Start</button> <button class="btn" id="rv">Reveal solutions</button> <span class="small"> ${total} marks · ${k.minutes||150} min</span></div><div id="paper"></div>`;
  const paper = $('#paper'); let sec = (k.minutes||150)*60, timer=null;
  const showQ = reveal => { paper.innerHTML=''; k.items.forEach((it,i) => { const p = M.pById[it.id]; if(!p){ paper.innerHTML += `<div class="warn">Missing problem ${esc(it.id)}</div>`; return; }
      const d = document.createElement('div'); d.className='card'; d.innerHTML = `<b>Q${i+1}</b> <span class="small">[${it.marks||p.marks||'?'} M] (${esc(p.id)})</span><div>${pq(p)}</div>${reveal?`<hr><div>${psol(p)}<div class="final">${p.ans||''}</div></div>`:''}`; paper.appendChild(d); }); typeset(paper); };
  $('#st').onclick = () => { if(timer) return; showQ(false); timer = setInterval(() => { sec--; $('#tm').textContent = Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'); if(sec<=0){clearInterval(timer);} }, 1000); };
  $('#rv').onclick = () => { clearInterval(timer); showQ(true); };
});

/* Plan */
route(/^\/plan$/, () => {
  const d = examDate(); const left = d - new Date(); const hrs = left/36e5;
  const sched = (M.meta && M.meta.plan) || {};
  view.innerHTML = `<h2>Study plan</h2><div class="card"><label>Exam start: <input type="datetime-local" id="ex" value="${new Date(d - d.getTimezoneOffset()*6e4).toISOString().slice(0,16)}"></label> <span class="small">I assumed ${esc(M.meta.examDefault)} (forenoon session) – set your real start time.</span><p>Hours left: <b>${Math.max(0,hrs).toFixed(1)}</b></p></div>
  <div class="note"><b>Honest advice:</b> ${sched.advice||''}</div>` + (hrs <= 36 ? (sched.sprint||'') : (sched.long||'')) + (sched.always||'');
  $('#ex').onchange = e => { S.settings.exam = e.target.value; save(); nav(); };
});
route(/^\/strategy$/, () => { view.innerHTML = '<h2>Exam strategy</h2>' + ((M.meta && M.meta.strategy) || ''); });
route(/^\/issues$/, () => { view.innerHTML = '<h2>Errors & inconsistencies found in the course files</h2><p class="small">Found while reading every file. Where my answer differs from a printed one I show both. If your slide says one thing and this site another, follow the slide notation in the exam.</p>' + ((M.meta && M.meta.issues) || ''); });

/* Coverage */
route(/^\/coverage$/, () => {
  const have = new Set(); M.problems.forEach(p => { have.add(p.id); (p.aliases||[]).forEach(a => have.add(a)); });
  const ex = M.expected || [];
  let missing = 0;
  const rows = ex.map(e => { const ids = e.ids || []; const miss = ids.filter(i => !have.has(i)); missing += miss.length;
    return `<tr><td>${esc(e.file)}</td><td>${esc(e.topic)}</td><td>${ids.length}</td><td>${ids.length-miss.length}</td><td>${miss.length? '<span style="color:var(--bad)">'+esc(miss.join(', '))+'</span>':'—'}</td></tr>`; }).join('');
  const full = M.problems.filter(p => p.fmt !== 'md').length, condensed = M.problems.length - full;
  view.innerHTML = `<h2>Coverage table</h2><p>Every practice problem in the MFML folder → where it lives on this site. A problem counts as covered when it exists on a topic page (identical duplicates are listed once, as “aliases”). <b>Missing now: ${missing}</b>.</p>
  <div class="card"><b>${M.problems.length}</b> problems on the site: <b>${full}</b> with a full exam-style solution written (and machine-checked), <b>${condensed}</b> with the course's own solution shown as provided (condensed). I did not re-derive the condensed ones; their final answers were checked by hand by the readers and are marked in the inventory notes.</div>
  <table class="tbl"><tr><th>Source file</th><th>Topic</th><th>Problems</th><th>On site</th><th>Missing IDs</th></tr>${rows}</table>
  <h3>ID → page</h3><input type="search" id="cq" placeholder="Search an ID, e.g. PP45-11 or CPS1-33"><div id="cmap" class="small"></div>`;
  const draw = () => { const q=$('#cq').value.toLowerCase(); $('#cmap').innerHTML = M.problems.filter(p => !q || (p.id+' '+(p.aliases||[]).join(' ')+' '+p.src).toLowerCase().includes(q)).map(p => `<div><a href="#/topic/${p.topic}/practice">${esc(p.id)}</a> ${p.aliases&&p.aliases.length?'(= '+esc(p.aliases.join(', '))+')':''} → topic <b>${esc(p.topic)}</b></div>`).join(''); };
  $('#cq').oninput = draw; draw();
});

/* ---------- boot ---------- */
$('#menu').onclick = () => document.body.classList.toggle('menu');
window.MFML.ui = {nav, typeset, esc};
window.addEventListener('DOMContentLoaded', nav);
if(document.readyState !== 'loading') nav();
})();
