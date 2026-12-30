// Run with Node.js. Extract only the deterministic math from our own local
// interactive sketches so the checks exercise the working code in each era.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
function load(name) {
  const page = fs.readFileSync(path.join(__dirname, '..', 'work', 'rogi-' + name + '.html'), 'utf8');
  const js = page.split('<script>')[1].split('</script>')[0];
  new Function(js);
  return {page, range: (first, last) => {
    const start = js.indexOf(first), end = js.indexOf(last, start);
    assert(start >= 0 && end > start, name + ' missing ' + first + ' or ' + last);
    return js.slice(start, end);
  }};
}

const {page, range: c} = load('compendium');
const {range: original} = load('corals');
const {range: deer} = load('stags');
const oldSurface = new Function(
  original('const {sin', 'const guard=') +
  'let pins=[],active=0,arrows=false,forward,radial,family,range=3,preset={};function update(){} function stop(){}' +
  original('const studies=', 'function snapshot') + original('function start(name)', 'function choose') +
  original('function fields', 'function changeArrow') +
  original('let M=1', 'const ctx=view') + original('function generate', 'let colors;') +
  'return name=>{start(name);fields();generate();measure();return {x,y,z,area:surfaceArea,length:axisLength,rows:M,N};}'
)();
const oldTree = new Function(
  deer('const {sin', 'const history=') + deer('const clone', 'function canvasSize') +
  'return key=>{defaults(key);tree=build();return {tree,...atTime(tree.finish)};}'
)();
const model = new Function(
  c('const {sin', 'const controls=') + c('let s,tab','function snapshot') +
  c('function velvetGain','function canvasSize') + c('function attachment','let picking') + c('function loops','let transform') +
  c('const acoustics=', 'function blow(') + c('function windExposure','function playWind') +
  'function stop(){}function sync(){}function request(){}' +
  'return {studies, references, coats, portrait, mounts, attachment, socket, singleMount, frameSamples, acoustics, sound, velvetGain, windLevels, whistleTree, fieldGenes, chordGoals, judge, breedingGround, reset(key){reset(key);return s},run(){' +
  'if(s.style)return recursive.evaluate();const m=makeMesh();m.hit=collision(m);m.count=loops(m);return m;}}'
)();
const keys = Array.from(page.match(/<select class="study"[^>]*>([\s\S]*?)<\/select>/)[1]
  .matchAll(/<option value="([^"]+)"/g), m=>m[1]);
assert.equal(keys.length, 41);
assert.deepEqual([...keys].sort(),Object.keys(model.studies).sort());
function valid(m) {
  for (const v of [m.length,m.area]) assert(v>0 && Number.isFinite(v));
  for (const a of [m.x,m.y,m.z,m.nx,m.ny,m.nz]) assert(a.every(Number.isFinite));
  assert(m.tri.length>0 && m.tri.every(i=>i>=0 && i<m.x.length));
}
function compare(m,ref,key) {
  assert.equal(m.rows,ref.rows,key);
  const last=m.layers.at(-1), axes=[last.U,last.V,last.axis];
  let err=0;
  // Undo the tip-to-base rigid transform. The original arrays run in the
  // opposite order. Compare actual surface samples, including spiral pitch.
  for(let i=0;i<m.x.length;i++){
    const j=(m.rows-Math.floor(i/ref.N))*ref.N+i%ref.N;
    const dx=m.x[i]-last.origin[0],dy=m.y[i]-last.origin[1],dz=m.z[i]-last.origin[2];
    for(let k=0;k<3;k++){
      const a=axes[k];
      const delta=dx*a[0]+dy*a[1]+dz*a[2]-[ref.x,ref.y,ref.z][k][j];
      err+=delta*delta;
    }
  }
  return Math.sqrt(err/m.x.length);
}
const models=Array.from(page.match(/<select id="rogi-head"[^>]*>([\s\S]*?)<\/select>/)[1]
  .matchAll(/<option value="([^"]+)"/g),m=>m[1]);
assert.equal(models.length,18);
assert.equal(model.mounts.shadhavar[0],'shadhavar');
assert(model.singleMount('shadhavar'));
assert.equal(model.mounts.krampus[0],'krampus');
assert(!model.singleMount('krampus'));
assert.equal(model.mounts.narwhal[0],'narwhal');
assert(model.singleMount('narwhal'));
const jaw=model.socket('narwhal',0,0,0,1);
assert(jaw[0]<0 && jaw[1]>2);
assert.equal(model.mounts.unicorn[0],'unicorn');
assert(model.singleMount('unicorn'));
assert.equal(model.socket('unicorn',0,0,0,1)[0],0);
for(const name of ['horse','dog','hose'])assert(models.includes(name));
assert(model.singleMount('hose'));
assert.deepEqual(Object.keys(model.coats).sort(),models.sort());
for(const [key,name] of Object.entries({bull:'elephant',cow:'elephant',giraffe:'giraffe',rhino:'rhino',nautilus:'nautilus',auger:'snail',sundial:'snail'})){
  assert.equal(model.mounts[key][0],name);
  assert.equal(model.singleMount(name),['snail','nautilus'].includes(name));
}
const sockets=name=>[1,-1].map(side=>model.socket(name,0,0,0,side));
const [front,rear]=sockets('rhino');
assert(front[0]===0 && rear[0]===0 && front[1]>rear[1] && front[2]<rear[2]);
assert.equal(model.socket('rhino',1,0,0,-1)[0],.46);
const [right,left]=sockets('elephant');
assert(right[0]===-left[0] && right[0]>0 && right[2]<0 && right[1]>0);
for(const name of Object.keys(model.coats)){
  const face=model.portrait(name);
  valid({...face,length:face.x.length});
  assert(face.rgb.length===face.x.length && face.rgb.flat().every(Number.isFinite));
}
const {acoustics,sound}=model;
function verifyPipe(){
  const radius=.01,settings={cm:5,wall:2.5,drill:8};
  const pipe=acoustics.bore({rows:[[0,.25],[20,.25]]},settings);
  assert(Math.abs(pipe.radii[0]-radius)<1e-10);
  const quarterWave=343/(4*(1+.613*radius));
  const modes=acoustics.modes(pipe);
  const straight=acoustics.network([{from:'mouth',to:'bell',rows:[[0,radius],[1,radius]]}],'mouth',[]);
  for(const k of [.5,1.58,4.7,14,32]){
    const ref=acoustics.response(pipe,k),calc=acoustics.response(straight,k);
    for(const field of ['impedance','output','phase'])assert(Math.abs(ref[field]-calc[field])<1e-8,field);
  }
  assert.equal(modes.length,4);
  for(const [i,mode] of modes.entries()){
    assert(Math.abs(mode.f/(quarterWave*(2*i+1))-1)<.005);
  }
  const bigger=acoustics.bore({rows:[[0,.25],[20,.25]]},{...settings,cm:10,wall:5});
  assert(Math.abs(acoustics.modes(bigger)[0].f*2/modes[0].f-1)<.002);
  const flare=acoustics.bore({rows:[[0,.25],[20,1.05]]},settings);
  assert(acoustics.modes(flare)[0].f>1.3*modes[0].f);
  assert.equal(acoustics.bore({rows:[[0,0],[1,.01]]},settings),null);
  assert.deepEqual(acoustics.modes(null),[]);
  console.log('1 m cylinder (Hz)',modes[0].f.toFixed(3),'quarter-wave estimate',quarterWave.toFixed(3));
}
verifyPipe();
function verifyOpenings(){
  const s=model.reset('red'),src=acoustics.profile(model.run());
  const pipe=audio=>acoustics.instrument(src,sound,{...s.audio,...audio});
  const tree=pipe({}),first=p=>acoustics.modes(p)[0].f;
  assert.equal(tree.opens,6);
  assert.equal(pipe({closed:['B']}).opens,5);
  assert.equal(pipe({closed:src.ports.map(p=>p.id)}),null);
  assert(Math.abs(first(tree)-first(pipe({closed:['B']})))>20);
  assert(Math.abs(first(tree)-first(pipe({inlet:'B'})))>80);
  assert.equal(first(pipe({inlet:'longest'})),first(acoustics.bore(src,sound)));
  for(const {id} of src.ports){
    const p=pipe({inlet:id});
    assert.equal(p.opens,6);
    const notes=acoustics.modes(p);
    assert.equal(notes.length,4);
    for(const note of notes){
      assert(note.trace.flat().every(Number.isFinite));
      for(const e of p.order)for(const child of e.children){
        if(e===p.root)continue;
        const [u,v]=note.trace[e.start+e.squares.length], [a,b]=note.trace[child.start];
        assert(Math.hypot(u-a,v-b)<1e-10,'pressure discontinuity at '+e.id);
      }
      const {real,imag}=acoustics.spectrum(p,note);
      assert(real.every(Number.isFinite)&&imag.every(Number.isFinite)&&Math.hypot(...real,...imag)>0);
    }
  }
  model.reset('ram');
  const shape=acoustics.profile(model.run()),tip=acoustics.bore(shape,sound);
  const side=acoustics.instrument(shape,sound,{position:50});
  assert.equal(side.opens,1);
  assert(Math.abs(first(tip)-first(side))<1);
  const balance=p=>acoustics.spectrum(p,acoustics.modes(p)[0]).real;
  const a=balance(tip),b=balance(side);
  assert(a.some((v,i)=>Math.abs(v-b[i])>.01));
  console.log('Air tree, caps, inlet position and junction pressure passed');
}
verifyOpenings();
function verifyHose(){
  const first=p=>acoustics.modes(p)[0].f;
  // Two equal-bore pieces should behave like one cylinder of their combined length.
  const cylinder={rows:[[0,.17],[10,.17]]};
  const joined=acoustics.instrument(cylinder,sound,{hose:50});
  const whole=acoustics.bore({rows:[[0,.17],[20,.17]]},sound);
  assert(Math.abs(first(joined)-first(whole))<.002);
  for(const key of ['unicorn','narwhal','krampus','ram','red']){
    const s=model.reset(key),profile=acoustics.profile(model.run());
    const run=(hose,options={})=>acoustics.instrument(profile,sound,{...s.audio,hose,...options});
    const direct=run(0);
    for(const options of (s.style?[{},{closed:['B']},{inlet:'B'},{inlet:'longest'}]:[{}, {position:65}])){
      const bare=run(0,options);
      for(const hose of [1,50,100,200]){
        const p=run(hose,options);
        assert(Math.abs(p.length-bare.length-hose/100)<1e-8);
        assert.equal(p.opens,bare.opens||1);
        assert(p.root.children[0].radii.every(r=>r===.006));
        const modes=acoustics.modes(p);
        assert(modes.length>0&&modes.every(m=>m.trace.flat().every(Number.isFinite)));
        assert(acoustics.spectrum(p,modes[0]).real.every(Number.isFinite));
      }
    }
    if(s.style)assert.equal(run(100,{closed:profile.ports.map(e=>e.id)}),null);
    assert(first(direct)>first(run(100)));
    if(key==='unicorn'){
      assert.equal(Math.round(first(direct)),307);
      assert.equal(Math.round(first(run(100))),81);
    }
  }
  for(const cm of [0,1,100,200]){
    const hose=model.portrait('hose',cm);
    valid({...hose,length:hose.x.length});
    assert.equal(hose.hose,cm);
  }
  console.log('Hose extension, matched cylinders and unicorn checks passed');
}
verifyHose();
{
  const s=model.reset('narwhal'),spiral=model.run();
  assert.equal(s.law,'power');
  assert(s.spin>0 && s.bend===0);
  s.spin=0;
  const straight=model.run();
  assert(spiral.area>straight.area,'twisted ridges change the outer surface');
  assert.equal(spiral.length,straight.length);
  assert.deepEqual(acoustics.profile(spiral).rows,acoustics.profile(straight).rows);
}
let worstArea=0,worstLength=0,worstRms=0;
for(const key of keys){
  const s=model.reset(key),m=model.run();
  valid(m);
  if(s.style){
    for(const t of [0,.025,.25,.5,.75,1]){
      s.age=t;
      const pipe=acoustics.instrument(acoustics.profile(model.run()),sound,s.audio);
      const modes=acoustics.modes(pipe);
      if(t===1)assert(modes.length);
      for(const p of modes)assert(p.trace.flat().every(Number.isFinite));
    }
  }
  const pipe=acoustics.bore(acoustics.profile(m),sound),modes=acoustics.modes(pipe);
  assert(pipe.length>0&&modes.length>0,key+' silent');
  for(const [i,peak] of modes.entries()){
    assert(peak.f>0&&(!i||peak.f>modes[i-1].f));
    assert(peak.trace.flat().every(Number.isFinite));
    const {real,imag}=acoustics.spectrum(pipe,peak);
    assert(real.every(Number.isFinite)&&imag.every(Number.isFinite));
    assert(Math.hypot(...real,...imag)>0);
  }
  assert.equal(!!m.hit,key==='tight','crossing at '+key);
  // Every mature study can receive wind through its existing acoustic route.
  const instrument=acoustics.instrument(acoustics.profile(m),sound,s.audio);
  const airflow={speed:12,gap:4,angle:s.audio.wind,feedback:true};
  const solver=model.whistleTree(instrument,m);
  assert.equal(solver.openings,instrument.opens??1,key);
  const puff=solver.render(2400,airflow);
  assert(puff.every(Number.isFinite)&&puff.some(v=>v!==0),key+' wind');
  const levels=model.windLevels(instrument,acoustics.modes(instrument),m,0);
  assert(levels.every(v=>Number.isFinite(v)&&v>=0&&v<=1),key+' filtered wind');
  if(key==='ram'||key==='red'){
    const alt=acoustics.instrument(acoustics.profile(m),sound,{...s.audio,hose:20,position:30,inlet:'longest'});
    const bell=model.whistleTree(alt,m);
    assert.equal(bell.openings,1);
    assert(bell.render(1200,{...airflow,angle:180}).every(x=>x===0));
    assert(bell.render(1200,{...airflow,angle:0}).some(x=>x!==0));
  }
  let result='';
  if(s.style==='shadhavar'){
    assert.equal(s.pair,false);
    assert.equal(m.state.forks,41);
    assert.equal(m.state.points,42);
    assert.equal(m.nodes.length,83);
    const profile=acoustics.profile(m),p=acoustics.instrument(profile,sound,s.audio);
    assert.equal(p.opens,42);
    const notes=acoustics.modes(p);
    assert.equal(notes.length,4);
    const wind=angle=>model.windLevels(p,notes,m,angle);
    const left=wind(-70),right=wind(50);
    assert([...left,...right].every(n=>Number.isFinite(n)&&n>=0&&n<=1));
    assert(left.some((n,i)=>Math.abs(n-right[i])>.01));
    const blocked=acoustics.instrument(profile,sound,{...s.audio,closed:[profile.ports[1].id]});
    assert.equal(blocked.opens,41);
    // Let turbulence seed the tone, then cut only the acoustic feedback.
    const settings={speed:12,gap:4,angle:-45,feedback:true};
    const jet=model.whistleTree(p,m);
    assert(jet.render(1440,{...settings,speed:0}).every(x=>x===0));
    const voiced=jet.render(jet.rate,settings);
    const quiet=jet.render(jet.rate,{...settings,feedback:false});
    const energy=signal=>Math.hypot(...signal.slice(-6000));
    assert(voiced.every(Number.isFinite)&&quiet.every(Number.isFinite));
    assert(energy(quiet)>0&&energy(voiced)>50*energy(quiet),'jet starts and dies away');
    // No loss of wave history when an audio buffer ends.
    const continuous=model.whistleTree(p,m),chunked=model.whistleTree(p,m);
    const both=continuous.render(2880,settings);
    assert.deepEqual(chunked.render(1440,settings),both.slice(0,1440));
    assert.deepEqual(chunked.render(1440,settings),both.slice(1440));
    assert.notDeepEqual(model.whistleTree(blocked,m).render(2880,settings),both);
    const goals=model.chordGoals(s.target);
    const garden=model.breedingGround(profile,m,sound,s.audio,{},goals);
    const before=model.judge(garden.offspring({}).render(12000,settings),goals);
    const preview=garden.offspring(model.fieldGenes).render(12000,settings);
    const winner={genes:model.fieldGenes,...model.judge(preview,goals)};
    assert(winner.score>before.score+.5);
    assert.equal(garden.select([winner,{genes:{},...before}]),winner);
    // With two survivors, 0.25 picks the fitter first parent and skips mutation.
    assert.deepEqual(garden.child(()=>.25),model.fieldGenes);
    assert.notDeepEqual(garden.child(()=>0),model.fieldGenes);
    assert.equal(model.judge(new Float32Array(12000),goals).score,0);
    s.lineage=model.fieldGenes;
    const grown=model.run(),grownPipe=acoustics.instrument(acoustics.profile(grown),sound,s.audio);
    assert(!grown.hit&&grown.length!==m.length);
    const actual=model.whistleTree(grownPipe,grown);
    assert.deepEqual(actual.render(12000,settings),preview,'preview must reproduce after regrowth');
    const later=model.judge(actual.render(24000,settings),goals);
    for(const w of [...winner.windows,...later.windows]){
      assert(w.matches.every(x=>x.level>.4&&Math.abs(x.cents)<30),'simultaneous sustained chord');
    }
    console.log('Whole-tone fit',before.score,winner.score,later.score);
    delete s.lineage;
    s.depth=4;
    assert.equal(model.run().state.points,16);
    result='42 outlets · 41 forks · wind checked';
  }else if(s.style){
    const ref=oldTree(s.style);
    assert.equal(m.state.points*2,s.points);
    assert.equal(m.state.points,ref.points);
    assert.equal(m.state.forks,ref.forks);
    assert(Math.abs(m.length-ref.length*2)<1e-8);
    for(const node of m.nodes){
      const old=ref.tree.nodes.find(b=>b.id===node.id);
      for(const field of ['start','stop'])assert(Math.abs(node[field]-old[field])<1e-8);
      const delta=node.steps.at(-1).p.map((x,k)=>x-old.steps.at(-1).p[k]);
      assert(Math.hypot(...delta)<1e-6,key+' changed endpoint '+node.id);
    }
    result=s.points+' points';
  } else {
    assert.equal(m.count,s.count||1,key+' rim count');
    if(model.mounts[key]){
      assert(model.frameSamples().flat().every(Number.isFinite));
      for(const age of [.01,.45,1,1.3]){
        s.age=age;
        const growing=age===1?m:model.run();
        const place=model.attachment(growing);
        const root=growing.layers.at(-1);
        assert(Math.hypot(...place(...root.origin))<1e-8,key+' drifting base');
        const along=place(...root.axis.map((v,k)=>v+root.origin[k]));
        assert(Math.abs(Math.hypot(...along)-model.mounts[key][1])<1e-8);
        const axis=model.mounts[key][2];
        assert(along.every((v,i)=>Math.abs(v-model.mounts[key][1]*axis[i]/Math.hypot(...axis))<1e-8),key+' mount direction');
        const [u,v]=[root.U,root.V].map(axis=>place(...axis.map((v,k)=>v+root.origin[k])));
        const scale=model.mounts[key][1];
        for(const vec of [u,v])assert(Math.abs(Math.hypot(...vec)-scale)<1e-8,key+' stretched rim');
        for(const [a,b] of [[u,v],[u,along],[v,along]]){
          assert(Math.abs(a.reduce((sum,c,k)=>sum+c*b[k],0))<1e-8,key+' skewed axes');
        }
      }
      s.age=1;
    }
    if(model.references[key]){
      const old=oldSurface(key);
      const da=Math.abs(m.area/old.area-1),dl=Math.abs(m.length/old.length-1);
      const rms=compare(m,old,key);
      worstArea=Math.max(worstArea,da);worstLength=Math.max(worstLength,dl);worstRms=Math.max(worstRms,rms);
      result='area error '+(100*da).toFixed(3)+'%, RMS '+rms.toFixed(5)+' u';
      assert(da<.01 && dl<.001 && rms<.05,key+' '+result);
    }
  }
  console.log(key,m.length.toFixed(3),m.area.toFixed(3),result,modes[0].f.toFixed(1)+' Hz');
}
console.log({worstArea,worstLength,worstRms});
const red=model.reset('red');
red.age=.49;assert.equal(model.run().state.live,3);
red.age=1;
const baseline=model.run();
red.blobs[0].outline[0]=1.25;red.blobs[0].radial.fill(.35);
const p=model.run();
assert.notEqual(p.area,baseline.area);
red.inherit=0;assert.notEqual(model.run().area,p.area);
red.edits.B={mode:'fork',duration:100,turn:0,tilt:0};
assert.equal(model.run().state.points,7);
const fork=model.reset('hybrid');
for(const [v,n] of [[.90,1],[.95,2]]){fork.spread=v;assert.equal(model.run().count,n)}
const torus=model.reset('torus');
torus.age=1.2;assert(model.run().hit);
const shell=model.reset('plecto');
function radius(t){shell.age=t;return model.run().layers.at(-1).spots[0].rad[0]}
const before=radius(.8),neck=radius(.9),after=radius(1);
assert(neck<before&&after>before);
function verifyVelvet(){
  const gain=model.velvetGain;
  assert.equal(gain(0,100,35),0);
  assert.equal(gain(1,0,35),0);
  const half=gain(.35,100,35);
  assert(Math.abs(half-.35/(2*Math.LN2))<1e-12);
  assert(Math.abs(gain(.7,100,35)-1.5*half)<1e-12);
  assert(Math.abs(gain(1,200,35)-2*gain(1,100,35))<1e-12);
  const s=model.reset('plain'),b=s.blobs[0],bare=model.run();
  s.velvet=true;b.density.fill(0);b.density[0]=100;
  let m=model.run();
  const width=(mesh,j,i=0)=>mesh.layers.at(j).spots[0].rad[i];
  assert.equal(m.length,bare.length);
  assert.equal(width(m,-1),width(bare,-1),'new tissue widened');
  assert.equal(width(m,0,1),width(bare,0,1),'paint spread to adjacent angle');
  assert(Math.abs(width(m,0)/width(bare,0)-1-gain(1,100,35))<1e-9);
  b.halfLife[0]=70;
  assert(width(model.run(),0)>width(m,0));
  b.density.fill(100);b.halfLife.fill(35);
  m=model.run();
  const hz=mesh=>acoustics.modes(acoustics.bore(acoustics.profile(mesh),sound))[0].f;
  assert(Math.abs(hz(m)-hz(bare))>1,'velvet missing from bore');
  s.rest=35;
  const older=model.run();
  assert(older.area>m.area&&older.length===m.length);
  assert(Math.abs(width(older,-1)/width(bare,-1)-1-half)<1e-9);
  s.rest=0;assert.equal(model.run().area,m.area);
  const fork=model.reset('hybrid');fork.velvet=true;
  fork.blobs[0].density.fill(0);
  const layer=model.run().layers[0];
  assert(layer.spots[0].rad[0]<layer.spots[1].rad[0]);
  const stag=model.reset('velvet'),coated=model.run();
  stag.velvet=false;const original=model.run();
  assert(coated.area>original.area&&coated.length===original.length);
  assert.equal(coated.state.points,original.state.points);
  stag.velvet=true;stag.rest=35;assert(model.run().area>coated.area);
  stag.rest=0;assert.equal(model.run().area,coated.area);
  const root=coated.nodes[0].steps[0];
  const dist=(mesh,id)=>Math.hypot(mesh.x[id]-root.p[0],mesh.y[id]-root.p[1],mesh.z[id]-root.p[2]);
  stag.blobs[0].density.fill(0);stag.blobs[0].density[36]=100;
  const local=model.run(),id=root.ring[24];
  assert(dist(local,id)>dist(original,id));
  assert.equal(dist(local,root.ring[0]),dist(original,root.ring[0]));
  console.log('Velvet checks passed');
}
verifyVelvet();
console.log('Transfer checks passed');
