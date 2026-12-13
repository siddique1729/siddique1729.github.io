(()=>{
  'use strict';
  const $ = (s, el=document) => el.querySelector(s);
  const $$ = (s, el=document) => Array.from(el.querySelectorAll(s));

  const root = document.documentElement;
  const themeBtn = $('#theme-toggle');
  let savedTheme = null;
  try { savedTheme = localStorage.getItem('jawwad-portfolio-theme'); } catch(e) {}
  if(savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;

  function updateThemeLabel(){
    const dark = root.dataset.theme === 'dark';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    themeBtn.textContent = dark ? 'Light' : 'Dark';
  }
  updateThemeLabel();
  themeBtn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('jawwad-portfolio-theme', root.dataset.theme || 'light'); } catch(e) {}
    updateThemeLabel();
  });

  function pressGroup(btns, btn){
    btns.forEach(x => { const a = x === btn; x.classList.toggle('active', a); x.setAttribute('aria-pressed', String(a)); });
  }

  // Reciprocal rank fusion: the example lists shown in the film
  const LISTS = {
    clip: ['drainage area map', 'storm profile A', 'pond C7.04', 'grading plan', 'water plan'],
    col:  ['drainage area map', 'pond C7.04', 'erosion control', 'storm profile A', 'detail sheet'],
    bge:  ['pond C7.04', 'drainage area map', 'storm profile A', 'drainage report', 'grading plan']
  };
  function renderRRF(k){
    const docs = [...new Set([...LISTS.clip, ...LISTS.col, ...LISTS.bge])];
    const rows = docs.map(d => {
      const r = ['clip','col','bge'].map(m => { const i = LISTS[m].indexOf(d); return i < 0 ? null : i + 1; });
      const s = r.reduce((a, x) => a + (x ? 1 / (k + x) : 0), 0);
      return {d, r, s};
    }).sort((a, b) => b.s - a.s);
    $('#rrf-table tbody').innerHTML = rows.map((x, i) =>
      `<tr><td>${i === 0 ? '<b>' + x.d + '</b>' : x.d}</td>${x.r.map(v => `<td>${v ?? '·'}</td>`).join('')}<td>${x.s.toFixed(4)}</td></tr>`).join('');
    $('#rrf-note').textContent = `k = ${k}: ${k < 10 ? 'top ranks dominate the fused order' : 'agreement across encoders dominates the fused order'}`;
  }
  const rrfBtns = $$('.rrfk');
  rrfBtns.forEach(btn => btn.addEventListener('click', () => { pressGroup(rrfBtns, btn); renderRRF(Number(btn.dataset.k)); }));
  renderRRF(60);

  // Graph schema
  const schemaData = {
    sheet:['Source record','Sheet','A sheet is one page of a plan set: its raster, vector paths, text, sheet type and embeddings. Every finding points back to a sheet and a region on it.'],
    project:['Recorded relationship','Project set','A development submittal: permit number, review cycle and the sheets it contains.'],
    criterion:['Compiled instruction','Criterion','A template comment compiled into source, scope, required evidence and method, with the conditions taken from reviewer annotations.'],
    ordinance:['Recorded relationship','Ordinance','The design manual section a criterion cites, such as DECM Sec. 2.1.2. Criteria never exist without one.'],
    element:['Inferred relationship','Detected element','Boundaries, outfalls, inlets, pipes and floodplain limits found by detection and segmentation. Inferred, so each carries its detector, score and region.'],
    decision:['Recorded relationship','Reviewer decision','An accept, edit or reject on a drafted comment, with the reviewer and time. Edits become conditions and examples for the next review.']
  };
  const nodes = $$('.node');
  nodes.forEach(node => node.addEventListener('click', () => {
    const data = schemaData[node.dataset.node];
    pressGroup(nodes, node);
    node.classList.add('selected'); nodes.forEach(n => n !== node && n.classList.remove('selected'));
    $('#node-provenance').textContent = data[0];
    $('#node-title').textContent = data[1];
    $('#node-desc').textContent = data[2];
  }));

  // Detention pond: Table 3 values (sheet C7.04) and XS A-A HGLs
  const POND = {
    2:  {wse:'760.32', depth:1.69, fb:2.43, q:'4.41',  v:'7,112'},
    10: {wse:'760.86', depth:2.23, fb:1.89, q:'8.89',  v:'9,726'},
    25: {wse:'761.18', depth:2.55, fb:1.57, q:'12.38', v:'11,289'},
    100:{wse:'761.70', depth:3.07, fb:1.05, q:'19.01', v:'13,842'}
  };
  const stormBtns = $$('.storm');
  stormBtns.forEach(btn => btn.addEventListener('click', () => {
    const p = POND[btn.dataset.storm]; pressGroup(stormBtns, btn);
    const share = 100 * p.depth / (p.depth + p.fb);
    $('#fb-number').innerHTML = `${p.fb.toFixed(2)}<small> ft freeboard</small>`;
    $('#fb-fill').style.width = `${share}%`;
    $('#fb-bar').setAttribute('aria-label', `Water depth fills ${share.toFixed(1)}% of the pond`);
    $('#fb-depth').textContent = `${p.depth.toFixed(2)} ft`;
    $('#fb-free').textContent = `${p.fb.toFixed(2)} ft`;
    $('#fb-note').textContent = `WSE ${p.wse} ft · XS A-A HGL ${p.wse} ft · discharge ${p.q} cfs · volume ${p.v} ft³`;
  }));

  // Manning full-flow capacity
  const pipe = $$('#pipe-controls input');
  const val = {
    d: v => Number(v), s: v => Number(v) / 100, n: v => Number(v) / 1000, q: v => Number(v)
  };
  const fmt = {
    d: v => String(v), s: v => (v).toFixed(2), n: v => v.toFixed(3), q: v => v.toFixed(2)
  };
  function updatePipe(){
    const x = {};
    pipe.forEach(inp => { const k = inp.dataset.k; x[k] = val[k](inp.value);
      inp.parentElement.querySelector('output').textContent = fmt[k](k === 's' ? x[k] : x[k]); });
    const D = x.d / 12, A = Math.PI * D * D / 4, R = D / 4;
    const qf = 1.49 / x.n * A * Math.pow(R, 2 / 3) * Math.sqrt(x.s / 100);
    const ratio = x.q / qf;
    $('#pipe-capacity').textContent = `Full-flow capacity ${qf.toFixed(2)} cfs · velocity full ${(qf / A).toFixed(2)} ft/s`;
    $('#pipe-ratio').textContent = ratio.toFixed(2);
    const used = Math.min(ratio, 1) * 100;
    $('#pipe-ring').style.background = `conic-gradient(var(--accent) 0 ${used}%, var(--rule) ${used}% 100%)`;
    $('#pipe-verdict').textContent = ratio > 1 ? 'Above 1: pressure flow likely, route to engineer' : 'At or below 1: flows within full-pipe capacity';
  }
  pipe.forEach(inp => inp.addEventListener('input', updatePipe));
  $('#reset-pipe').addEventListener('click', () => {
    const defaults = {d:18, s:50, n:12, q:14.81};
    pipe.forEach(inp => inp.value = defaults[inp.dataset.k]);
    updatePipe();
  });
  updatePipe();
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
  const textH=()=>dek.getBoundingClientRect().bottom-h1.getBoundingClientRect().top;
  function fit(){
    h1.style.removeProperty('font-size');
    if(window.innerWidth<=900){cover.style.removeProperty('--cover-h');return;}
    const colW=fig.clientWidth-parseFloat(getComputedStyle(fig).paddingLeft), maxH=colW*9/16;
    let fs=parseFloat(getComputedStyle(h1).fontSize);
    while((textH()>maxH || h1.scrollWidth>h1.clientWidth+12) && fs>36){fs-=2;h1.style.fontSize=fs+'px';}
    cover.style.setProperty('--cover-h', textH()+'px');
  }
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
  window.addEventListener('resize',fit);fit();
})();
