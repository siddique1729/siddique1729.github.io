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

  // Sleeper rule cutoff
  const PC = [['Interleaved evaluation', .03, .97, 3], ['Always-valid inference', .08, .60, 4], ['Overlapping experiments', .12, .52, 4], ['Who-To-Follow', .18, .96, 4], ['CUPED', .28, .93, 4], ['SALSA', .32, .96, 4], ['Topic-sensitive PageRank', .43, .97, 0]];
  const ci = $('#cut-input');
  function updC(){
    const c = Number(ci.value) / 100; ci.parentElement.querySelector('output').textContent = c.toFixed(2);
    const q = PC.map(p => p[3] >= 3 && p[2] < c); const n = q.filter(Boolean).length;
    $('#cut-list').innerHTML = PC.map((p, k) => `<tr${q[k] ? ' class="win"' : ''}><td>${p[0]}</td><td>${p[1].toFixed(2)}</td><td>${p[2].toFixed(2)}</td><td>${p[3]}</td><td>${q[k] ? 'yes' : 'no'}</td></tr>`).join('');
    $('#cut-value').textContent = n; ring($('#cut-ring'), n / 7);
    $('#cut-note').textContent = n ? 'Qualifies only above the paper’s 0.5 rule' : 'No pilot candidate qualifies';
  }
  ci.addEventListener('input', updC); $('#reset-cut').addEventListener('click', () => { ci.value = 50; updC(); }); updC();

  // Zero-event bound
  const ni = $('#n-input');
  function updN(){
    const n = Number(ni.value); ni.parentElement.querySelector('output').textContent = n;
    const exact = 1 - Math.pow(0.05, 1 / n), r3 = 3 / n;
    $('#n-value').textContent = (100 * exact).toFixed(1) + '%'; $('#n-note').textContent = `rule of three: ${(100 * r3).toFixed(1)}%`;
    ring($('#n-ring'), Math.min(1, exact / 0.1));
  }
  ni.addEventListener('input', updN); $('#reset-n').addEventListener('click', () => { ni.value = 123; updN(); }); updN();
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
