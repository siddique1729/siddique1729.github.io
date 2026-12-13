(()=>{
  'use strict';
  const $ = (s, el=document) => el.querySelector(s);
  const $$ = (s, el=document) => Array.from(el.querySelectorAll(s));
  const root = document.documentElement, themeBtn = $('#theme-toggle');
  let saved = null; try { saved = localStorage.getItem('jawwad-portfolio-theme'); } catch(e) {}
  if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
  function themeLabel(){ const dark = root.dataset.theme === 'dark'; themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme'); themeBtn.textContent = dark ? 'Light' : 'Dark'; }
  themeLabel();
  themeBtn.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('jawwad-portfolio-theme', root.dataset.theme); } catch(e) {} themeLabel(); });
  const press = (btns, btn) => btns.forEach(x => { const a = x === btn; x.classList.toggle('active', a); x.setAttribute('aria-pressed', String(a)); });
  const ring = (el, frac) => { const p = Math.max(0, Math.min(1, frac)) * 100; el.style.background = `conic-gradient(var(--accent) 0 ${p}%, var(--rule) ${p}% 100%)`; };

  // Mutual reachability
  const mr = $$('#mr-controls input');
  function updMR(){
    const v = {}; mr.forEach(i => { v[i.dataset.k] = Number(i.value) / 100; i.parentElement.querySelector('output').textContent = v[i.dataset.k].toFixed(2); });
    const m = Math.max(v.ca, v.cb, v.d), which = m === v.d ? 'raw distance dominates: both points sit in dense regions' : (m === v.ca ? 'core(a) dominates: a sits in a sparse region' : 'core(b) dominates: b sits in a sparse region');
    $('#mr-value').textContent = m.toFixed(2); $('#mr-note').textContent = which;
    $('#mr-ratio').textContent = v.d > 0 ? `${(m / v.d).toFixed(1)} × the raw distance` : 'raw distance is zero';
    ring($('#mr-ring'), v.d > 0 ? Math.min(1, v.d / m) : 0);
  }
  mr.forEach(i => i.addEventListener('input', updMR));
  $('#reset-mr').addEventListener('click', () => { const d = {d:100, ca:141, cb:500}; mr.forEach(i => i.value = d[i.dataset.k]); updMR(); });
  updMR();

  // Jaccard
  const jc = $$('#jac-controls input');
  function updJ(){
    const v = {}; jc.forEach(i => v[i.dataset.k] = Number(i.value));
    const sMax = Math.min(v.a, v.b); const sIn = jc.find(i => i.dataset.k === 's'); sIn.max = sMax; if (v.s > sMax) { v.s = sMax; sIn.value = sMax; }
    jc.forEach(i => i.parentElement.querySelector('output').textContent = v[i.dataset.k]);
    const uni = v.a + v.b - v.s, J = uni ? v.s / uni : 0;
    $('#jac-value').textContent = J.toFixed(2); $('#jac-note').textContent = `Union ${uni} passages`;
    $('#jac-verdict').textContent = J > 0.70 ? 'Above 0.70: kept' : 'At or below 0.70: dropped'; ring($('#jac-ring'), J);
  }
  jc.forEach(i => i.addEventListener('input', updJ));
  $('#reset-jac').addEventListener('click', () => { const d = {a:40, b:36, s:32}; jc.forEach(i => i.value = d[i.dataset.k]); updJ(); });
  updJ();

  // Eight groups
  const G = [
    ['A', 'Causal and mechanical', 8, '6 of 8 portable · force-cause, energy accounting, momentum, rotational analogy, constraint reasoning, frame switching, limiting case, dimensional analysis'],
    ['B', 'Symmetry and conservation', 6, '5 of 6 portable · symmetry identification, conservation law, broken symmetry, gauge invariance, Noether bridging, group theory'],
    ['C', 'Wave and interference', 7, '5 of 7 portable · superposition, path length difference, wavefront architecture, resonance and modes, dispersion, boundary logic, Fourier decomposition'],
    ['D', 'Statistical and probabilistic', 6, '6 of 6 portable · entropy counting, Boltzmann weights, ensemble thinking, fluctuation, phase transitions, information-theoretic bridge'],
    ['E', 'Field and geometric', 7, '3 of 7 portable · field lines, Gauss law, potential landscape, gradient as force, curved spacetime, metric reasoning, topological'],
    ['F', 'Quantum-specific', 8, '2 of 8 portable · wavefunction amplitude, superposition and measurement, uncertainty trade, operator and eigenstate, perturbation, path integral, spin and angular momentum, many-body emergence'],
    ['G', 'Scale and approximation', 5, '5 of 5 portable · order of magnitude, perturbation expansion, renormalization group, mean field, continuum limit'],
    ['H', 'Analogical bridges', 3, '3 of 3 portable · mathematical analogy transfer, cross-domain isomorphism, limiting case as bridge; four to seven bridge connections each']
  ];
  const row = $('#group-buttons');
  G.forEach((g, i) => { const b = document.createElement('button'); b.className = 'metric grp' + (i === 7 ? ' active' : ''); b.type = 'button'; b.textContent = g[0]; b.setAttribute('aria-pressed', String(i === 7)); b.setAttribute('aria-label', g[1]); b.dataset.i = i; row.appendChild(b); });
  const gb = $$('.grp');
  function showG(i){ const g = G[i]; const share = 100 * g[2] / 50;
    $('#grp-number').innerHTML = `${g[2]}<small> clusters</small>`; $('#grp-fill').style.width = share + '%'; $('#grp-bar').setAttribute('aria-label', `${share}% of the 50 clusters`);
    $('#grp-name').textContent = `${g[0]} · ${g[1]}`; $('#grp-share').textContent = `${share}% of 50`; $('#grp-note').textContent = g[3]; }
  gb.forEach(b => b.addEventListener('click', () => { press(gb, b); showG(Number(b.dataset.i)); }));
  showG(7);
})();
;document.querySelectorAll('.cp').forEach(button=>button.addEventListener('click',async()=>{const code=button.parentElement.querySelector('code');try{await navigator.clipboard.writeText(code.textContent);button.textContent='Copied';}catch(e){const range=document.createRange();range.selectNodeContents(code);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);button.textContent='Selected';}setTimeout(()=>button.textContent='Copy',1600);}));
;(()=>{
  const btn=document.getElementById('menu-toggle'), menu=document.getElementById('site-menu');
  const close=()=>{menu.hidden=true;btn.setAttribute('aria-expanded','false');};
  btn.addEventListener('click',e=>{e.stopPropagation();const open=menu.hidden;menu.hidden=!open;btn.setAttribute('aria-expanded',String(open));});
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  document.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target)&&e.target!==btn)close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();btn.focus();}});
  // match the video height to the title block on the left
  const meta=document.querySelector('.cover-meta'), fig=document.querySelector('.cover-figure'), cover=document.querySelector('.cover');
  const h1=meta.querySelector('h1');
  const dek=meta.querySelector('.dek');
  const textH=()=>(meta.querySelector('.cover-note')||dek).getBoundingClientRect().bottom-h1.getBoundingClientRect().top;
  function fit(){
    h1.style.fontSize='170px';
    if(window.innerWidth<=900){h1.style.removeProperty('font-size');cover.style.removeProperty('--cover-h');return;}
    const colW=fig.clientWidth-parseFloat(getComputedStyle(fig).paddingLeft), maxH=colW*9/16;
    let fs=parseFloat(getComputedStyle(h1).fontSize);
    while((textH()>maxH || h1.scrollWidth>h1.clientWidth+12) && fs>36){fs-=2;h1.style.fontSize=fs+'px';}
    cover.style.setProperty('--cover-h', textH()+'px');
  }
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
  window.addEventListener('resize',fit);fit();
})();
