import assert from 'node:assert/strict';
class El{constructor(){this.value='';this.textContent='';this.dataset={};this.hidden=false;this.checked=false;this.handlers={};this.attrs={}}addEventListener(k,v){this.handlers[k]=v}fire(k,e={}){this.handlers[k]?.(e)}setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]??null}focus(){}}
const nodes=new Map(),get=k=>{if(!nodes.has(k))nodes.set(k,new El());return nodes.get(k)};
globalThis.location={search:'?plate=linen'};globalThis.document={querySelector:get,getElementById:id=>get('#'+id),addEventListener(){}};
await import('../src/app.mjs');
assert.match(get('[data-image]').getAttribute('href'),/linen\.svg$/);assert.equal(get('[data-frame]').getAttribute('viewBox'),'0 0 1200 900');
function input(key,value){const el=get('#'+key);if(key==='grid')el.checked=value;else el.value=value;el.fire('input')}
input('plate','prism');input('ratio','3:4');input('zoom','200');input('x','100');input('y','0');
assert.equal(get('[data-frame]').getAttribute('viewBox'),'862.5 0 337.5 450');assert.equal(get('[data-frame]').dataset.ratio,'3:4');assert.match(get('[data-image]').getAttribute('href'),/prism\.svg$/);input('x','99');assert.equal(get('[data-frame]').getAttribute('viewBox'),'853.88 0 337.5 450');input('grid',true);assert.equal(get('[data-grid-overlay]').hidden,false);get('[data-reset]').fire('click');assert.equal(get('[data-frame]').getAttribute('viewBox'),'0 0 1200 900');assert.match(get('[data-image]').getAttribute('href'),/arc\.svg$/);assert.equal(get('[data-grid-overlay]').hidden,true);assert.match(get('[data-status]').textContent,/restored/);
console.log('PASS actual app synthetic DOM: deep-link source, bounded viewport, aspect, pan, overlay and reset.');
