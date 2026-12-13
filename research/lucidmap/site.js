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

  // Composite event score
  const EV = [['Large reported loss', .9, .7, .8], ['Analyst downgrade', .5, .4, .5], ['Conference appearance', .3, .6, .1]];
  const wc = $$('#score-controls input');
  function updS(){
    const w = wc.map(i => Number(i.value) / 100); wc.forEach((i, k) => i.parentElement.querySelector('output').textContent = w[k].toFixed(2));
    const sc = EV.map(e => w[0] * e[1] + w[1] * e[2] + w[2] * e[3]); const best = sc.indexOf(Math.max(...sc));
    $('#score-list').innerHTML = EV.map((e, k) => `<tr${k === best ? ' class="win"' : ''}><td>${e[0]}</td><td>${e[1].toFixed(1)}</td><td>${e[2].toFixed(1)}</td><td>${e[3].toFixed(1)}</td><td><strong>${sc[k].toFixed(2)}</strong></td></tr>`).join('');
    $('#score-value').textContent = sc[best].toFixed(2); $('#score-note').textContent = 'Timeline node: ' + EV[best][0];
    const tot = w[0] + w[1] + w[2]; ring($('#score-ring'), tot ? sc[best] / tot : 0);
  }
  wc.forEach(i => i.addEventListener('input', updS));
  $('#reset-score').addEventListener('click', () => { const d = [40, 30, 30]; wc.forEach((i, k) => i.value = d[k]); updS(); });
  updS();

  // Sentiment to mood label
  const ms = $('#mood-input');
  function updM(){
    const v = Number(ms.value) / 100; ms.parentElement.querySelector('output').textContent = v.toFixed(2);
    const lab = v < -0.15 ? 'fear' : (v > 0.15 ? 'optimism' : 'neutral');
    $('#mood-value').textContent = lab; $('#mood-value').className = 'mood-' + lab; ring($('#mood-ring'), (v + 1) / 2);
  }
  ms.addEventListener('input', updM); $('#reset-mood').addEventListener('click', () => { ms.value = -71; updM(); }); updM();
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
