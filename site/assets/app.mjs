import {DEFAULT,normalize,crop} from './model.mjs';
const $=s=>document.querySelector(s);
const menu=$('[data-menu]'),nav=$('[data-nav]');menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const bench=$('[data-bench]');
if(bench){
 const assets=Object.freeze({arc:new URL('./arc.svg',import.meta.url).href,linen:new URL('./linen.svg',import.meta.url).href,prism:new URL('./prism.svg',import.meta.url).href,column:new URL('./column.svg',import.meta.url).href});
 const names=Object.freeze({arc:'Arc / Still Life',linen:'Linen / Interval',prism:'Prism / Colour',column:'Column / Shadow'});
 const params=new URLSearchParams(location.search);let state=normalize({...DEFAULT,plate:params.get('plate')});
 const frame=$('[data-frame]'),image=$('[data-image]'),grid=$('[data-grid-overlay]');
 const fields=['plate','ratio','zoom','x','y','grid'];
 const get=key=>document.getElementById(key);
 function render(){
  for(const key of fields){const input=get(key);if(key==='grid')input.checked=state.grid;else input.value=String(state[key])}
  const bounds=crop(state);frame.setAttribute('viewBox',bounds.join(' '));frame.dataset.ratio=state.ratio;
  image.setAttribute('href',assets[state.plate]);grid.hidden=!state.grid;
  for(const key of ['zoom','x','y'])get(key+'-value').textContent=state[key]+'%';
  $('[data-summary]').textContent=names[state.plate]+' / '+state.ratio+' / '+state.zoom+'% zoom / x '+state.x+'% / y '+state.y+'%';
  $('[data-bounds]').textContent='Source crop: '+bounds.join(' / ')+' (x / y / width / height, illustrative units)';
 }
 for(const key of fields){const input=get(key);input.addEventListener('input',()=>{const value=key==='grid'?input.checked:['zoom','x','y'].includes(key)?Number(input.value):input.value;state=normalize({...state,[key]:value});render()})}
 $('[data-reset]').addEventListener('click',()=>{state={...DEFAULT};render();$('[data-status]').textContent='Original framing restored.'});render();bench.hidden=false;
}
