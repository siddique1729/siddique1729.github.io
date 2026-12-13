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

  // JOIN playground
  const ART = [[1, 'Nova'], [2, 'Kestrel'], [3, 'Ember']], ALB = [[10, 1, 'The Emperor Falls'], [11, 3, 'Low Tide'], [12, 4, 'Glass Hours']];
  function run(kind){ const rows = [];
    ART.forEach(a => { const m = ALB.filter(b => b[1] === a[0]); if (m.length) m.forEach(b => rows.push([a[0], a[1], b[0], b[2]])); else if (kind === 'LEFT' || kind === 'FULL') rows.push([a[0], a[1], 'NULL', 'NULL']); });
    if (kind === 'RIGHT' || kind === 'FULL') ALB.forEach(b => { if (!ART.some(a => a[0] === b[1])) rows.push(['NULL', 'NULL', b[0], b[2]]); });
    if (kind === 'RIGHT') return rows.filter(r => r[2] !== 'NULL');
    return rows; }
  const jb = $$('.jbtn');
  function showJ(kind){ const rows = run(kind);
    $('#join-sql').textContent = `SELECT a.artist_id, a.name, b.album_id, b.name\nFROM artists a\n${kind} JOIN albums b ON a.artist_id = b.artist_id;`;
    $('#join-rows').innerHTML = rows.map(r => `<tr>${r.map(v => `<td${v === 'NULL' ? ' class="null"' : ''}>${v}</td>`).join('')}</tr>`).join('');
    $('#join-count').textContent = rows.length; }
  jb.forEach(b => b.addEventListener('click', () => { press(jb, b); showJ(b.dataset.k); })); showJ('INNER');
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
