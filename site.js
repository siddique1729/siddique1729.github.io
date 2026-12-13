'use strict';
const $=id=>document.getElementById(id),film=$('film'),play=$('playfilm');
film.controls=false;play.addEventListener('click',()=>{film.controls=true;film.play().catch(()=>{});});film.addEventListener('play',()=>{play.hidden=true;film.controls=true;});film.addEventListener('ended',()=>play.hidden=false);film.addEventListener('pause',()=>{if(film.currentTime===0)play.hidden=false});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let index=0,paused=reduce,timer,fade;const q=$('question');
function show(i){index=(i+QUESTIONS.length)%QUESTIONS.length;clearTimeout(fade);q.classList.add('out');fade=setTimeout(()=>{q.textContent=QUESTIONS[index];q.classList.remove('out')},reduce?0:230)}
function schedule(){clearInterval(timer);if(!paused)timer=setInterval(()=>show(index+1),6500);$('qpause').textContent=paused?'▶':'Ⅱ';$('qpause').setAttribute('aria-label',paused?'Play questions':'Pause questions')}
$('qprev').onclick=()=>{show(index-1);schedule()};$('qnext').onclick=()=>{show(index+1);schedule()};$('qpause').onclick=()=>{paused=!paused;schedule()};schedule();
