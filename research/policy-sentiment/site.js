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

  // Year explorer
  const YS = [2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023], MS = [0.242, 0.032, 0.313, 0.217, 0.257, 0.158, 0.188, -0.1, -0.101, -0.155, -0.081, -0.004, -0.069, -0.026, 0.042, 0.037], NG = [0.296, 0.353, 0.279, 0.339, 0.311, 0.376, 0.366, 0.527, 0.525, 0.545, 0.506, 0.444, 0.523, 0.444, 0.418, 0.394], CT = [71, 102, 122, 56, 244, 245, 243, 241, 244, 244, 231, 243, 241, 243, 237, 142];
  const yi = $('#year-input');
  function updY(){ const i = Number(yi.value); yi.parentElement.querySelector('output').textContent = YS[i];
    $('#year-value').textContent = (MS[i] > 0 ? '+' : '') + MS[i].toFixed(2); $('#year-value').style.color = MS[i] < 0 ? '#6e1423' : '#0b4f3c';
    $('#year-note').textContent = `${Math.round(NG[i] * 100)}% of ${CT[i]} statements negative`; ring($('#year-ring'), NG[i]); }
  yi.addEventListener('input', updY); updY();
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
