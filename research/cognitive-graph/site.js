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

  // Silhouette
  const sc = $$('#sil-controls input');
  function updS(){
    const v = {}; sc.forEach(i => { v[i.dataset.k] = Number(i.value) / 100; i.parentElement.querySelector('output').textContent = v[i.dataset.k].toFixed(2); });
    const m = Math.max(v.a, v.b), s = m > 0 ? (v.b - v.a) / m : 0;
    $('#sil-value').textContent = s.toFixed(2);
    $('#sil-note').textContent = s > 0.5 ? 'Well placed: much closer to its own cluster than to any other' : (s > 0 ? 'Weakly placed: near the boundary between clusters' : 'Misplaced: closer to another cluster than to its own');
    ring($('#sil-ring'), (s + 1) / 2);
  }
  sc.forEach(i => i.addEventListener('input', updS));
  $('#reset-sil').addEventListener('click', () => { const d = {a:20, b:70}; sc.forEach(i => i.value = d[i.dataset.k]); updS(); });
  updS();

  // Ten clusters
  const C = [
    ['Accumulation and integration', 'Summing a rate over an interval to obtain a total.', ['Definite integral as area under f(x)', 'Runoff volume as the integral of Q(t)', 'Strain energy as work under force and displacement']],
    ['System response', 'Relating an output to the input or forcing that drives it.', ['Transfer functions and impulse response', 'Unit hydrograph response to rainfall', 'Deflection response of a member to load']],
    ['Local versus global', 'Connecting pointwise behavior to whole-system behavior.', ['Derivative at a point versus integral over a domain', 'Point rainfall versus catchment-wide runoff', 'Stress at a point versus member force']],
    ['Equilibrium and balance', 'Setting what enters equal to what leaves, or forces to zero.', ['Solving equations', 'Mass balance on a control volume', 'Statics: sum of forces and moments']],
    ['Visualization', 'Re-representing a problem as a graph, diagram or plot.', ['Graph of a function', 'Hydrograph and mass curve', 'Free-body diagram']],
    ['Boundary conditions', 'Letting what holds at the edges determine the solution.', ['Initial and boundary values', 'Outlet and inflow conditions', 'Support conditions']],
    ['Scale and dimensionality', 'Reasoning with units, magnitudes and how quantities change with size.', ['Dimensional analysis', 'Scaling of catchment response with area', 'Slenderness and size effects']],
    ['Nonlinearity and thresholds', 'Noticing where behavior changes character past a critical value.', ['Nonlinear functions and critical points', 'Flow exceeding channel capacity', 'Yielding and buckling']],
    ['Uncertainty and robustness', 'Reasoning about variability and margins of safety.', ['Probability and error bounds', 'Design storms and return periods', 'Factors of safety']],
    ['Time evolution', 'Tracking how a state changes over time.', ['dy/dt generating a trajectory', 'Hydrograph routing: peaks shift and attenuate', 'Dynamic response over time']]
  ];
  const row = $('#cl-buttons');
  C.forEach((g, i) => { const b = document.createElement('button'); b.className = 'metric grp' + (i === 0 ? ' active' : ''); b.type = 'button'; b.textContent = String(i + 1); b.setAttribute('aria-pressed', String(i === 0)); b.setAttribute('aria-label', g[0]); b.dataset.i = i; row.appendChild(b); });
  const gb = $$('.grp');
  function showC(i){ const g = C[i]; $('#cl-name').textContent = g[0]; $('#cl-note').textContent = g[1];
    $('#cl-row').innerHTML = g[2].map(x => `<td>${x}</td>`).join(''); }
  gb.forEach(b => b.addEventListener('click', () => { press(gb, b); showC(Number(b.dataset.i)); }));
  showC(0);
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
