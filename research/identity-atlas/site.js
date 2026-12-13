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

  // Twelve layers
  const LY = [['Institutions', '313', 24, 'Universities and industrial labs, from OpenAlex.'], ['Labs & groups', '872', 64, 'Research groups, each with a living wiki page.'], ['People', '6,418', 59, 'Researchers, emerging and senior in the same layer.'],
    ['Papers', '18,540', 50, 'Landmark works linked to methods, areas and venues.'], ['Research areas', '486', 44, 'Areas that address grand challenges.'], ['Methods', '152', 29, 'Methods that open onto unsolved problems.'],
    ['Conferences', '44', 27, 'Venues where communities meet.'], ['Grand challenges', '13', 13, 'Problems at the scale of fields.'], ['Projects', '2,106', 54, 'Rarely indexed: the named efforts a lab is known for.'],
    ['Research values', '37', 20, 'Rarely indexed: what a group says it cares about, from 872 mission statements.'], ['Skills', '94', 27, 'Rarely indexed: competencies a newcomer can recognize in themselves.'], ['Open problems', '604', 30, 'Rarely indexed: questions that still need contributors, lifted from future-work paragraphs.']];
  const lrow = $('#layer-buttons');
  LY.forEach((g, i) => { const b = document.createElement('button'); b.className = 'metric lyr' + (i === 9 ? ' active' : ''); b.type = 'button'; b.textContent = String(i + 1); b.setAttribute('aria-pressed', String(i === 9)); b.setAttribute('aria-label', g[0]); b.dataset.i = i; lrow.appendChild(b); });
  const lb = $$('.lyr');
  function showL(i){ const g = LY[i]; $('#layer-number').innerHTML = `${g[1]}<small> in the corpus</small>`; $('#layer-name').textContent = g[0]; $('#layer-seed').textContent = `${g[2]} in the deployed seed`; $('#layer-note').textContent = g[3]; }
  lb.forEach(b => b.addEventListener('click', () => { press(lb, b); showL(Number(b.dataset.i)); })); showL(9);

  // Identity mark
  const mc = $('#mark-controls'), svg = $('#mark-svg'); const on = new Set([1, 9, 11]);
  LY.forEach((g, i) => { const l = document.createElement('label'); l.className = 'mark-toggle'; l.innerHTML = `<input type="checkbox" ${on.has(i) ? 'checked' : ''} data-i="${i}"/> ${g[0]}`; mc.appendChild(l); });
  function drawMark(){ let s = '<circle r="4" fill="currentColor"/>';
    for (let i = 0; i < 12; i++) { const an = -Math.PI / 2 + i * Math.PI / 6, L = on.has(i) ? 60 + (i * 37) % 55 : 0;
      s += `<line x1="0" y1="0" x2="${(Math.cos(an) * 118).toFixed(1)}" y2="${(Math.sin(an) * 118).toFixed(1)}" stroke="currentColor" stroke-opacity=".18" stroke-width="1"/>`;
      if (L) s += `<line x1="0" y1="0" x2="${(Math.cos(an) * L).toFixed(1)}" y2="${(Math.sin(an) * L).toFixed(1)}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="${(Math.cos(an) * L).toFixed(1)}" cy="${(Math.sin(an) * L).toFixed(1)}" r="4" fill="currentColor"/>`; }
    svg.innerHTML = s; $('#mark-value').textContent = on.size; }
  mc.addEventListener('change', e => { const i = Number(e.target.dataset.i); e.target.checked ? on.add(i) : on.delete(i); drawMark(); }); drawMark();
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
