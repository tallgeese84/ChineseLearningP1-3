// Run with Node. Reads only the offline lessons and synthetic test fixtures.
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const vm=require('node:vm');
const files=['early','base','bridge','p3','p5','p6','read'];
const ctx={window:{HuawenBooks:[]}};
for(const f of files)vm.runInNewContext(fs.readFileSync(path.join(__dirname,f+'.js'),'utf8'),ctx);
const {HuawenBooks:books,HuawenReading:stories}=ctx.window;
const expected={early:[18,90],base:[23,176],bridge:[16,128],p3:[17,219],p5:[15,202],p6:[10,138]};
const ids=new Set();
for(const {name,units,ink,lex} of books){
 assert.deepEqual([units.length,Object.keys(ink).length],expected[name]);
 const chars=units.map(u=>u.w).join('');
 assert.equal(new Set(chars).size,chars.length);
 if(name==='p3')assert.equal(new Set(units.map(u=>u.r).join('')).size,285);
 for(const u of units){
   assert(!ids.has(u.id));ids.add(u.id);
   for(const ch of u.w+u.r){
     const [py,word,en]=lex[ch];assert(py&&word.includes(ch)&&en,ch);
   }
   for(const ch of u.w){
     const {strokes,medians}=ink[ch];
     assert(strokes.length>0&&strokes.length===medians.length,ch);
     assert(medians.every(line=>line.length>=2&&line.every(pt=>pt.length===2&&pt.every(Number.isFinite))),ch);
   }
   if(['p3','p5','p6'].includes(name)){
     const a=stories[u.id];assert(a&&a.length===8&&a.every(Boolean));assert.equal(new Set(a.slice(2,5)).size,3);
     const parts=a[6].split('/');assert.equal(parts.length,4);
     if(name!=='p3')assert(parts[0].includes('□')&&new Set(parts).size===4);
   }
 }
}
assert.equal(Object.keys(stories).length,42);
for(const kid of ['jonah','hana','euna']){
 const sandbox={document:{currentScript:{src:'https://example.invalid/family/chinese.js?v=1',dataset:{student:kid}},addEventListener(){},querySelectorAll:()=>[],getElementById:()=>null,dispatchEvent(){}},URL,Event,structuredClone,setInterval(){},localStorage:{getItem:()=>null,setItem(){}},window:{addEventListener(){}}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'chinese.js'),'utf8'),sandbox);
 const app=sandbox.window.FamilyChinese;
 const a={v:1,kid,chars:{人:{n:49}},days:{'2026-01-04':{ms:50000}}};
 const b={v:1,kid,chars:{人:{n:38},木:{n:51}},days:{'2026-01-04':{ms:30000}}};
 const merged=app.merge(a,b);assert.equal(merged.chars.人.n,49);assert.equal(merged.chars.木.n,50);
 assert.equal(merged.days['2026-01-04'].ms,50000);assert(!app.merge(a,{...b,kid:'another'}).chars.木);
 assert.deepEqual(app.merge(merged,merged),merged);app.accept(merged);assert.equal(app.report().completed,1);
}
console.log('All writing sets, stroke data, reading tasks and sync fixtures passed.');
