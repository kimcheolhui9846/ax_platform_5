/* No external dependency required: node tests/source.cjs */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..');const d=JSON.parse(fs.readFileSync(path.join(root,'design/snapshot.json'),'utf8'));
const frames=new Map(d.frames.map(f=>[f.id,f])),nodes=new Map(),assets=new Set();let count=0;
function targets(aa){return(aa||[]).flatMap(a=>a.type==='CONDITIONAL'?a.conditionalBlocks.flatMap(b=>targets(b.actions)):a.type==='NODE'&&a.navigation==='NAVIGATE'?[a.destinationId]:[]);}
function walk(n){nodes.set(n.id,n);count++;if(n.asset)assets.add(n.asset);for(const r of n.reactions||[])for(const id of targets(r.actions))assert(frames.has(id),'Missing destination '+id);for(const c of n.children||[])walk(c);}
d.frames.forEach(walk);assert.equal(frames.size,157);assert.equal(count,11684);
for(const a of assets)assert(fs.statSync(path.join(root,a)).size>0,'Missing asset '+a);
assert(fs.statSync(path.join(root,'assets/fonts/NotoSansKR-Variable.ttf')).size>1000000);
assert(fs.statSync(path.join(root,'assets/fonts/Sora-Variable.ttf')).size>10000);
const context={window:{},structuredClone,JSON,Map,Set,Object,Array,Number,String,Boolean,console,setTimeout,clearTimeout,history:{back(){}}};vm.createContext(context);
for(const file of ['src/core/store.js','src/core/prototype-engine.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
const AX=context.window.AX,store=new AX.Store(d,{persist:false}),engine=new AX.PrototypeEngine(d,store);engine.scheduleTimers=()=>{};
let checks=0;function check(test){assert(test);checks++;}
for(let i=0;i<3;i++){
 store.reset();engine.click('1448:371');engine.click('1448:757');check(store.frame==='1448:423');engine.click('1448:437');engine.click('1448:504');engine.click('1448:'+(1122+i));check(store.get('q1')===store.get('q1Option'+(i+1)));engine.click('1448:1232');engine.click('1448:'+(1320+i));engine.click('1448:1433');check(store.frame==='1448:2171');engine.click('1448:2191');check(store.get('resultBody').includes(store.get('q1'))&&store.get('resultBody').includes(store.get('q2')));engine.click('1448:2880');check(store.get('savedQ1')===store.get('q1'));engine.click('1448:4306');engine.click('1448:8751');check(store.frame==='1448:4237');
}
store.reset();engine.click('1448:371');engine.click('1448:757');engine.click('1448:437');engine.click('1448:504');engine.click('1448:1136');engine.click('1448:2082');engine.click('1448:1909');engine.click('1448:2558');check(store.get('q1')==='미정'&&store.get('resultBody').includes('미정'));
store.reset();store.set('modalReturn','1448:859');engine.click('1448:8804');check(store.frame==='1448:859');
console.log(JSON.stringify({screens:frames.size,nodes:count,localSvgAssets:assets.size,stateChecks:checks,passed:true},null,2));
