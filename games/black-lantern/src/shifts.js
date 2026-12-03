// Black Lantern · shifts.js
// Reality shifts (spec 026): changed rooms, wrong doors, loops, scenes out of order, lost time and garble, for the
// cases whose story calls for them (Season 2 may; Season 1 never does). The general parts are the studio's
// engine/shift.js; this file ties them to Black Lantern's maps, dialog, Log, SAN and checkpoint.
// Loaded after season.js as a plain script.
//
// A case that shifts adds shifts to its registerCase:
//   shifts:{states:{map:['a','b']}, exits:{map:{'x,y':{to, x, y, dir, wrong, back, oneWay, loop, out, line,
//           notice, tier, shift:[map, state], garble, states:{b:{...}}}}}, links:[[from, to], ...], hub:'map', goals:['map'], garble:true}
//   states  each shifted map's states ('a' is how it starts). The case's map builder reads mapState(name).
//   exits   where each exit leads in each state; a map takes them with warps:shiftWarps(name). wrong: a wrong door
//           (going back through the target's back exit returns you where you came in); oneWay: Go on / Not yet first;
//           loop: id of a loop, out: where it leads once broken (by breakLoop(id) from a find, or on lap 3)
//   links   the case's ordinary two-way connections, for the never-stranded check; hub: a known area; goals: the
//           maps the next goal sits on
// The save: G.fs.shift (in the checkpoint, bl.game) holds each map's state, loops' laps, early scenes and the way
// back through wrong doors. Reloading puts everything back as it was.
const SHW=BLS.SHIFT;
const shiftDef=()=>{const c=caseById(G.case);return c&&c.shifts||null};
const shiftS=()=>{G.fs.shift=StudioShift.fix(G.fs.shift);return G.fs.shift};
const mapState=name=>StudioShift.state(G.fs&&G.fs.shift,name);
// the first time the party sees a shift in a case: an unnatural horror, Disturbing unless the case says (once per case)
async function noticeShift(id,tier='disturbing'){await BLF.horror({id:'shift:'+id,tier,kind:'unnatural',label:SHW.label,all:true})}

// ---- 1. changed room: only off screen, or behind a fade with one line ----
async function shiftMap(name,st,line){const S=shiftS();if(StudioShift.state(S,name)===st)return;
 if(G.map!==name){StudioShift.set(S,name,st);checkpoint();return}
 await fade(1);StudioShift.set(S,name,st);goMap(G.map,G.x,G.y,G.dir,{restore:true});checkpoint();await fade(0);if(line)await say('',line)}

// ---- 2 and 3. wrong doors and loops: exits from the case's exit table ----
function shiftWarps(name){const D=shiftDef(),T=D&&D.exits&&D.exits[name]||{},w={};for(const k in T)w[k]=()=>takeExit(name,k);return w}
async function takeExit(map,key){
 const D=shiftDef(),S=shiftS();let e=StudioShift.exit(S,D&&D.exits,map,key);if(!e)return;
 const from={map:G.map,x:G.x,y:G.y,dir:G.dir};let broke=false;
 if(e.loop){
  if(StudioShift.broken(S,e.loop))e=Object.assign({},e,e.out||{});
  else{const r=StudioShift.lap(S,e.loop,e.max||3);if(r.broke){broke=true;e=Object.assign({},e,e.out||{})}}}
 if(e.oneWay&&!G.flags['oneway:'+map+':'+key]){  // a door that won't open again: Go on / Not yet, cursor on Not yet
  const r=await ask('',e.oneWayLine||SHW.oneWay,[SHW.goOn,SHW.notYet],NOT_YET);
  if(r!==0){const d={up:[0,1],down:[0,-1],left:[1,0],right:[-1,0]}[G.dir]||[0,0];StudioMove.place(G,G.x+d[0],G.y+d[1],G.dir);return}
  G.flags['oneway:'+map+':'+key]=1}
 if(broke||e.loop&&e.to!==map)delete S.back[map];  // out of a loop for good: forget the way back into it
 StudioShift.went(S,from,e);if(e.shift)StudioShift.set(S,e.shift[0],e.shift[1]);  // a room that changes while you're away
 await fade(1);goMap(e.to,e.x,e.y,e.dir||G.dir);checkpoint();await fade(0);
 if(broke)await say('',e.breakLine||SHW.loopBreak);
 else if(e.loop&&e.lapLine&&!StudioShift.broken(S,e.loop))await say('',e.lapLine);
 if(e.garble)garbleLead();
 if(e.notice)await noticeShift(e.notice,e.tier);
 if(e.line)await say('',e.line);
}
// a find, a skill or a choice breaks a loop
function breakLoop(id){StudioShift.breakLoop(shiftS(),id);checkpoint()}

// ---- 4. out of order: a scene played early writes ??:?? in the Log; its real moment settles the line ----
let SHIFT_STAMP=null;
async function earlyScene(id,fn){const S=shiftS();if(StudioShift.isEarly(S,id)||StudioShift.settled(S,id))return false;
 StudioShift.early(S,id);SHIFT_STAMP={s:SHW.early,e:id};try{await fn()}finally{SHIFT_STAMP=null}checkpoint();return true}
function settleScene(id,time){const S=shiftS();if(!StudioShift.isEarly(S,id))return false;StudioShift.settle(S,id);
 // the settled line moves to where its real moment is in the Log, so it's there to read and ages out from then
 const L=G.fs.log||[],at=L.filter(l=>l.e===id);at.forEach(l=>{l.s=time||SHW.settled});G.fs.log=L.filter(l=>l.e!==id).concat(at);checkpoint();return true}

// ---- 5. lost time: a cut to black, the time of day moves (fn), and a gap in the Log. It never closes anything ----
async function lostTime(fn,line){await fade(1);logLine('',SHW.gap);await fn();checkpoint();await sleep(400);await fade(0);if(line)await say('',line)}

// ---- 6. garble: the lead card's name, or a dialog line, won't hold still, then settles within a second ----
// Menus, items, skills, choices, numbers and the Case file never garble. Faces: the speaker's name tab stays right.
let GARBLE_UNTIL=0;
function garbleLead(ms=900){GARBLE_UNTIL=performance.now()+Math.min(1000,ms)}
function garbled(text,now=performance.now()){return now<GARBLE_UNTIL?StudioShift.garble(text,Math.floor(now/300)):text}  // a new scramble every 300 ms at most
const sayGarbled=(name,text,o={})=>say(name,text,Object.assign({},o,{garble:true}));
// low SAN: in a case that garbles, an area change may garble the lead's name, at most once per area
function shiftArea(){const D=shiftDef(),L=G.active&&party.length&&lead();if(D&&D.garble&&L&&L.san<LOOK.lowSan&&Math.random()<.35)garbleLead(800)}

// ---- the never-stranded check (npm run check): every case's every mix of map states ----
function shiftProblems(){const out=[];
 CASES.forEach(c=>{const D=c.shifts;if(!D)return;
  const maps=new Set([D.hub,...(D.goals||[]),...Object.keys(D.states||{}),...Object.keys(D.exits||{})]);(D.links||[]).forEach(([a,b])=>{maps.add(a);maps.add(b)});
  const bad=StudioShift.walk({states:D.states||{},hub:D.hub,goals:D.goals||[D.hub],maps:[...maps],exits:combo=>{
   const S={maps:combo,loops:{},early:{},back:{}},edges=[];(D.links||[]).forEach(([a,b])=>{edges.push([a,b],[b,a])});
   for(const m in D.exits||{})for(const k in D.exits[m]){const e=StudioShift.exit(S,D.exits,m,k);if(!e)continue;
    if(e.loop){edges.push([m,e.to]);if(e.out)edges.push([m,e.out.to])}else edges.push([m,e.to]);
    if(e.wrong)edges.push([e.to,m])}  // a wrong door's way back
   return edges}});
  bad.forEach(p=>out.push(c.id+': '+p))});
 return out}
