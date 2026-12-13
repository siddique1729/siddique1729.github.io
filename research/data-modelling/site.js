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

  // Dataset browser
  const DS = [['Rainforest Automation Energy Dataset', 'Smart grid', 'Smart-meter power, environmental and sensor data for testing grid algorithms (Makonin, 2017).'],
    ['National Surveys on Energy and Environment', 'Public opinion', 'Survey data on climate change, energy and the environment (Rabe et al., 2020).'],
    ['Global-scale mining areas', 'Land use', 'Land area of mining worldwide (Maus et al., 2020).'],
    ['Distribution System Upgrade Unit Cost Database', 'Solar PV', 'Costs of upgrading parts of distribution systems for PV (Horowitz, 2019).'],
    ['Argonne Geothermal Geochemical Database', 'Geothermal', 'Information on potential geothermal sites (Harto, 2013).'],
    ['Database of State Incentives for Renewables & Efficiency', 'Policy', 'Incentives and policies supporting renewables and efficiency in the United States.'],
    ['Distributed Solar PV Array Location and Extent', 'Remote sensing', 'Locations and outlines of over 19,000 solar panels across 601 aerial images from four California cities (Bradbury et al., 2018).'],
    ['Renewable Energy Atlas of the US', 'Geospatial', 'Map of renewable resources, federal land ownership and base reference layers (Kuiper et al., 2012).'],
    ['European wind power generation', 'Wind', 'Hourly wind generation time series in Europe over a 30-year window (Gonzalez et al., 2016).'],
    ['U.S. Wind Turbine Database', 'Wind', 'Locations and specifications of land-based and offshore wind turbines in the United States (Hoen et al., 2022).']];
  const drow = $('#ds-buttons');
  DS.forEach((d, i) => { const b = document.createElement('button'); b.className = 'metric dsb' + (i === 0 ? ' active' : ''); b.type = 'button'; b.textContent = String(i + 1); b.setAttribute('aria-pressed', String(i === 0)); b.setAttribute('aria-label', d[0]); b.dataset.i = i; drow.appendChild(b); });
  const dbs = $$('.dsb');
  function showD(i){ const d = DS[i]; $('#ds-name').textContent = d[0]; $('#ds-tag').textContent = d[1]; $('#ds-note').textContent = d[2]; }
  dbs.forEach(b => b.addEventListener('click', () => { press(dbs, b); showD(Number(b.dataset.i)); })); showD(0);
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
