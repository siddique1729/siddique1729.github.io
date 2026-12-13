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

  // Cases by stage
  const ST = [
    ['Terrain', 'Surface and breaklines', [['Channel bottom missing from the surface', 'LiDAR returns off water, not the bed', 'Burn in surveyed channel geometry before meshing'], ['Road crest smoothed away', 'Terrain resolution coarser than the crown', 'Add a high-ground breakline along the crest']]],
    ['Mesh', 'Cells, refinement and breaklines', [['Coarse cell straddles an embankment', 'Cell faces cannot hold the crest', 'Align breaklines and refine cells along the embankment'], ['Culvert cut stair-steps through the road', 'Cells coarser than the cut', 'Refine along the cut and enforce it with breaklines']]],
    ['Structures', 'Culverts, weirs and connections', [['Connection reports flow in both directions', 'Tailwater side rises above headwater', 'Confirm connection orientation and the reach it spans'], ['Barrel inverts disagree with the profile', 'Editor stations or elevations not updated', 'Check upstream and downstream inverts against the plan profile']]],
    ['Run', 'Hydrographs and stability', [['Weir flow turns negative at the peak', 'Overtopping toward the lower side of the connection', 'Review the weir coefficient, crest line and connection direction'], ['Headwater oscillates after the peak', 'Time step too long for the structure', 'Shorten the time step or adjust the computation interval']]],
    ['Review', 'Depth, velocity and ponding', [['Isolated ponding cells across a field', 'Local depressions in the terrain', 'Decide whether storage is real before treating it as error'], ['Depth along a pipe alignment exceeds the inlet capacity', 'Inlets undersized for the design storm', 'Check inlet spacing and pipe capacity against the HGL']]],
    ['Plan sheets', 'Profiles, HGL and exhibits', [['HGL rises above finished grade', 'Pipe slope or size inadequate for the storm', 'Resize or regrade the run and recheck the profile'], ['Drainage area boundary disagrees with the model', 'Exhibit drawn before final grading', 'Redraw the area from the graded surface']]]];
  const srow = $('#stage-buttons');
  ST.forEach((g, i) => { const b = document.createElement('button'); b.className = 'metric stg' + (i === 3 ? ' active' : ''); b.type = 'button'; b.textContent = g[0]; b.setAttribute('aria-pressed', String(i === 3)); b.dataset.i = i; srow.appendChild(b); });
  const sb = $$('.stg');
  function showS(i){ const g = ST[i]; $('#stage-name').textContent = g[1];
    $('#stage-cases').innerHTML = g[2].map(c => `<div class="case-row"><div><span class="label">Observed</span><p>${c[0]}</p></div><div><span class="label">Cause</span><p>${c[1]}</p></div><div><span class="label">Action</span><p>${c[2]}</p></div></div>`).join(''); }
  sb.forEach(b => b.addEventListener('click', () => { press(sb, b); showS(Number(b.dataset.i)); })); showS(3);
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
