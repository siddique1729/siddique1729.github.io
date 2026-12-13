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

  // Normalized participation
  const pc = $$('#part-controls input');
  function updP(){
    const v = pc.map(i => Number(i.value)); pc.forEach((i, k) => i.parentElement.querySelector('output').textContent = v[k]);
    const tot = v.reduce((a, b) => a + b, 0), D = v.length;
    const P = tot ? (1 - v.reduce((a, x) => a + (x / tot) ** 2, 0)) / (1 - 1 / D) : 0;
    $('#part-value').textContent = P.toFixed(2);
    $('#part-note').textContent = P > 0.75 ? 'Broad: awards spread evenly across directorates' : (P > 0.4 ? 'Mixed: a few directorates dominate' : 'Focused: awards concentrated in one or two directorates');
    ring($('#part-ring'), P);
  }
  pc.forEach(i => i.addEventListener('input', updP));
  $('#reset-part').addEventListener('click', () => { const d = [40, 10, 5, 20, 0, 15, 5, 0]; pc.forEach((i, k) => i.value = d[k]); updP(); });
  updP();

  // Location quotient
  const lc = $$('#lq-controls input');
  function updL(){
    const v = {}; lc.forEach(i => { v[i.dataset.k] = Number(i.value); i.parentElement.querySelector('output').textContent = i.dataset.k === 'nat' ? v[i.dataset.k] + '%' : v[i.dataset.k] + '%'; });
    const LQ = v.nat > 0 ? v.st / v.nat : 0, L2 = LQ > 0 ? Math.log2(LQ) : -Infinity;
    $('#lq-value').textContent = LQ.toFixed(2);
    $('#lq-note').textContent = LQ > 1.05 ? 'Overrepresented relative to the national portfolio' : (LQ < 0.95 ? 'Underrepresented relative to the national portfolio' : 'In line with the national portfolio');
    $('#lq-ratio').textContent = isFinite(L2) ? `log₂ LQ = ${L2.toFixed(2)}` : 'log₂ LQ undefined';
    ring($('#lq-ring'), Math.min(1, LQ / 2));
  }
  lc.forEach(i => i.addEventListener('input', updL));
  $('#reset-lq').addEventListener('click', () => { const d = {st: 18, nat: 10}; lc.forEach(i => i.value = d[i.dataset.k]); updL(); });
  updL();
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
