export const PLATES=Object.freeze(['arc','linen','prism','column']);
export const RATIOS=Object.freeze({'4:3':4/3,'1:1':1,'16:9':16/9,'3:4':3/4});
export const DEFAULT=Object.freeze({plate:'arc',ratio:'4:3',zoom:100,x:50,y:50,grid:false});
export function normalize(raw={}){
 const r=raw&&typeof raw==='object'?raw:{};const clamp=(k,min,max)=>typeof r[k]==='number'&&Number.isFinite(r[k])?Math.min(max,Math.max(min,Math.round(r[k]))):DEFAULT[k];
 return {plate:PLATES.includes(r.plate)?r.plate:DEFAULT.plate,ratio:Object.hasOwn(RATIOS,r.ratio)?r.ratio:DEFAULT.ratio,zoom:clamp('zoom',100,250),x:clamp('x',0,100),y:clamp('y',0,100),grid:r.grid===true}
}
export function crop(raw){
 const r=normalize(raw),ratio=RATIOS[r.ratio],z=r.zoom/100;
 const w=Math.min(1200,900*ratio)/z,h=w/ratio;
 const x=(1200-w)*r.x/100,y=(900-h)*r.y/100;
 return [x,y,w,h].map(n=>Math.round(n*100)/100)
}
