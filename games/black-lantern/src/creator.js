// Black Lantern · creator.js
// The agent creator plus the shared shell (buttons, keyboard, portraits). Exposes window.BL.
// Needs strings.js loaded first.
// Flow (Bible: Agents and items, Agent creator): New game → Pick a team (6 templates + Blank team) → Your team
// (3 seats: Keep, Tweak or Rebuild each) → Start. Rebuild runs the full 7-step creator for that seat:
// Job, Stats, Skills, Identity, Bonds, Motivations, Dossier. Tweak runs only Identity, Bonds, Motivations, Dossier.
(()=>{
// ---------- DATA (text lists come from strings.js) ----------
const {SKILLS,SKILLJOB,PROFS,TEAMS,STATS,STATNAME,FEAT,RELS,RELTXT,FIRST,MOTIVES,MOTTXT,ADJ,NOUN,HAIRCN,HAIRS,EYES,EYEC,ACC,OUTCN,CREEP,ITEMDEF,WEAP,WEAPTXT,STEPNAME,STEPSHORT,STATJOB,HOBBY,
  pron,proOf,PRONOUNS,BUILDS,PROW_UI,CODENAMES,MOTKEY,CODEW}=window.BLS;
const SKIN=['#f6d7b8','#e9b98f','#c98e62','#a26a43','#7a4a2c','#4e2f1f'];
const HAIRC=['#1b1414','#4a2c1a','#8a5a2b','#d8b25a','#b94a2c','#9aa0a6','#ece8de'];
const OUTC=['#2d3a5c','#3e5c3a','#7a2e3e','#4b3b6e','#8a7a52','#232326','#4f87a3'];
const IRIS=['#6b4426','#8a6a2e','#4a7a4e','#3f6fa8','#7a8494'];
const STEPS=['profession','stats','skills','identity','bonds','motives','dossier'];
const TWEAKABLE=['identity','bonds','motives','dossier'];  // Tweak: name, face, backstory, Bond names, motivations
const profOf=a=>PROFS.find(p=>p.id===(a&&a.prof));
// Retired Nov 22 (Demo 5 part A): play now gives each agent their own kit (field.js). Kept for anything still asking.
const specOf=a=>{const p=profOf(a);return p?{items:p.pack,weapon:p.weapon}:null};

// ---------- STATE ----------
const rnd=n=>Math.floor(Math.random()*n), pick=a=>a[rnd(a.length)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const roll4d6=()=>{const r=[1,2,3,4].map(()=>1+rnd(6)).sort((a,b)=>a-b);return r[1]+r[2]+r[3]};
const rollStats=()=>Object.fromEntries(STATS.map(k=>[k,roll4d6()]));
const genCode=()=>pick(ADJ)+' '+pick(NOUN);  // the old two-word names: only save step 2 still uses it
// pro: she, he or they; look.build: slim or broad (Agent creator, Pronouns and body; Nov 23). No code name until
// Big Hat gives one on the Dossier step (Code names; spec 022).
function newAgent(){return {prof:null,method:'buy',stats:Object.fromEntries(STATS.map(k=>[k,12])),roll:null,picks:{},bonds:[{rel:'Partner',name:'',pro:'they'},{rel:'Friend',name:'',pro:'they'}],look:{skin:1,hair:0,hairC:1,eyes:0,eyeC:0,acc:0,outfitC:-1,build:'broad'},name:'',pro:'they',code:'',backstory:'',age:34,motives:[],main:0}}
let idN=0;const newId=()=>Date.now()*10+(idN++%10);
function fromTemplate(t){const a=Object.assign(newAgent(),clone(t));a.id=newId();a.method='set';a.roll=null;a.bonds.forEach(b=>b.score=a.stats.CHA);return a}
function setProf(a,p){if(a.prof!==p.id)a.picks={};a.prof=p.id}
// lasting injuries (Combat, Lasting injuries; spec 006 part B): skill penalties never push a skill below its base,
// and Chronic pain takes 2 off max HP
const injOf=a=>(Array.isArray(a.inj)?a.inj:[]).map(x=>window.BLS.INJURIES[x&&x.k]).filter(Boolean);
const derived=a=>{const s=a.stats,hp=injOf(a).reduce((t,I)=>t+(I.hp||0),0);return{HP:Math.max(1,Math.ceil((s.STR+s.CON)/2)+hp),WP:s.POW,SAN:s.POW*5,BP:s.POW*4}};
// case gains (spec 007, end-of-case improvement) add a.grow[skill]; nothing goes above 99%
// bonus picks add +20% each, but a pick that would pass 80% stops at 80% (set Nov 23, after the demo playtest)
const baseVal=(a,k)=>{const p=profOf(a);return Math.max(SKILLS[k],(p&&p.skills[k])||0)};
const pickedVal=(a,k)=>{const b=baseVal(a,k),n=(a.picks||{})[k]||0;return n?Math.max(b,Math.min(80,b+20*n)):b};
function skillVal(a,k){if(!(k in SKILLS))return 0;const p=profOf(a);const v=Math.min(99,pickedVal(a,k)+(+((a.grow||{})[k])||0));
 const pen=injOf(a).reduce((t,I)=>t+((I.pen||{})[k]||0),0);return pen?Math.max(SKILLS[k],v+pen):v}
const picksUsed=a=>Object.values(a.picks).reduce((x,y)=>x+y,0);
const buyLeft=a=>72-STATS.reduce((t,k)=>t+a.stats[k],0);
const feature=(k,v)=>v<=5?FEAT[k][0]:v>=16?FEAT[k][1]:'';
const surname=a=>((a.name||'').trim().split(/\s+/).pop()||'Agent').toUpperCase();
const mainOf=a=>a.motives[a.main]||a.motives[0]||'';
const buildOf=a=>(a&&a.look&&a.look.build)==='slim'?'slim':'broad';
const cyc3=(x,d)=>PRONOUNS[(PRONOUNS.indexOf(proOf(x))+d+3)%3];

// Save keys start with bl. on Release and dev.bl. on Dev (engine/studio.js), so testing never touches the
// stable saves. Outside the site (the Intake page, the checks) there is no Dev build, so it stays bl.
const BLP=window.Studio?Studio.savePrefix('bl.'):'bl.',K=k=>BLP+k;
// A save that doesn't fit (the phone's storage is full) keeps what was saved before and says so (bug sweep, Dec 2, 2026)
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){storeFull();return false}}};
let fullAt=0;function storeFull(){const n=Date.now();if(n-fullAt<4000)return;fullAt=n;try{toast(BLS.STORAGE_FULL||'STORAGE FULL: NOT SAVED')}catch(e){}}

// ---------- SAVE VERSIONS ----------
// bl.version holds the save version. On load, every upgrade step above the stored version runs
// in order, bringing old saves forward before anything reads them. Before upgrading, the old
// saves are copied to bl.backup. Rules: never change an old step; a new save shape gets a new
// step and SAVE_V goes up by one. Saves from before numbering count as version 0.
const SAVE_V=16;
const fillAgent=a=>{if(!a||typeof a!=='object'||Array.isArray(a))return null;const d=newAgent();
  const o=Object.assign(d,a);o.look=Object.assign(newAgent().look,a.look||{});o.stats=Object.assign(newAgent().stats,a.stats||{});
  if(!o.picks||typeof o.picks!=='object')o.picks={};if(!Array.isArray(o.bonds))o.bonds=[];if(!Array.isArray(o.motives))o.motives=[];return o};
// Step 2 (Nov 21, Demo 1 agent creator): old professions, the 40 skills, up to 4 Bonds and free-text motivations
// move to the new rules. Name, face and stats stay; each agent takes the nearest new profession.
const OLDPROF={fed:'investigator',doc:'medic',sci:'scientist',ops:'shooter',occ:'occultist',hack:'hacker',cop:'bodyguard',medic:'cmedic',ranger:'ranger',priest:'therapist',mail:'reporter',mort:'funeral',jan:'exterminator',truck:'talker'};
const OLDSKILL={'Firearms':'Firearms','Heavy Weapons':'Firearms','Military Science':'Firearms','Melee Weapons':'Melee','Unarmed Combat':'Melee','Dodge':'Dodge','Search':'Search','Alertness':'Search','Forensics':'Forensics','Criminology':'Forensics','Occult':'Occult','History':'History','Anthropology':'History','Archeology':'History','Foreign Language':'History','Science':'Science','HUMINT':'Empathy','Psychotherapy':'Empathy','Persuade':'Persuade','Bureaucracy':'Bureaucracy','Law':'Bureaucracy','Accounting':'Bureaucracy','Athletics':'Athletics','Swim':'Athletics','Stealth':'Stealth','Disguise':'Stealth','Survival':'Survival','Navigate':'Survival','First Aid':'First Aid','Medicine':'Medicine','Surgery':'Medicine','Pharmacy':'Medicine','Computer Science':'Computers','SIGINT':'Computers','Craft':'Craft','Demolitions':'Craft'};
const OLDREL={Spouse:'Partner',Partner:'Partner',Child:'Kid',Parent:'Parent',Sibling:'Sibling','Best friend':'Friend',Ex:'Ex','Old partner':'Coworker',Mentor:'Mentor',Neighbor:'Friend',Roommate:'Friend',Bandmate:'Friend',Therapist:'Mentor',Coworker:'Coworker',Sponsor:'Mentor'};
const OLDMOT={'Protect my kid':'Family','Make it to retirement':'Money','Find out what happened to my brother':'Find the truth','Prove I\'m not crazy':'Find the truth','Finish my novel':'Curiosity','See the Grand Canyon':'Curiosity','Win the county chili cook-off':'Curiosity','Keep the dog alive':'Protect the innocent','Make Mom proud':'Family','Learn the truth':'Find the truth','Never be afraid again':'Redemption','Get even':'Revenge','Fix what I broke':'Redemption','Be somebody\'s hero':'Protect the innocent','Pay off the house':'Money','Stay sober':'Redemption'};
function convertAgent(o){
  if(!o||typeof o!=='object'||Array.isArray(o))return o;
  const a=Object.assign({},o);delete a.spec;
  a.prof=OLDPROF[o.prof]||(PROFS.some(p=>p.id===o.prof)?o.prof:'investigator');
  const folded={};for(const [k,n] of Object.entries(o.picks||{})){const nk=OLDSKILL[k];if(nk)folded[nk]=(folded[nk]||0)+(+n||0)}
  a.picks={};let left=8;  // picks in cut skills (Drive, Art...) or over the 80% cap are dropped
  for(const [k,n] of Object.entries(folded))for(let i=0;i<n&&left>0;i++)if(skillVal(a,k)+20<=80){a.picks[k]=(a.picks[k]||0)+1;left--}
  const cha=(o.stats&&+o.stats.CHA)||10;
  a.bonds=(Array.isArray(o.bonds)?o.bonds:[]).filter(b=>b&&typeof b==='object').slice(0,2).map(b=>({name:String(b.name||'').trim()||pick(FIRST),rel:OLDREL[b.rel]||(RELS.includes(b.rel)?b.rel:'Friend'),score:cha}));
  while(a.bonds.length<2)a.bonds.push({name:pick(FIRST),rel:a.bonds.length?'Friend':'Partner',score:cha});
  const m=[];(Array.isArray(o.motives)?o.motives:[]).forEach(x=>{const k=MOTIVES.includes(x)?x:OLDMOT[x];if(k&&!m.includes(k))m.push(k)});
  for(const k of ['Duty','Curiosity'])if(m.length<2&&!m.includes(k))m.push(k);
  a.motives=m.slice(0,2);a.main=0;
  a.look=Object.assign({eyeC:0},o.look||{});
  if(typeof a.backstory!=='string')a.backstory='';
  if(!a.code)a.code=genCode();
  return a}
const UPGRADES={
  // 0 → 1 (Nov 21): first numbered version. Drops the retired sound key, fills any missing agent
  // fields with creator defaults, and sets aside a checkpoint that can't be read.
  1(){
    try{localStorage.removeItem(K('sound'))}catch(e){}
    const r=store.get(K('roster'),[]);store.set(K('roster'),(Array.isArray(r)?r:[]).map(fillAgent).filter(Boolean));
    const d=store.get(K('draft'),null);if(d!==null){const f=fillAgent(d);f?store.set(K('draft'),f):localStorage.removeItem(K('draft'))}
    let g=store.get(K('game'),null);
    if(g!==null){try{const o=typeof g==='string'?JSON.parse(g):g;if(!o||!o.map||!Array.isArray(o.party)||!o.party.length)throw 0;
        o.party.forEach(m=>{m.a=fillAgent(m.a)||newAgent()});store.set(K('game'),JSON.stringify(o))}
      catch(e){localStorage.setItem(K('broken'),localStorage.getItem(K('game')));localStorage.removeItem(K('game'))}}
  },
  // 1 → 2 (Nov 21): the new creator. Agents move to the new professions, skills, Bonds and motivations
  // (convertAgent above). bl.draft now holds the team in progress: {team, a, edit, tweak}.
  2(){
    const r=store.get(K('roster'),[]);store.set(K('roster'),(Array.isArray(r)?r:[]).map(convertAgent).filter(Boolean));
    const d=store.get(K('draft'),null);
    if(d!==null)store.set(K('draft'),d&&typeof d==='object'&&'prof' in d?{team:null,a:convertAgent(d),edit:null,tweak:false}:null);
    const g=store.get(K('game'),null);
    if(g!==null){try{const o=JSON.parse(g);o.party.forEach(m=>{m.a=convertAgent(m.a)});store.set(K('game'),JSON.stringify(o))}
      catch(e){localStorage.setItem(K('broken'),localStorage.getItem(K('game')));localStorage.removeItem(K('game'))}}
  },
  // 2 → 3 (Nov 21, spec 002 party menu): the checkpoint (bl.game) remembers who leads, as a seat index into its
  // party. Saves from before had no lead, so seat 1 leads, exactly as before. (The party stays in bl.game for now
  // rather than moving to bl.party; see the changelog.)
  3(){
    const g=store.get(K('game'),null);
    if(g!==null){try{const o=JSON.parse(g);if(!o||!Array.isArray(o.party)||!o.party.length)throw 0;
        if(!(Number.isInteger(o.lead)&&o.lead>=0&&o.lead<o.party.length))o.lead=0;store.set(K('game'),JSON.stringify(o))}
      catch(e){localStorage.setItem(K('broken'),localStorage.getItem(K('game')));localStorage.removeItem(K('game'))}}
  },
  // 3 → 4 (Nov 21, spec 004 case board): the season save, bl.season. Every older save gets a fresh Season 1 with
  // Still Harvest open (the only case before this version). A checkpoint in progress keeps working and is marked
  // as a Still Harvest checkpoint, so finishing it closes the right card.
  4(){
    if(store.get(K('season'),null)===null)store.set(K('season'),{season:1,cases:{'still-harvest':{file:1,state:'open',ending:null}},closed:0,overstep:0});
    const g=store.get(K('game'),null);
    if(g!==null){try{const o=JSON.parse(g);if(!o||!Array.isArray(o.party)||!o.party.length)throw 0;
        if(!o.case)o.case='still-harvest';store.set(K('game'),JSON.stringify(o))}
      catch(e){localStorage.setItem(K('broken'),localStorage.getItem(K('game')));localStorage.removeItem(K('game'))}}
  },
  // 4 → 5 (Nov 22, spec 006 Demo 5 part A, field rules): each agent carries their own kit and items, and the party
  // shares a backpack. The old shared item pack in the checkpoint becomes backpack items (in its new field state, fs);
  // the old disorder names become the Bible's six (as [{k, s}]); bl.party (the backpack between cases) and
  // bl.settings (Fast battles) are added. Agents get their kit (handgun, kit weapon, kit item) when play next reads them.
  5(){
    const OLDDIS={'Jumpy':'ptsd','Night terrors':'sleep','Counting compulsion':'paranoia','Hypervigilance':'paranoia','Hollow stare':'depression','Can\'t stop smiling':'phobia'};
    const OLDITEM={aid:'firstaid',coffee:'coffee',flare:'roadflare',bell:'bell',salts:'salts',tape:'bandage',spray:'bearspray'};
    const dis=x=>Array.isArray(x)?x:x&&OLDDIS[x]?[OLDDIS[x]==='phobia'?{k:'phobia',s:'the dark'}:{k:OLDDIS[x]}]:[];
    const fixA=a=>{if(a&&typeof a==='object'&&a.cur&&typeof a.cur==='object')a.cur.dis=dis(a.cur.dis);return a};
    const r=store.get(K('roster'),[]);store.set(K('roster'),(Array.isArray(r)?r:[]).map(fixA));
    const g=store.get(K('game'),null);
    if(g!==null){try{const o=JSON.parse(g);if(!o||!Array.isArray(o.party)||!o.party.length)throw 0;
        const pack=[];Object.entries(o.items||{}).forEach(([k,n])=>{const nk=OLDITEM[k];for(let i=0;i<(+n||0)&&nk;i++)pack.push({k:nk,u:1})});
        if(!o.fs)o.fs={pack};delete o.items;
        o.party.forEach(m=>{m.dis=dis(m.dis);fixA(m.a);m.st=Array.isArray(m.st)?m.st:[]});store.set(K('game'),JSON.stringify(o))}
      catch(e){localStorage.setItem(K('broken'),localStorage.getItem(K('game')));localStorage.removeItem(K('game'))}}
    if(store.get(K('party'),null)===null)store.set(K('party'),{pack:[]});
    if(store.get(K('settings'),null)===null)store.set(K('settings'),{fast:false});
  },
  // 5 → 6 (Nov 22, spec 006 Demo 5 part B, combat): agents carry their lasting injuries (a.inj: [{k, tier, left, perm}]).
  // Every agent on the roster, in the memorial and in a paused case starts with none.
  6(){
    const fixA=a=>{if(a&&typeof a==='object'&&!Array.isArray(a.inj))a.inj=[];return a};
    const r=store.get(K('roster'),[]);if(Array.isArray(r))store.set(K('roster'),r.map(fixA));
    const mem=store.get(K('memorial'),null);if(Array.isArray(mem))store.set(K('memorial'),mem.map(x=>{if(x&&x.a)fixA(x.a);return x}));
    const g=store.get(K('game'),null);
    if(g!==null){try{const o=JSON.parse(g);if(!o||!Array.isArray(o.party)||!o.party.length)throw 0;
        o.party.forEach(m=>{if(m&&m.a)fixA(m.a)});store.set(K('game'),JSON.stringify(o))}
      catch(e){localStorage.setItem(K('broken'),localStorage.getItem(K('game')));localStorage.removeItem(K('game'))}}
  },
  // 6 → 7 (Nov 22, spec 006 Demo 5 part C, the story): Still Harvest is rewritten, so a game paused in the old story
  // can't land in the new story's middle. Its checkpoint is marked to restart the case from the briefing with the same
  // team (SAN, disorders, injuries, gear and the backpack kept), with one line saying the case was rewritten.
  // The roster, the season and everything else stay as they are. Case flags, choices and the ending label are new
  // checkpoint and season fields that older saves simply don't have yet.
  7(){
    const g=store.get(K('game'),null);
    if(g!==null){try{const o=JSON.parse(g);if(!o||!Array.isArray(o.party)||!o.party.length)throw 0;
        if((o.case||'still-harvest')==='still-harvest'){o.case='still-harvest';o.rewrite=true}store.set(K('game'),JSON.stringify(o))}
      catch(e){localStorage.setItem(K('broken'),localStorage.getItem(K('game')));localStorage.removeItem(K('game'))}}
  },
  // 7 → 8 (Nov 22, spec 007 Demo 6, the debrief): the season keeps a list of evidence hidden from Big Hat
  // (bl.season.hidden: [{k, case, who}]); every agent counts the cases they closed (a.cases; agents who already closed
  // Still Harvest count 1); a memorial entry is finished at its case's debrief (done, season, cases). Entries from a
  // case that's already over are marked finished; one from the case still paused in bl.game waits for its debrief.
  // A paused checkpoint finishes into the new debrief, so it needs nothing here.
  8(){
    const s=store.get(K('season'),null);if(s&&typeof s==='object'&&!Array.isArray(s)&&!Array.isArray(s.hidden)){s.hidden=[];store.set(K('season'),s)}
    const fixA=a=>{if(a&&typeof a==='object'&&!Number.isInteger(a.cases))a.cases=a.cur&&a.cur.ch1?1:0;return a};
    const r=store.get(K('roster'),[]);if(Array.isArray(r))store.set(K('roster'),r.map(fixA));
    let paused=null;const g=store.get(K('game'),null);
    if(g!==null){try{const o=JSON.parse(g);if(!o||!Array.isArray(o.party)||!o.party.length)throw 0;paused=o.case||null;
        o.party.forEach(m=>{if(m&&m.a)fixA(m.a)});store.set(K('game'),JSON.stringify(o))}
      catch(e){localStorage.setItem(K('broken'),localStorage.getItem(K('game')));localStorage.removeItem(K('game'))}}
    const mem=store.get(K('memorial'),null);
    if(Array.isArray(mem))store.set(K('memorial'),mem.map(x=>{if(!x||typeof x!=='object')return x;if(x.a)fixA(x.a);
      if(!x.done&&x.case!==paused){x.done=true;if(!Number.isInteger(x.season))x.season=(s&&s.season)|0||1;if(!Number.isInteger(x.cases))x.cases=x.a&&Number.isInteger(x.a.cases)?x.a.cases:0}return x}));
  },
  // 8 → 9 (Nov 22, spec 008 the home phase): every agent counts the cases they survived this season (a.sc), for
  // personal arc beats: the cases closed this season that they were in, where the save knows it, otherwise 0. Nobody is
  // owed a past beat. Arc progress, perks, Therapy counts, Sabbatical, the requisition and Withdrawal flags and Bond
  // faces are new agent fields that start empty. bl.party gains the party's seats once a case closes.
  9(){
    const s=store.get(K('season'),null),shut=!!(s&&s.cases&&Object.values(s.cases).some(c=>c&&c.state==='closed'));
    const fixA=a=>{if(a&&typeof a==='object'&&!Number.isInteger(a.sc))a.sc=shut&&a.cur&&a.cur.ch1?1:0;return a};
    const r=store.get(K('roster'),[]);if(Array.isArray(r))store.set(K('roster'),r.map(fixA));
    const g=store.get(K('game'),null);
    if(g!==null){try{const o=JSON.parse(g);if(!o||!Array.isArray(o.party)||!o.party.length)throw 0;
        o.party.forEach(m=>{if(m&&m.a)fixA(m.a)});store.set(K('game'),JSON.stringify(o))}
      catch(e){localStorage.setItem(K('broken'),localStorage.getItem(K('game')));localStorage.removeItem(K('game'))}}
  },
  // 9 → 10 (Nov 22, spec 009 the season): bl.season gains agency (agency cases unlocked, and whether each unlock scene
  // played), ended, past (one line per finished season), carried (open cases carried from the last season) and slots
  // (which case sits in each of the board's six spots). Every case it already has keeps its state; the spots fill from
  // the season's queue the next time the board opens.
  10(){
    const s=store.get(K('season'),null);if(!s||typeof s!=='object'||Array.isArray(s))return;
    if(!Array.isArray(s.agency))s.agency=[];if(typeof s.ended!=='boolean')s.ended=false;if(!Array.isArray(s.past))s.past=[];if(!Array.isArray(s.carried))s.carried=[];
    if(!Array.isArray(s.slots))s.slots=[null,null,null,null,null,null];
    store.set(K('season'),s);
  },
  // 10 → 11 (Nov 22, spec 013 Big Hat's briefing): each case on bl.season.cases may hold intel, the ids of the two
  // topics asked at its briefing. A case saved before has none, so it plays as if no questions were asked.
  11(){
    const s=store.get(K('season'),null);if(!s||typeof s!=='object'||Array.isArray(s)||!s.cases||typeof s.cases!=='object')return;
    Object.values(s.cases).forEach(e=>{if(e&&typeof e==='object'&&!Array.isArray(e.intel))e.intel=[]});
    store.set(K('season'),s);
  },
  // 11 → 12 (Nov 23, demo playtest: Pronouns and body): every agent gets pronouns (a.pro) and a body build
  // (a.look.build), and every Bond gets pronouns (b.pro). Old agents and Bonds open as "they"; old agents take the broad
  // build, which is the body every agent was drawn with before, so nobody changes shape. Names and code names stay.
  // On the roster, the team in progress (bl.draft), a paused case (bl.game) and the memorial.
  12(){
    const fixA=a=>{if(!a||typeof a!=='object'||Array.isArray(a))return a;if(!PRONOUNS.includes(a.pro))a.pro='they';
      if(a.look&&typeof a.look==='object'&&!BUILDS.includes(a.look.build))a.look.build='broad';
      (Array.isArray(a.bonds)?a.bonds:[]).forEach(b=>{if(b&&typeof b==='object'&&!PRONOUNS.includes(b.pro))b.pro='they'});return a};
    const r=store.get(K('roster'),[]);if(Array.isArray(r))store.set(K('roster'),r.map(fixA));
    const mem=store.get(K('memorial'),null);if(Array.isArray(mem))store.set(K('memorial'),mem.map(x=>{if(x&&x.a)fixA(x.a);return x}));
    const d=store.get(K('draft'),null);
    if(d&&typeof d==='object'&&!Array.isArray(d)){fixA(d.a);if(d.team&&Array.isArray(d.team.seats))d.team.seats.forEach(fixA);store.set(K('draft'),d)}
    const g=store.get(K('game'),null);
    if(g!==null){try{const o=JSON.parse(g);if(!o||!Array.isArray(o.party)||!o.party.length)throw 0;
        o.party.forEach(m=>{if(m&&m.a)fixA(m.a)});store.set(K('game'),JSON.stringify(o))}
      catch(e){localStorage.setItem(K('broken'),localStorage.getItem(K('game')));localStorage.removeItem(K('game'))}}
  },
  // 12 → 13 (Nov 23, spec 008 part C, enough home scenes for a season): the home scenes already played move from the
  // home checkpoint (bl.game's db.home.seen, kept for one home phase) to bl.season.played, kept for the season. Back to
  // Nature's list (and each party agent's own a.nat) becomes the party's; Use's becomes each party agent's own. Scene
  // numbers stay valid: the new scenes were added after the old ones. A save with no season keeps none.
  13(){
    const s=store.get(K('season'),null),g=store.get(K('game'),null);let seen=null,party=[];
    if(g!==null){try{const o=JSON.parse(g);if(o&&typeof o==='object'){party=Array.isArray(o.party)?o.party:[];
        const H=o.db&&o.db.home;if(H&&typeof H==='object'&&H.seen){seen=H.seen;delete H.seen;store.set(K('game'),JSON.stringify(o))}}}
      catch(e){}}  // an unreadable checkpoint is set aside by the game itself, as before
    if(!s||typeof s!=='object'||Array.isArray(s))return;
    const P=s.played&&typeof s.played==='object'&&!Array.isArray(s.played)?s.played:{};
    const nums=x=>(Array.isArray(x)?x:[]).filter(i=>Number.isInteger(i)&&i>=0);
    const nat=[...new Set([...nums(P.nature),...nums(seen&&seen.nature),...party.flatMap(m=>nums(m&&m.a&&m.a.nat))])];if(nat.length)P.nature=nat;
    const use=nums(seen&&seen.use);if(use.length)party.forEach(m=>{const a=m&&m.a;if(a)P['use|'+String(a.id||a.name||'?')]=use.slice()});
    s.played=P;if(!s.playedNow||typeof s.playedNow!=='object'||Array.isArray(s.playedNow))s.playedNow={};
    store.set(K('season'),s);
  },
  // 13 → 14 (Dec 2, 2026, spec 024, the seasonal case board): each closed case remembers the board spot its card hung
  // in (cases[id].spot, 0 to 5 or 'agency'), so its keepsake goes back there. A case closed before this gets a spot from
  // the order it closed in, spread across spots 0 to 5 (or its spot still on the board, if its card hadn't slid off
  // yet), so an old board fills in the same way every time. Agency cases (ids lantern-nn, and the Dev test season's test-ln) go to 'agency'.
  14(){
    const s=store.get(K('season'),null);
    if(!s||typeof s!=='object'||Array.isArray(s)||!s.cases||typeof s.cases!=='object'||Array.isArray(s.cases))return;
    const slots=Array.isArray(s.slots)?s.slots:[];let n=0;
    Object.entries(s.cases).filter(([id,e])=>e&&typeof e==='object'&&e.state==='closed').sort((a,b)=>(a[1].at|0)-(b[1].at|0)).forEach(([id,e])=>{
      if(/^(lantern-\d+|test-l\d+)$/.test(id)){if(e.spot===undefined)e.spot='agency';return}
      if(e.spot===undefined){const j=slots.indexOf(id);e.spot=j>=0?j:n%6}n++});
    store.set(K('season'),s);
  },
  // 14 → 15 (Dec 2, 2026, spec 025, case marks): the season keeps the marks its closed cases left (bl.season.marks,
  // [{id, by}]). Older seasons had none, so they start with an empty list.
  15(){
    const s=store.get(K('season'),null);
    if(!s||typeof s!=='object'||Array.isArray(s))return;
    if(!Array.isArray(s.marks))s.marks=[];
    store.set(K('season'),s);
  },
  // 15 → 16 (Dec 2, 2026, spec 026, reality shift tools): the case checkpoint keeps its shifts (bl.game's fs.shift: each
  // shifted map's state, loops' laps, scenes played early, the way back through wrong doors). Older checkpoints had none.
  16(){
    const g=store.get(K('game'),null);if(g===null)return;
    try{const o=JSON.parse(g);if(!o||typeof o!=='object'||!o.fs||typeof o.fs!=='object')return;  // a checkpoint with no field state yet gets its shifts when it opens
      if(!o.fs.shift||typeof o.fs.shift!=='object')o.fs.shift={maps:{},loops:{},early:{},back:{}};store.set(K('game'),JSON.stringify(o))}
    catch(e){}  // an unreadable checkpoint is set aside by the game itself, as before
  }
};
function upgradeSaves(){
  try{
    const keys=Object.keys(localStorage).filter(k=>k.startsWith(K(''))&&k!==K('backup')&&k!==K('version'));
    let v=+(localStorage.getItem(K('version'))||0);
    if(!keys.length){localStorage.setItem(K('version'),SAVE_V);return}  // fresh phone: nothing to upgrade
    if(v>=SAVE_V)return;  // up to date (or saved by a newer build: leave it alone)
    const old=store.get(K('backup'),null);  // a retry after a failed upgrade keeps the first, untouched copy
    // a backup that won't fit (storage full) is skipped, but the upgrade still runs, so the game never plays old-shaped saves
    if(!old||old.from!==v)try{localStorage.setItem(K('backup'),JSON.stringify({from:v,at:new Date().toISOString(),keys:Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)]))}));}catch(e){console.warn('No room for bl.backup',e)}
    for(v=v+1;v<=SAVE_V;v++){UPGRADES[v]();localStorage.setItem(K('version'),v)}
  }catch(e){console.warn('Save upgrade stopped:',e)}
}
upgradeSaves();
// A checkpoint that can't be read at all is set aside in bl.broken, not dropped, at any save version (bug sweep, Dec 2, 2026)
(function setAsideBroken(){const raw=localStorage.getItem(K('game'));if(raw==null)return;
 try{const s=JSON.parse(raw);if(s===null||typeof s==='object'||(typeof s==='string'&&JSON.parse(s)))return}catch(e){}
 try{localStorage.setItem(K('broken'),raw);localStorage.removeItem(K('game'))}catch(e){}})();
const D=(()=>{const d=store.get(K('draft'),null);return d&&typeof d==='object'&&!Array.isArray(d)?d:{}})();
const okAgent=a=>a&&typeof a==='object'&&!Array.isArray(a)&&a.stats&&a.look?a:null;
const okTeam=t=>t&&Array.isArray(t.seats)&&t.seats.length===3?t:null;
// team: {tpl, seats:[agent|null x3], state:['kept'|'tweaked'|'rebuilt'|'built'|'roster'|null], opt:[cursor per seat]}
// edit: the seat being built or tweaked (S.a is a working copy until Done). view: a roster file opened read-only.
const S={step:'title',sel:{},a:okAgent(D.a)||newAgent(),team:okTeam(D.team),edit:D.edit??null,tweak:!!D.tweak,view:false,seatPick:null,
  roster:store.get(K('roster'),[]),san:99,swap:null,clearArm:false,leaveArm:false,saved:false};
if(!Array.isArray(S.roster))S.roster=[];
const saveDraft=()=>store.set(K('draft'),{team:S.team,a:S.a,edit:S.edit,tweak:S.tweak});

// ---------- PIXEL PORTRAIT: 32 × 32 Storybook face (Art: Storybook; approved creator mockup, Nov 21) ----------
function shade(hex,amt){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(v+amt)));return'#'+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,'0')).join('')}
function mix(a,b,t){const p=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];const x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function outfit32(px,o,oc,od,ol,sk){
  const W='#ece8de';
  if(o==='suit'){px(12,27,2,5,od);px(18,27,2,5,od);px(13,26,6,1,W);px(14,27,4,1,W);px(15,28,2,1,W);px(15,28,2,4,'#8c2f39')}
  else if(o==='labcoat'){px(4,29,24,3,'#e6e6ea');px(8,27,16,2,'#e6e6ea');px(21,28,7,4,'#c4c4cc');px(13,27,6,5,oc);px(12,27,1,5,'#b8b8c4');px(19,27,1,5,'#b8b8c4');px(22,29,1,2,'#2d6ad1')}
  else if(o==='scrubs'){px(14,27,4,1,sk);px(15,28,2,1,sk);px(20,29,3,1,od)}
  else if(o==='tactical'){px(9,27,2,5,'#1d1d1f');px(21,27,2,5,'#1d1d1f');px(12,29,3,2,ol);px(17,29,3,2,ol)}
  else if(o==='cardigan'){px(14,27,4,5,'#e8dcc0');px(13,28,1,1,'#ddd');px(13,30,1,1,'#ddd')}
  else if(o==='hoodie'){px(8,25,16,2,od);px(13,28,1,3,'#ddd');px(18,28,1,3,'#ddd')}
  else if(o==='uniform'){px(13,26,6,1,od);px(20,29,2,2,'#f2c94c');px(9,29,3,1,od)}
  else if(o==='clerical'){px(15,26,2,1,'#f4f4f4')}
  else if(o==='ranger'){px(13,26,6,1,od);px(20,29,2,2,'#f2c94c');px(9,29,2,2,'#3e5c3a')}
  else if(o==='mail'){for(let i=0;i<6;i++)px(8+i*2,26+i,2,1,'#5a3e2b')}
  else if(o==='janitor'){px(10,28,12,4,'#3b5b8a');px(11,27,2,1,'#3b5b8a');px(19,27,2,1,'#3b5b8a');px(14,29,3,1,'#f2c94c')}
  else if(o==='apron'){px(10,27,12,5,'#f4f1e8');px(10,27,12,1,'#e86a92')}
}
// Face parts added for Bonds (spec 008 part B): look.age 'old' adds lines around the eyes and mouth (Parents and
// Mentors; their grey or white hair is a hair color), 'kid' draws the smaller kid face (drawKid32). Accessory 9 is
// reading glasses, half-moons low on the nose. look.outfit puts a Bond in plain clothes instead of the agent's uniform.
function drawPortrait(cv,a,scale,blink){
  const p=profOf(a)||PROFS[0],L=Object.assign({eyeC:0},a.look),ctx=cv.getContext('2d');cv.width=32*scale;cv.height=32*scale;
  ctx.imageSmoothingEnabled=false;ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,32,32);
  const px=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  if(L.age==='kid')return drawKid32(px,L,p,blink);
  const OL='#120e18',sk=SKIN[L.skin]||SKIN[1],sd=shade(sk,-30),sl=shade(sk,16),hc=HAIRC[L.hairC]||HAIRC[1],hd=shade(hc,-26),hl=shade(hc,30),H=L.hair;
  let oc=L.outfitC>=0?OUTC[L.outfitC]:OUTC[p.color];if(p.outfit==='clerical'&&L.outfitC<0)oc='#1d1b22';
  const od=shade(oc,-24),ol=shade(oc,26),old=L.age==='old';
  px(0,0,32,32,'#2a2030');
  // hair that falls behind the head
  if(H===1){px(4,5,24,22,OL);px(5,6,5,20,hc);px(22,6,5,20,hd);px(10,6,12,6,hc)}
  if(H===6){px(4,3,24,17,OL);px(5,4,22,15,hc);px(6,5,2,2,hl);px(23,9,2,2,hd);px(5,12,2,2,hd);px(24,15,2,2,hd)}
  // shoulders, neck, outfit
  px(3,28,26,4,OL);px(7,26,18,2,OL);px(4,29,24,3,oc);px(8,27,16,2,oc);px(21,28,7,4,od);px(5,29,3,1,ol);
  px(12,22,8,5,sd);px(13,26,6,1,shade(sk,-45));
  outfit32(px,L.outfit||p.outfit,oc,od,ol,sk);
  // head and ears
  px(7,7,18,17,OL);px(8,8,16,15,sk);px(9,23,14,1,sk);px(21,9,3,14,sd);px(8,10,1,11,sl);
  px(5,14,1,4,OL);px(26,14,1,4,OL);px(6,14,2,4,sk);px(24,14,2,4,sd);
  // hair in front
  const top=()=>{px(7,3,18,7,OL);px(8,4,16,5,hc);px(8,8,7,3,hc);px(17,8,6,1,hc);px(7,6,2,8,hc);px(23,6,2,6,hd);px(10,5,7,1,hl)};
  if(H===0)top();
  else if(H===1){top();px(7,8,2,15,hc);px(23,8,2,15,hd)}
  else if(H===2){px(7,5,18,4,OL);px(8,6,16,3,hd);px(8,8,16,1,shade(hc,-8));px(10,6,5,1,hc)}
  else if(H===3){px(11,9,5,1,sl);px(10,10,2,1,sl)}
  else if(H===4){top();px(11,0,10,4,OL);px(12,1,8,3,hc);px(13,1,3,1,hl)}
  else if(H===5){px(13,0,6,10,OL);px(14,1,4,9,hc);px(14,1,1,7,hl)}
  else if(H===6){px(7,8,3,3,hc);px(22,8,3,3,hd);px(10,8,4,2,hc);px(16,8,5,2,hc);px(13,7,2,1,hl)}
  // eyes: whites, colored iris, glint (Storybook); 0 Bright, 1 Wide, 2 Tired
  const e=L.eyes,ey=e===1?13:e===2?15:14,eh=e===1?4:e===2?2:3,ir=IRIS[L.eyeC]||IRIS[0],by=e===1?11:12;
  px(10,by,4,1,H===3?sd:hd);px(18,by,4,1,H===3?sd:hd);
  if(blink){px(10,15,4,1,OL);px(18,15,4,1,OL)}
  else{for(const x of[10,18]){px(x,ey-1,4,1,OL);px(x,ey,4,eh,'#f4ecd8');px(x+1,ey,2,eh,ir);px(x+1,ey+eh-1,2,1,shade(ir,-40));px(x+1,ey,1,1,'#ffffff')}
    if(e===1){px(9,ey-1,1,1,OL);px(22,ey-1,1,1,OL)}
    if(e===2){px(10,17,4,1,sd);px(18,17,4,1,sd)}}
  // nose, rosy cheeks, open smile
  const cheek=mix(sk,'#e0606a',.45),lip='#5a1e1a';
  px(15,17,2,2,sd);px(9,19,2,1,cheek);px(21,19,2,1,cheek);
  // older faces: crow's feet, bags under the eyes, the lines from nose to mouth, a forehead crease where hair allows
  if(old){const ln=shade(sk,-38);px(8,ey,1,1,ln);px(8,ey+2,1,1,ln);px(23,ey,1,1,ln);px(23,ey+2,1,1,ln);
    if(!blink){px(11,ey+eh+1,2,1,sd);px(19,ey+eh+1,2,1,sd)}px(11,18,1,2,ln);px(20,18,1,2,ln);if(H===2||H===3||H===5){px(12,9,8,1,ln);px(13,11,6,1,sd)}}
  const A=L.acc;
  if(A===3){px(8,17,16,6,hc);px(9,23,14,1,hc);px(8,15,2,2,hc);px(22,15,2,2,hd);px(12,19,8,1,hd);px(15,17,2,2,sd)}
  px(13,20,6,1,lip);px(12,19,1,1,lip);px(19,19,1,1,lip);px(14,21,4,1,A===3?lip:'#8a3a2e');
  // extras: 1 glasses, 2 shades, 3 beard (above), 4 scar, 5 earpiece, 6 eyepatch, 7 freckles, 8 earring
  if(A===1){for(const x of[9,17]){px(x,ey-1,6,1,OL);px(x,ey+eh,6,1,OL);px(x,ey-1,1,eh+2,OL);px(x+5,ey-1,1,eh+2,OL)}px(15,ey,2,1,OL)}
  else if(A===2){px(9,13,14,4,OL);px(10,14,4,2,'#2a3550');px(18,14,4,2,'#2a3550');px(10,14,1,1,'#7a88b0');px(18,14,1,1,'#7a88b0')}
  else if(A===4){const sc=mix(sk,'#8a3040',.55);px(19,17,1,1,sc);px(20,18,1,1,sc);px(21,19,1,1,sc);px(22,20,1,1,sc)}
  else if(A===5){px(25,13,2,3,'#6d737a');px(26,16,1,8,'#9aa0a6')}
  else if(A===6){px(8,11,16,1,OL);px(18,13,5,5,OL);px(19,14,3,3,'#2a2030')}
  else if(A===7){const fr=shade(sk,-42);for(const [x,y] of[[9,17],[11,18],[13,17],[18,17],[20,18],[22,17],[14,19],[17,19]])px(x,y,1,1,fr)}
  else if(A===8){px(6,18,1,2,'#d6a43a')}
  else if(A===9){const g='#d6a43a';for(const x of[9,17]){px(x,ey+1,6,1,g);px(x,ey+eh+1,6,1,g);px(x,ey+1,1,eh+1,g);px(x+5,ey+1,1,eh+1,g)}px(15,ey+2,2,1,g);px(7,ey+1,2,1,g);px(23,ey+1,2,1,g)}
  if(L.build==='slim')slim32(cv,scale);
}
// the slim build (Agent creator, Pronouns and body; Nov 23): the shoulders under the face come in 3 px on each side.
// Broad is the body as first drawn. The middle of the chest (collars, ties, straps) stays as drawn; the outer
// shoulder strips move in over the columns they cover.
function slim32(cv,scale){
  const ctx=cv.getContext('2d'),t=document.createElement('canvas');t.width=cv.width;t.height=cv.height;t.getContext('2d').drawImage(cv,0,0);
  ctx.setTransform(1,0,0,1,0,0);const S=scale,y=26*S,h=6*S;
  ctx.drawImage(t,0,y,5*S,h,3*S,y,5*S,h);ctx.drawImage(t,27*S,y,5*S,h,24*S,y,5*S,h);
  ctx.fillStyle='#2a2030';ctx.fillRect(0,y,3*S,h);ctx.fillRect(29*S,y,3*S,h);ctx.setTransform(S,0,0,S,0,0)}
// the kid face (spec 008 part B): a smaller, rounder head set lower, big eyes, narrow shoulders, a plain tee.
// Takes the same look parts as an adult: skin, hair style and color, eye color, outfit color; glasses and freckles show.
function drawKid32(px,L,p,blink){
  const OL='#120e18',sk=SKIN[L.skin]||SKIN[1],sd=shade(sk,-30),sl=shade(sk,16),hc=HAIRC[L.hairC]||HAIRC[1],hd=shade(hc,-26),hl=shade(hc,30),H=L.hair;
  const oc=OUTC[L.outfitC>=0?L.outfitC:p.color]||OUTC[0],od=shade(oc,-24);
  px(0,0,32,32,'#2a2030');
  if(H===1||H===4){px(6,10,20,18,OL);px(7,11,4,16,hc);px(21,11,4,16,hd)}
  // shoulders, a striped tee, neck
  px(6,28,20,4,OL);px(7,29,18,3,oc);px(7,30,18,1,od);px(13,26,6,3,sd);px(14,28,4,1,shade(sk,-45));
  // head
  px(8,10,16,17,OL);px(9,11,14,15,sk);px(10,26,12,1,sk);px(20,12,3,14,sd);px(9,13,1,10,sl);px(7,17,1,4,OL);px(24,17,1,4,OL);
  // hair
  const top=()=>{px(8,7,16,6,OL);px(9,8,14,4,hc);px(9,11,6,2,hc);px(17,11,4,1,hc);px(8,9,2,6,hc);px(22,9,2,5,hd);px(11,8,6,1,hl)};
  if(H===2||H===3){px(8,9,16,3,OL);px(9,10,14,2,hd);px(11,10,4,1,hc)}
  else if(H===5){top();px(15,4,3,4,OL);px(16,5,1,3,hc)}
  else if(H===6){px(7,7,18,6,OL);px(8,8,16,4,hc);[[8,11],[12,12],[17,12],[22,11],[9,8],[20,8]].forEach(([x,y])=>px(x,y,3,2,hc));px(12,8,2,1,hl)}
  else{top();if(H===1){px(8,12,2,13,hc);px(22,12,2,13,hd)}if(H===4){px(4,12,4,5,OL);px(5,13,2,3,hc);px(24,12,4,5,OL);px(25,13,2,3,hd)}}
  // big eyes, rosy cheeks, a small smile
  const ir=IRIS[L.eyeC]||IRIS[0];
  if(blink){px(11,18,4,1,OL);px(17,18,4,1,OL)}
  else for(const x of[11,17]){px(x,15,4,1,OL);px(x,16,4,4,'#f4ecd8');px(x+1,16,2,4,ir);px(x+1,19,2,1,shade(ir,-40));px(x+1,16,1,1,'#ffffff')}
  const cheek=mix(sk,'#e0606a',.55);px(10,21,2,1,cheek);px(20,21,2,1,cheek);px(15,20,2,1,sd);
  px(14,23,4,1,'#5a1e1a');px(13,22,1,1,'#5a1e1a');px(18,22,1,1,'#5a1e1a');
  if(L.acc===7){const fr=shade(sk,-42);[[10,20],[12,21],[19,21],[21,20]].forEach(([x,y])=>px(x,y,1,1,fr))}
  if(L.acc===1){for(const x of[10,16]){px(x,15,6,1,OL);px(x,20,6,1,OL);px(x,15,1,6,OL);px(x+5,15,1,6,OL)}}
}
const urlCache={};
function portraitURL(a,scale){const k=JSON.stringify([a.prof,a.look,scale]);if(!urlCache[k]){const c=document.createElement('canvas');drawPortrait(c,a,scale,false);urlCache[k]=c.toDataURL()}return urlCache[k]}

// ---------- VIEWS ----------
const R=(label,o={})=>Object.assign({label},o);
const ST=html=>({static:html});
const goto=step=>{S.step=step;S.swap=null;S.hat=null;S.clearArm=false;S.leaveArm=false};
const steps=()=>S.tweak?STEPS.filter(s=>TWEAKABLE.includes(s)):STEPS;
// L/R only stops you moving on without a profession, or with point buy not spent; Done checks everything.
function gate(a,step){if(step==='profession'&&!a.prof)return'PICK A PROFESSION FIRST';if(step==='stats'&&a.method==='buy'&&buyLeft(a)!==0)return'SPEND EXACTLY 72 POINTS';return null}
function problem(a,step){const g=gate(a,step);if(g)return g;
  if(step==='skills'&&picksUsed(a)<8)return'SPEND ALL 8 BONUS PICKS';
  if(step==='identity'&&!a.name.trim())return'GIVE THEM A NAME';
  if(step==='bonds'&&a.bonds.some(b=>!b.name.trim()))return'NAME BOTH BONDS';
  if(step==='motives'&&a.motives.length<2)return'PICK 2 MOTIVATIONS';return null}
const nextStep=()=>{if(S.view)return;const L=steps(),i=L.indexOf(S.step);if(i<0||i>=L.length-1)return;const g=gate(S.a,S.step);if(g)return toast(g);goto(L[i+1])};
// After a case the dossier leads on to the case board (spec 004, step 5); B there goes to the title.
const leaveView=()=>{S.view=false;if(S.afterCase){S.afterCase=false;S.a=newAgent();goto('title');if(window.BLG)BLG.board({from:'finish'});return}goto('roster')};
const prevStep=()=>{
  if(S.view){leaveView();return}
  const L=steps(),i=L.indexOf(S.step);
  if(i>0)return goto(L[i-1]);
  if(i===0)return leaveEdit();
  if(S.step==='roster'){const back=S.seatPick!==null?'team':'title';S.seatPick=null;return goto(back)}
  if(S.step==='team'||S.step==='pick'||S.step==='title'||S.step==='confirm')return goto('title');
};
function leaveEdit(){if(!S.leaveArm){S.leaveArm=true;return toast('B AGAIN TO DROP THIS EDIT')}S.a=newAgent();S.edit=null;S.tweak=false;
  if(S.recruit){S.recruit=false;goto('title');if(window.BLG)BLG.recruitBuilt(null);return}  // back to Big Hat's three recruits (spec 006 A6)
  goto(S.team?'team':'title');toast('EDIT DROPPED')}
const nextRow=lab=>R(lab||'Next ▶',{cls:'go',a:nextStep});

const V={};
V.title=()=>{
  const n=S.roster.length;
  return{rows:[
    ST(`<canvas class="lantern pix" id="lantern" width="96" height="96" style="border:0;background:transparent"></canvas><div class="logo">BLACK LANTERN<small>PERSONNEL INTAKE · FORM 7-B</small></div><div class="static small" style="text-align:center;padding-top:0">Build a team. Lose them later.</div>`),
    ...(store.get(K('game'),null)?[R('Continue Chapter One',{cls:'go',a:()=>{if(window.BLG)BLG.resume()}})]:[]),
    // Dev build only: the test season stands in for Season 1 (spec 009, Done when); switching it starts Season 1 over
    ...(window.Studio&&Studio.channel==='dev'?[R('Dev: test season',{val:(store.get(K('settings'),{})||{}).testSeason?'ON':'OFF',a:()=>{const st=store.get(K('settings'),{})||{};st.testSeason=!st.testSeason;store.set(K('settings'),st);if(window.BLG)BLG.newSeason();render()}})]:[]),
    ...(!S.team&&!store.get(K('game'),null)&&partySeats()?[R('Case board',{val:'your party',a:()=>{if(window.BLG)BLG.board({from:'title'})}})]:[]),
    ...(S.team?[R('Continue team',{val:esc(S.team.name||''),a:()=>{goto(S.edit!==null?(S.tweak?'identity':'profession'):'team')}})]:[]),
    R('New game',{a:newGame}),
    R('Roster',{val:n+' on file',a:()=>{S.seatPick=null;goto('roster')}}),
    // Back to the studio's game shelf, only when the game was opened from it (launcher.md)
    ...(window.Studio&&Studio.fromShelf?[R('Game shelf',{val:'◀',a:()=>Studio.toShelf()})]:[]),
    ST(`<div class="small" style="text-align:center;margin-top:6px">Keyboard: arrows · Z = A · X = B · Q/W = L/R · Enter = Start</div>`)
  ],foot:'A: SELECT',bare:true};
};
// New game starts a fresh season and keeps the roster (spec 004, step 1). With a closed case on the board it asks first.
// it also asks past Season 1, since New game starts the seasons over (spec 009)
function newGame(){if(window.BLG&&(BLG.seasonClosed()>0||BLG.seasonNo()>1)){S.sel.confirm=2;goto('confirm')}else goto('pick')}
V.confirm=()=>{
  const W=window.BLS.BOARD;
  return{rows:[ST(`<div class="hi" style="text-align:center">${esc(W.sure)}</div><div style="text-align:center">${esc(W.resetLine)}</div>`),
    R(esc(W.yes),{cls:'warn',a:()=>{BLG.newSeason();goto('pick')}}),
    R(esc(W.no),{a:()=>goto('title')})],foot:'A: CHOOSE · B: TITLE',bare:true};
};
V.pick=()=>{
  const rows=TEAMS.map(t=>R(`<span class="tn"><span>${esc(t.name.toUpperCase())}</span><span class="tt small">${esc(t.tag)}</span></span><span class="ts">${t.seats.map(s=>`<span>${esc(profOf(s).name)}</span>`).join(' · ')}</span>`,{cls:'two',t,a:()=>chooseTeam(t)}));
  rows.push(R(`<span class="tn"><span>BLANK TEAM</span><span class="tt small">Custom</span></span><span class="ts">Build all 3 seats yourself</span>`,{cls:'two blank',a:()=>chooseTeam(null)}));
  const hov=rows[S.sel.pick||0];
  const pane=`<div>${esc(hov&&hov.t?hov.t.blurb:'Three empty seats. Build each agent from scratch, or pull them from the roster.')}</div>`+(S.team?`<div class="small" style="margin-top:4px">Picking a team replaces the one in progress (${esc(S.team.name)}).</div>`:'');
  return{rows,pane,foot:'A: PICK · B: TITLE',bare:true,sub:'NEW GAME'};
};
function chooseTeam(t){S.team={tpl:t?t.id:'blank',name:t?t.name:'Blank team',seats:t?t.seats.map(fromTemplate):[null,null,null],state:t?['kept','kept','kept']:[null,null,null],opt:[0,0,0]};S.edit=null;S.tweak=false;S.sel.team=0;goto('team')}
const filled=()=>S.team&&S.team.seats.every(Boolean);
V.team=()=>{
  const T=S.team;if(!T){goto('title');return V.title()}
  const rows=T.seats.map((a,i)=>{
    const opts=a?['Keep','Tweak','Rebuild']:['Build','Roster'],o=Math.min(T.opt[i]||0,opts.length-1),st=T.state[i];
    const shown=opts.map((n,j)=>{let lab=n.toUpperCase();if(a&&j===1&&st==='tweaked')lab='TWEAKED';if(a&&j===2&&(st==='rebuilt'||st==='built'))lab='REBUILT';
      const isState=a&&((j===1&&st==='tweaked')||(j===2&&(st==='rebuilt'||st==='built')));
      return`<span class="opt${j===o?' sel':''}${isState?' state':''}" data-act="o${j}">${j===o&&S.sel.team===i?'▶ ':''}${lab}</span>`}).join('');
    const p=a&&profOf(a);
    const who=a?`<span class="n">${esc(surname(a))}</span><span class="p">${esc(p.name)} · ${p.strong.map(k=>`${esc(k)} ${skillVal(a,k)}`).join(' · ')}</span><span>Main: ${esc(mainOf(a))}</span>`
      :`<span class="n dim">SEAT ${i+1}</span><span class="p">Empty. Build an agent, or pick one from the roster.</span>`;
    const run=j=>()=>{T.opt[i]=j;seatAction(i,j)};
    return R(`<div class="seat-top">${a?`<img class="face" src="${portraitURL(a,2)}" width="64" height="64" alt="${esc(a.name)}">`:'<span class="face empty">?</span>'}<div class="who">${who}</div></div><div class="opts" style="grid-template-columns:repeat(${opts.length},minmax(0,1fr))">${shown}</div>`,
      {cls:'seat',left:()=>{T.opt[i]=Math.max(0,o-1)},right:()=>{T.opt[i]=Math.min(opts.length-1,o+1)},a:()=>seatAction(i,o),o0:run(0),o1:run(1),o2:run(2)});
  });
  rows.push(R('START ▶',{cls:'start'+(filled()?'':' off'),a:startGame}));
  return{rows,pane:'<div class="small">Up/Down: seat · Left/Right: '+(T.seats.some(x=>!x)?'Keep / Tweak / Rebuild, or Build / Roster':'Keep / Tweak / Rebuild')+' · START: begin</div>',foot:'A: CHOOSE · B: TITLE',bare:true,sub:`${esc(T.name.toUpperCase())} · ${T.seats.filter(Boolean).length}/3 seats`};
};
function seatAction(i,j){
  const T=S.team,a=T.seats[i];
  if(!(a&&j===0)&&!(!a&&j===1)){STEPS.forEach(s=>delete S.sel[s]);S.codeI=0}  // a new build or tweak starts every step at the top
  if(!a){if(j===0){S.a=newAgent();S.edit=i;S.tweak=false;goto('profession')}else{S.seatPick=i;goto('roster')}return}
  if(j===0){if(!T.state[i]||T.state[i]==='kept')T.state[i]='kept';toast('KEEPING '+surname(a))}
  else if(j===1){S.a=clone(a);S.edit=i;S.tweak=true;goto('identity')}
  else{S.a=newAgent();S.edit=i;S.tweak=false;goto('profession')}
}
function fileToRoster(a){a.id=a.id||newId();const i=S.roster.findIndex(x=>x.id===a.id);const c=clone(a);if(i>=0)S.roster[i]=c;else S.roster.unshift(c);store.set(K('roster'),S.roster)}
function startGame(){
  if(!filled())return toast('FILL ALL 3 SEATS FIRST');
  S.team.seats.map(clone).forEach(fileToRoster);saveDraft();
  if(window.BLG)BLG.board({from:'team'});
}
// A on an open card (case-board.js): the case starts with the team from Your team, seat 1 leading, as START did before.
function partySeats(){const p=store.get(K('party'),null),ids=p&&Array.isArray(p.seats)?p.seats:[];
  const ags=ids.map(id=>S.roster.find(a=>a.id===id)).filter(a=>a&&!(a.sab&&a.sab.left>0));return ags.length?{ags,lead:Math.min(p.lead|0,ags.length-1)}:null}
function beginCase(id){
  if(!filled()){const P=partySeats();if(!P)return false;  // the party from the last case (spec 008)
    const ags=P.ags.map(clone),L=ags.splice(P.lead,1)[0];S.a=newAgent();saveDraft();BLG.start(L,ags,id);return true}
  const seats=S.team.seats.map(clone);
  S.team=null;S.edit=null;S.tweak=false;S.a=newAgent();saveDraft();
  BLG.start(seats[0],seats.slice(1),id);return true;
}
const info=(l,r)=>`<span>${l}</span><span>${r}</span>`;
const whoLine=a=>`<span class="hi">${esc(a.name?surname(a):'NEW AGENT')}</span>${profOf(a)?' · '+esc(profOf(a).name):''}`;
V.profession=()=>{
  const a=S.a,rows=[];let team='';
  PROFS.forEach(p=>{if(p.team!==team){team=p.team;rows.push(ST(`<h3>${esc(team.toUpperCase())}</h3>`))}rows.push(R(esc(p.name),{p,val:a.prof===p.id?'<span class="mt">YOURS</span>':'',a:()=>{setProf(a,p);goto('stats')}}))});
  const hov=rows[S.sel.profession??1]?.p||profOf(a)||PROFS[0];
  const W=WEAP[hov.weapon];
  const pane=`<div><span class="hi">${esc(hov.name.toUpperCase())}</span> <span class="small">· ${esc(hov.team)}</span></div><div class="small">${esc(hov.blurb)}</div>`+
    `<div class="small"><span class="fg">Strong</span> ${hov.strong.map(esc).join(', ')} 50 · <span class="fg">Backup</span> ${hov.backup.map(k=>`${esc(k)} ${hov.skills[k]}`).join(', ')}</div>`+
    `<div class="small"><span class="fg">Kit</span> ${hov.weapon!=='handgun'?esc(W.name[0].toUpperCase()+W.name.slice(1))+' '+esc(WEAPTXT[hov.weapon])+' · handgun':'Handgun 1d8'} · ${esc(hov.kit[0])}: ${esc(hov.kit[1])}</div>`;
  return{rows,pane,info:info(whoLine(a),'2 strong · 2 backup'),foot:'A: CHOOSE · B: BACK · R: NEXT'};
};
V.stats=()=>{
  const a=S.a,buy=a.method==='buy',set=a.method==='set',d=derived(a);
  const tog=()=>{if(buy){if(!a.roll)a.roll={vals:rollStats(),left:1};a.method='roll';a.stats=clone(a.roll.vals)}else{a.method='buy';a.stats=Object.fromEntries(STATS.map(k=>[k,12]))}S.swap=null};
  const rows=[R('Method',{val:set?'SET':buy?'POINT BUY':'ROLL 4d6',left:tog,right:tog,a:tog})];
  STATS.forEach(k=>{
    const v=a.stats[k];
    const adj=dd=>()=>{if(!buy)return;const nv=v+dd;if(nv<3||nv>18||(dd>0&&buyLeft(a)<=0))return;a.stats[k]=nv};
    rows.push(R(`${k} <span class="small">${STATNAME[k]}</span>`,{k,cls:S.swap===k?'pickd':'',val:`<span${v>=16?' class="grn"':v<=5?' class="red"':''}>${String(v).padStart(2,' ')}</span>`,left:buy?adj(-1):null,right:buy?adj(1):null,
      a:buy?adj(1):()=>{if(!S.swap){S.swap=k}else if(S.swap===k){S.swap=null}else{[a.stats[S.swap],a.stats[k]]=[a.stats[k],a.stats[S.swap]];S.swap=null}}}));
  });
  if(a.method==='roll')rows.push(a.roll&&a.roll.left>0?R('Reroll all',{val:'once',a:()=>{a.roll.vals=rollStats();a.roll.left=0;a.stats=clone(a.roll.vals);S.swap=null;toast('THAT\'S YOUR ONE REROLL')}}):ST('<div class="small">Reroll used. These are the numbers.</div>'));
  rows.push(nextRow());
  const hk=rows[S.sel.stats||0]?.k;
  const feats=STATS.map(k=>feature(k,a.stats[k])&&`<div class="small">${k}: ${esc(pron(feature(k,a.stats[k]),{a}))}</div>`).filter(Boolean).join('');
  const pane=`<div class="kv" style="grid-template-columns:repeat(4,auto 1fr)"><span>HP</span><span class="hi">${d.HP}</span><span>WP</span><span class="hi">${d.WP}</span><span>SAN</span><span class="hi">${d.SAN}</span><span>BP</span><span class="hi">${d.BP}</span></div>`+
    (hk?`<div class="small"><span class="hi">${hk}</span> · ${esc(STATJOB[hk])}</div>`:'')+
    (buy?`<div>Points left: <span class="${buyLeft(a)===0?'grn':'red'}">${buyLeft(a)}</span> <span class="small">(72 total, 3–18 each)</span></div>`:a.method==='roll'?`<div class="small">${S.swap?'Now pick a stat to swap with '+S.swap+'.':'4d6, drop the lowest. A on two stats to swap them.'}</div>`:'<div class="small">Template stats come set. Switch method to build your own.</div>')+feats;
  return{rows,pane,info:info(whoLine(a),`SAN ${d.SAN} · BP ${d.BP}`),foot:buy?'◀▶: ADJUST · L/R: STEP':'A: SWAP · L/R: STEP'};
};
V.skills=()=>{
  const a=S.a,p=profOf(a),left=8-picksUsed(a);
  const rank=k=>p.strong.includes(k)?0:p.backup.includes(k)?1:2;
  // fixed order (job skills first, then by base), so adding a pick never moves the cursor to another skill
  const keys=Object.keys(SKILLS).sort((x,y)=>rank(x)-rank(y)||SKILLS[y]-SKILLS[x]||x.localeCompare(y));
  const rows=keys.map(k=>{
    const v=skillVal(a,k),n=a.picks[k]||0,job=!!p.skills[k];
    const add=()=>{if(picksUsed(a)>=8)return toast('NO BONUS PICKS LEFT');if(pickedVal(a,k)>=80)return toast('BONUS PICKS STOP AT 80%');a.picks[k]=n+1};
    const gain=pickedVal(a,k)-baseVal(a,k);
    const rem=()=>{if(!n)return;a.picks[k]=n-1;if(!a.picks[k])delete a.picks[k]};
    return R(`<span class="sk">${esc(k)}</span><span class="bar"><i style="width:${v}%;background:${n?'var(--gold)':job?'#9aa3d6':'#5a5070'}"></i></span>`,{k,cls:'skill',val:`<span class="num">${v}</span><span class="tg">${n?'+'+gain:job?'<span class="small">job</span>':''}</span>`,left:rem,right:add,a:add});
  });
  rows.push(nextRow());
  const hk=rows[S.sel.skills||0]?.k;let pane='';
  if(hk){const n=a.picks[hk]||0,base=Math.max(SKILLS[hk],p.skills[hk]||0),from=p.strong.includes(hk)?'strong':p.backup.includes(hk)?'backup':'base';
    pane=`<div><span class="hi">${esc(hk.toUpperCase())} ${skillVal(a,hk)}%</span> · ${from} ${base}${n?`, ${['','one pick','two picks','three picks'][n]||n+' picks'}`:''}.${n&&!p.skills[hk]?` A ${esc(p.name)} who ${esc(pron(HOBBY[hk],{a}))}.`:''}</div><div class="small">${esc(SKILLJOB[hk])}</div>`}
  pane+=`<div class="small">◀ ▶: −/+20 · a pick stops at 80%</div>`;
  return{rows,pane,info:info(whoLine(a),`PICKS <span class="${left?'hi':'grn'}">${8-left}</span>/8 · cap 80%`),foot:'◀▶: PICK · L/R: STEP'};
};
V.identity=()=>{
  const a=S.a,L=a.look;
  const cyc=(key,n,lo=0)=>[()=>{L[key]=((L[key]??lo)-lo-1+n)%n+lo},()=>{L[key]=((L[key]??lo)-lo+1)%n+lo}];
  const r=(lab,key,n,names,lo=0)=>{const [l,rr]=cyc(key,n,lo);return R(lab,{val:esc(names(L[key]??lo)),left:l,right:rr,a:rr})};
  return{side:true,rows:[
    R('',{input:{bind:'name',value:a.name,ph:'Full name'},val:''}),
    R('',{input:{bind:'back',value:pron(a.backstory,{a}),ph:'One-line backstory',max:120},val:''}),
    // pronouns and body build (Agent creator, step 4, Pronouns and body; spec 022): left/right pickers like the face parts
    R(esc(PROW_UI.pro),{val:esc(proOf(a)),left:()=>{a.pro=cyc3(a,-1)},right:()=>{a.pro=cyc3(a,1)},a:()=>{a.pro=cyc3(a,1)}}),
    R(esc(PROW_UI.build),{val:esc(PROW_UI[buildOf(a)]),left:()=>{L.build=buildOf(a)==='slim'?'broad':'slim'},right:()=>{L.build=buildOf(a)==='slim'?'broad':'slim'},a:()=>{L.build=buildOf(a)==='slim'?'broad':'slim'}}),
    r('Skin','skin',6,v=>'Tone '+(v+1)),
    r('Hair','hair',7,v=>HAIRS[v]),
    r('Color','hairC',7,v=>HAIRCN[v]),
    r('Eyes','eyes',3,v=>EYES[v]),
    r('Iris','eyeC',5,v=>EYEC[v]),
    r('Extra','acc',ACC.length,v=>ACC[v]),
    r('Outfit','outfitC',8,v=>v<0?'Issue':OUTCN[v],-1),
    nextRow()],
    pane:`<canvas class="pix face" id="pbig"></canvas><div class="small prof" style="text-align:center;line-height:1">${esc(profOf(a)?.name||'')}</div>`,
    // spec 022, Part 3: the map sprite and battle back under the face (they follow Build, Skin, Hair and Outfit),
    // and the whole backstory in a box across the bottom (the row above stays one line; the list scrolls)
    under:`<div class="bodies" id="bodies"><figure><canvas id="pmap"></canvas>MAP</figure><figure><canvas id="pbat"></canvas>BATTLE</figure></div><div class="small hint">Build shows here</div>`,
    detail:`<h4>BACKSTORY</h4><p>${a.backstory.trim()?esc(pron(a.backstory,{a})):'<span class="small">One line on who they were before. Up to 120 letters.</span>'}</p>`,
    info:info(whoLine(a),S.tweak?'TWEAK':'NAME · FACE'),foot:'A: TYPE · ◀▶: CHANGE · L/R: STEP'};
};
V.bonds=()=>{
  const a=S.a,cha=a.stats.CHA,rows=[];
  a.bonds.forEach((b,i)=>{
    const setT=j=>()=>{if(S.tweak)return toast('TWEAK RENAMES BONDS. REBUILD TO CHANGE TYPES');b.rel=RELS[j]};
    const cyc=d=>()=>setT((RELS.indexOf(b.rel)+d+RELS.length)%RELS.length)();
    const o={cls:'chiprow',bi:i,val:'',left:cyc(-1),right:cyc(1),a:cyc(1)};
    RELS.forEach((x,j)=>o['t'+j]=setT(j));
    rows.push(R(`<span class="bn">${i+1}</span><span class="chips">${RELS.map((x,j)=>`<span class="chip${b.rel===x?' on':''}${S.tweak?' lock':''}" data-act="t${j}">${esc(x)}</span>`).join('')}</span>`,o));
    // each Bond's pronouns, a picker beside the name (Agent creator, step 5; spec 022): ◀ ▶ on the name row
    rows.push(R('',{bi:i,input:{bind:'bond'+i,value:b.name,ph:`${b.rel}'s name`},left:()=>{b.pro=cyc3(b,-1)},right:()=>{b.pro=cyc3(b,1)},val:`<span class="hi">${proOf(b)}</span> <span class="small">BOND</span> <span class="hi">${b.score??cha}</span>`}));
  });
  rows.push(nextRow());
  const hb=a.bonds[rows[S.sel.bonds||0]?.bi??0]||a.bonds[0];
  const pane=`<div><span class="hi">${esc(hb.rel.toUpperCase())}</span> · ${esc(RELTXT[hb.rel])}</div>`+
    `<div class="small">${S.tweak?'Template agents arrive with both Bonds filled in; Tweak renames them.':'Each Bond starts at CHA and wears thin when you lean on it.'}</div>`;
  return{rows,pane,info:info(whoLine(a),`Bonds start at CHA ${cha}`),foot:rows[S.sel.bonds||0]&&rows[S.sel.bonds||0].input?'◀▶: SHE/HE/THEY · A: NAME':'◀▶: TYPE · A: NAME · L/R: STEP'};
};
function toggleMot(a,m){const i=a.motives.indexOf(m);if(i>=0){a.motives.splice(i,1);if(a.main>=a.motives.length||a.main===i)a.main=0;else if(a.main>i)a.main--;return}
  if(a.motives.length>=2)return toast('TWO AT MOST. A ON ONE TO DROP IT');a.motives.push(m)}
function makeMain(a,m){let i=a.motives.indexOf(m);if(i<0){if(a.motives.length>=2)return toast('PICK IT FIRST');a.motives.push(m);i=a.motives.length-1}a.main=i}
V.motives=()=>{
  const a=S.a;
  const rows=MOTIVES.map(m=>{const i=a.motives.indexOf(m),on=i>=0,main=on&&i===a.main;
    return R(`<span class="mk">${main?'★':on?'✓':''}</span>${esc(m)}`,{m,cls:'mot'+(on?' picked':''),val:main?'<span class="mt">MAIN</span>':'',a:()=>toggleMot(a,m),right:()=>makeMain(a,m),sel:()=>makeMain(a,m)})});
  rows.push(nextRow());
  const hm=rows[S.sel.motives||0]?.m;
  const pane=(hm?`<div><span class="hi">${esc(hm.toUpperCase())}</span> · ${esc(MOTTXT[hm])}</div>`:'')+`<div class="small">★ MAIN drives this agent's own story, told in home scenes between cases. The other one still counts.</div>`;
  return{rows,pane,info:info(`${whoLine(a)} · why do this job?`,`PICKED ${a.motives.length}/2`),foot:'A: PICK · SELECT or ▶: MAIN · L/R: STEP'};
};
function dossierCard(a){
  const p=profOf(a),d=derived(a),W=WEAP[p.weapon];
  const top=Object.keys(SKILLS).map(k=>[k,skillVal(a,k)]).sort((x,y)=>y[1]-x[1]).slice(0,6);
  const feats=STATS.map(k=>pron(feature(k,a.stats[k]),{a})).filter(Boolean);
  const h=t=>`<h3 style="font:8px var(--px);color:var(--scr-hi);margin:7px 0 2px">${t}</h3>`;
  return`<div class="card"><div class="top"><img class="pix face" src="${portraitURL(a,3)}" width="96" height="96" alt="Agent portrait"><div class="who"><div class="n">${esc(a.name||'Unnamed Agent')}</div><div class="hi">AGENT ${esc(String(a.code||'').trim()||'???')}</div><div>${esc(p.name)}</div><div class="small">${esc(p.team)}</div>${a.cur?`<div class="red">SAN now ${a.cur.san}/${d.SAN}${(Array.isArray(a.cur.dis)?a.cur.dis:[]).length?' · '+esc(a.cur.dis.map(x=>(BLS.DISORDERS[x.k]||{}).name).join(', ')):''}</div>`:''}<span class="stamp">CLEARED</span></div></div>
  ${a.backstory?`<div class="small" style="margin-top:5px;color:var(--scr-fg)">${esc(pron(a.backstory,{a}))}</div>`:''}
  <div class="sgrid">${STATS.map(k=>`<span><span class="small">${k}</span> ${a.stats[k]}</span>`).join('')}</div>
  <div class="sgrid" style="grid-template-columns:repeat(4,1fr)"><span><span class="small">HP</span> ${d.HP}</span><span><span class="small">WP</span> ${d.WP}</span><span><span class="small">SAN</span> ${d.SAN}</span><span><span class="small">BP</span> ${d.BP}</span></div>
  ${h('BEST SKILLS')}<div class="small" style="color:var(--scr-fg)">${top.map(([k,v])=>`${esc(k)} ${v}%`).join(' · ')}</div>
  ${h('KIT')}<div class="small" style="color:var(--scr-fg)">${W.name==='handgun'?'Handgun 1d8':`${esc(W.name[0].toUpperCase()+W.name.slice(1))} ${esc(WEAPTXT[p.weapon])} · handgun 1d8`}</div><div class="small" style="color:var(--scr-fg)">${esc(p.kit[0])}: ${esc(p.kit[1])}</div>
  ${h('BONDS')}<div class="small" style="color:var(--scr-fg)">${a.bonds.map(b=>`${esc(b.name||'?')} (${esc(b.rel.toLowerCase())}) ${b.score??a.stats.CHA}`).join(' · ')}</div>
  ${h('MOTIVATIONS')}<div class="small" style="color:var(--scr-fg)">${a.motives.map((m,i)=>(i===a.main?'★ ':'')+esc(m)+(i===a.main?' (Main)':'')).join(' · ')||'None yet'}</div>
  ${feats.length?`${h('NOTED')}<div class="small" style="color:var(--scr-fg)">${feats.map(esc).join(' · ')}</div>`:''}</div>`;
}
function done(){
  const a=S.a;if(!S.view&&!String(a.code||'').trim()){hatOffer(a,false);return toast(CODEW.none)}for(const st of steps()){const pr=problem(a,st);if(pr){goto(st);return toast(pr)}}
  a.bonds.forEach(b=>{if(b.score==null)b.score=a.stats.CHA});a.name=a.name.trim();
  // a recruit built mid-case goes straight back into the case (spec 006 A6)
  if(S.recruit){a.id=newId();const c=clone(a);S.recruit=false;S.a=newAgent();goto('title');if(window.BLG)BLG.recruitBuilt(c);return}
  const T=S.team,i=S.edit,was=T.seats[i];a.id=a.id||newId();  // a tweak keeps the agent's id; a rebuild is a new person
  T.seats[i]=clone(a);T.state[i]=S.tweak?'tweaked':was?'rebuilt':'built';T.opt[i]=0;
  S.a=newAgent();S.edit=null;S.tweak=false;S.sel.team=i;goto('team');toast('SEAT '+(i+1)+' FILLED');
}
// ---------- CODE NAMES (Agent creator, Code names; set Nov 23, 2026; spec 022, Dossier step) ----------
// Big Hat gives the code name on the Dossier, last, in one line in the Lantern Bust box with his portrait. The offer is
// the best match from BLS.CODENAMES for this agent's Bonds, motivations (Main counts most), bonus-pick hobbies,
// profession and backstory; names already on the team or the roster aren't offered. Take it, Another (the next best
// match) or Type my own (the phone's text prompt, as New Bond uses). S.hat: the open box {sel, m}; S.codeI: which match.
const fillW=(t,o)=>String(t).replace(/\{(\w)\}/g,(x,k)=>o[k]??x);
const capW=t=>t?t[0].toUpperCase()+t.slice(1):t;
function codeRank(a){
  const p=profOf(a),main=MOTKEY[mainOf(a)],mots=(a.motives||[]).map(m=>MOTKEY[m]),back=pron(a.backstory||'',{a}).toLowerCase();
  const used=new Set([...(S.team?S.team.seats:[]),...S.roster].filter(x=>x&&x.id!==a.id).map(x=>String(x.code||'').toUpperCase()));
  used.add(String(a.code||'').toUpperCase());
  const rels={};(a.bonds||[]).forEach(b=>{if(b&&b.rel&&!rels[b.rel])rels[b.rel]=b});
  const hash=t=>{let h=7;for(const c of t)h=(h*31+c.charCodeAt(0))|0;return h};
  // w: how well a name fits; q: which facts Big Hat mentions first (a Bond, the Main, a hobby)
  return CODENAMES.filter(c=>!used.has(c.n)).map(c=>{const hits=[];
    c.tags.forEach(t=>{
      if(rels[t])hits.push({w:2,q:5,h:fillW(CODEW.bond,{r:t,b:(rels[t].name||'').trim()||t})});
      else if(t===main)hits.push({w:3,q:4,h:CODEW.mot[t]});
      else if(mots.includes(t))hits.push({w:2,q:2,h:CODEW.mot[t]});
      else if(t[0]==='@'){if(p&&t.slice(1)===p.id)hits.push({w:2,q:2,h:fillW(CODEW.prof,{p:p.name})})}
      else if(t[0]==='#'){if(new RegExp('\\b'+t.slice(1)+'\\b').test(back))hits.push({w:3,q:0,h:CODEW.file})}
      else{const k=t==='FirstAid'?'First Aid':t,n=(a.picks||{})[k]||0,hob=!!(p&&!p.skills[k]);if(n&&k in SKILLS)hits.push({w:hob?3:1,q:hob?4:1,h:capW(pron(HOBBY[k],{a}))+'.'})}});
    hits.sort((x,y)=>y.q-x.q);const hs=[];hits.forEach(x=>{if(!hs.includes(x.h)&&hs.length<2)hs.push(x.h)});
    return{n:c.n,score:hits.reduce((t,x)=>t+x.w,0),hint:hs.join(' '),tie:hash((a.name||'')+c.n)}}).sort((x,y)=>y.score-x.score||x.tie-y.tie)}
function hatOffer(a,next){const L=codeRank(a);if(!L.length)return;S.codeI=next&&S.hat?((S.codeI|0)+1)%L.length:0;S.hat={sel:S.hat?S.hat.sel:0,m:L[S.codeI]}}
const hatLine=()=>{const m=S.hat.m;return fillW(m.hint?(S.codeI?CODEW.again:CODEW.give):CODEW.plain,{h:m.hint,c:m.n})};
function hatPick(i){const a=S.a,m=S.hat&&S.hat.m;if(!m)return;
  if(i===0){a.code=m.n;S.hat=null;saveDraft()}
  else if(i===1)hatOffer(a,true);
  else{let v=null;try{v=window.prompt(CODEW.typeAsk,m.n)}catch(e){}v=String(v||'').toUpperCase().replace(/[^A-Z0-9'-]/g,'').slice(0,CODEW.max);if(v){a.code=v;S.hat=null;saveDraft()}}}
// the box sits over the Dossier like the game's dialog box (engine/dialog.js); the portrait is smaller on short screens
function hatDraw(){
  let h=$('#cdlg');if(!h){h=document.createElement('div');h.id='cdlg';screen.appendChild(h)}
  const open=!!(S.step==='dossier'&&!S.view&&S.hat&&typeof BLD!=='undefined');h.hidden=!open;if(!open){h.innerHTML='';return}
  h.style.setProperty('--pu',(screen.clientHeight<420?96:128)+'px');
  const b=BLD.render(h,{name:'BIG HAT',portrait:typeof drawBigHatPortrait==='function'?(c,f)=>drawBigHatPortrait(c,false,f):null,text:hatLine(),choices:[CODEW.take,CODEW.another,CODEW.own],sel:S.hat.sel,scale:2});
  b.querySelectorAll('.bld-c li').forEach((li,i)=>li.addEventListener('click',e=>{e.stopPropagation();if(!S.hat)return;S.hat.sel=i;hatPick(i);render(false)}))}
V.dossier=()=>{
  const a=S.a;if(!profOf(a)){goto(S.view?'roster':'profession');return V[S.step]()}
  // a new agent gets Big Hat's offer as the Dossier opens; a template or an older agent keeps theirs until asked
  if(!S.view&&!S.hat&&!String(a.code||'').trim())hatOffer(a,false);
  const rows=[ST(dossierCard(a))];
  if(S.view){
    rows.push(R('Copy agent code',{a:()=>copyCode(a)}));
    rows.push(R(S.clearArm?'Press A again to shred':'Shred this file',{cls:'warn',a:()=>{if(!S.clearArm){S.clearArm=true;return}S.roster=S.roster.filter(x=>x.id!==a.id);store.set(K('roster'),S.roster);leaveView();toast('FILE SHREDDED')}}));
    rows.push(R(S.afterCase?'Back to the case board':'Back to roster',{a:leaveView}));
  }else{
    rows.push(R('Done ▶',{cls:'go',val:S.recruit?'recruit':`seat ${S.edit+1}`,a:done}));
    rows.push(R(esc(CODEW.ask),{a:()=>hatOffer(a,false)}));  // Tweak can ask for a new name too (spec 022)
    rows.push(R(S.saved?'Filed ✓':'File to roster too',{a:()=>{const pr=steps().map(st=>problem(a,st)).find(Boolean);if(pr)return toast(pr);if(!String(a.code||'').trim()){hatOffer(a,false);return toast(CODEW.none)}a.id=a.id||newId();fileToRoster(a);S.saved=true;toast('FILED UNDER '+(a.code||'?'))}}));
    rows.push(R('Copy agent code',{a:()=>copyCode(a)}));
  }
  return{rows,info:info(whoLine(a),S.view?'ROSTER FILE':'REVIEW'),foot:S.view?(S.afterCase?'A: SELECT · B: CASE BOARD':'A: SELECT · B: ROSTER'):S.hat?'A: CHOOSE · B: BACK':'A: SELECT · START: DONE · L: BACK',bare:true};
};
V.roster=()=>{
  const picking=S.seatPick!==null,onTeam=id=>S.team&&S.team.seats.some(x=>x&&x.id===id);
  const rows=S.roster.length?S.roster.map(a=>R(esc(a.name||'Unnamed'),{val:esc(profOf(a)?.name||''),cls:picking&&onTeam(a.id)?'dim':'',a:()=>{
      if(picking){if(onTeam(a.id))return toast('ALREADY ON THE TEAM');const i=S.seatPick;S.team.seats[i]=clone(a);S.team.state[i]='roster';S.team.opt[i]=0;S.seatPick=null;S.sel.team=i;goto('team');return toast(surname(a)+' TAKES SEAT '+(i+1))}
      S.a=clone(a);S.view=true;goto('dossier')}})):[ST('No agents on file yet. Agents are filed when you start a case, or from the Dossier step.')];
  rows.push(R('Paste agent code',{a:pasteCode}));  // spec 022 Part 1: codes are exported and imported here (bug sweep, Dec 2)
  if(S.roster.length&&!picking)rows.push(R(S.clearArm?'Press A again to shred all':'Shred roster',{cls:'warn',a:()=>{if(S.clearArm){S.roster=[];store.set(K('roster'),[]);S.clearArm=false;toast('ROSTER SHREDDED')}else{S.clearArm=true}}}));
  return{rows,foot:picking?'A: PUT IN SEAT · B: BACK':'A: OPEN FILE · B: BACK',sub:picking?`SEAT ${S.seatPick+1}`:`${S.roster.length} ON FILE`};
};
// Paste agent code: a BL1: code (Copy agent code) comes back as a new roster file. A bad code changes nothing. An agent
// from an older build gets what save step 12 gives older agents (they, broad). In a seat pick it takes that seat.
function readCode(text){text=String(text||'').replace(/\s+/g,'');if(text.indexOf('BL1:')!==0)return null;
  try{const o=JSON.parse(decodeURIComponent(escape(atob(text.slice(4)))));return okAgent(o)}catch(e){return null}}
function pasteCode(){
  let text=null;try{text=window.prompt('Paste an agent code')}catch(e){}
  if(text==null||!String(text).trim())return;
  const a=readCode(text);if(!a)return toast('THAT CODE DOESN\'T LOOK RIGHT');
  if(!PRONOUNS.includes(a.pro))a.pro='they';if(!BUILDS.includes(a.look.build))a.look.build='broad';
  (Array.isArray(a.bonds)?a.bonds:[]).forEach(b=>{if(b&&typeof b==='object'&&!PRONOUNS.includes(b.pro))b.pro='they'});
  a.id=newId();delete a.sab;fileToRoster(a);
  if(S.seatPick!==null){const i=S.seatPick;S.team.seats[i]=clone(a);S.team.state[i]='roster';S.team.opt[i]=0;S.seatPick=null;S.sel.team=i;goto('team');return toast(surname(a)+' TAKES SEAT '+(i+1))}
  render();toast('FILED UNDER '+(a.code||a.name||'?'))}
function copyCode(a){
  const code='BL1:'+btoa(unescape(encodeURIComponent(JSON.stringify(a))));
  const done=()=>{toast('AGENT CODE COPIED')};
  try{navigator.clipboard.writeText(code).then(done,()=>fallback(code))}catch(e){fallback(code)}
  function fallback(c){const t=document.createElement('textarea');t.value=c;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();ok?done():toast('COPY BLOCKED HERE')}
}

// ---------- RENDER ----------
const list=$('#list'),pane=$('#pane'),under=$('#under'),detail=$('#detail'),body=$('#body'),screen=$('#screen');
function $(s){return document.querySelector(s)}
let cur=null;
function selectable(rows){return rows.map((r,i)=>r.static?null:i).filter(i=>i!==null)}
function fixSel(rows){const ok=selectable(rows);let s=S.sel[S.step]??ok[0];if(!ok.includes(s)){s=ok.find(i=>i>=s)??ok[ok.length-1]}S.sel[S.step]=s;return s}
function header(){
  const L=steps(),si=STEPS.indexOf(S.step),hb=$('#hBar');
  if(si>=0&&!S.view){
    const k=L.indexOf(S.step);
    $('#hTitle').innerHTML=`<span class="lr">L</span><span>${k+1}/${L.length} ${STEPNAME[S.step]}</span><span class="lr">R</span>`;$('#hStep').textContent='';
    hb.innerHTML=STEPS.map(s=>{const j=STEPS.indexOf(s),lock=!L.includes(s),c=s===S.step?'on':lock?'lock':j<si?'done':'';return`<span class="${c}">${STEPSHORT[s]}</span>`}).join('');hb.hidden=false;$('.hdr').classList.add('steps');
  }else{$('#hTitle').textContent=STEPNAME[S.step]||'';$('#hStep').innerHTML=cur.sub||'';hb.hidden=true;$('.hdr').classList.remove('steps')}
}
function render(scroll=true){
  if(S.step!=='dossier')S.saved=false;
  cur=V[S.step]();
  const s=fixSel(cur.rows);
  header();
  const inf=$('#info');inf.innerHTML=cur.info||'';inf.hidden=!cur.info;
  list.innerHTML=cur.rows.map((r,i)=>r.static?`<div class="static">${r.static}</div>`:
    `<div class="row ${i===s?'on':''} ${r.cls||''}" data-i="${i}"><span class="cur">▶</span>${r.input?`<input data-bind="${r.input.bind}" value="${esc(r.input.value)}" placeholder="${esc(r.input.ph)}" maxlength="${r.input.max||28}" autocomplete="off" spellcheck="false">`:`<span class="lab">${r.label}</span>`}<span class="val">${r.left&&!/seat|chiprow/.test(r.cls||'')?'<b data-act="left">◀</b>':''}${r.val??''}${r.right&&!/seat|chiprow|mot/.test(r.cls||'')&&!String(r.val??'').includes('data-act')?'<b data-act="right">▶</b>':''}</span></div>`).join('');
  body.classList.toggle('side',!!cur.side);
  list.classList.toggle('bare',!!cur.bare);
  pane.innerHTML=cur.pane||'';pane.hidden=!cur.pane;
  under.innerHTML=cur.under||'';under.hidden=!cur.under;
  detail.innerHTML=cur.detail||'';detail.hidden=!cur.detail;
  if(S.step==='identity'){drawBig(false);drawBodies()}else screen.classList.remove('idtight','idtight2')
  if(S.step==='title')drawLantern();
  hatDraw();
  // sanity palette
  const f=1-S.san/99;
  screen.style.filter=f>0?`hue-rotate(${(-f*70).toFixed(0)}deg) saturate(${(1+f*1.4).toFixed(2)}) contrast(${(1+f*.25).toFixed(2)})`:'';
  $('#vig').style.opacity=(f*.9).toFixed(2);
  screen.classList.toggle('glitch',S.san<30);
  const ft=$('#ftr');
  if(S.san<25&&Math.random()<.3){ft.textContent=pick(CREEP);ft.classList.add('creep')}else{ft.textContent=cur.foot||'';ft.classList.remove('creep')}
  if(scroll){const el=list.querySelector('.row.on');if(el)el.scrollIntoView({block:'nearest'});if(s===selectable(cur.rows)[0])list.scrollTop=0}
  saveDraft();
}
function drawBig(blink){const c=$('#pbig');if(c){drawPortrait(c,S.a,3,blink);c.style.width='96px';c.style.height='96px'}}
// Identity's body preview (spec 022, Part 3): the agent's map sprite (agent-sprite.js) and battle back (agent-back.js),
// trimmed to what's drawn and shown at 2x (1x when the column is short), feet on one line; the battle back steps down
// on its own when the column is too narrow for it (spec 023)
function drawBodies(){
  const trim=src=>{const g=src.getContext('2d'),{width:w,height:h}=src,d=g.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
    return x1<0?null:{src,x:x0,y:y0,w:x1-x0+1,h:y1-y0+1}};
  const put=(c,t,k)=>{if(!c||!t)return;c.width=t.w;c.height=t.h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(t.src,t.x,t.y,t.w,t.h,0,0,t.w,t.h);c.style.width=t.w*k+'px';c.style.height=t.h*k+'px'};
  const cm=$('#pmap'),cb=$('#pbat');if(!cm||!cb||!profOf(S.a))return;
  const m=typeof BLA!=='undefined'?trim(BLA.sprite(S.a,'down',0,0).c):null,b=typeof BLB!=='undefined'?trim(BLB.back(S.a)):null;
  // fit, biggest first: 2x with the hint line, 2x without it, then 1x; on short screens (tight) the profession under
  // the face goes (it's on the line above the list too) and the face box and backstory box pack closer; at 320 x 480
  // (tight 2) the face keeps only its own frame and BACKSTORY sits at the start of the text; last, on the shortest
  // screens (320 x 440 with a long backstory), both step down to half size (spec 023: scaled to fit its box, still one
  // phone pixel a game pixel at 2x), first with their MAP and BATTLE labels and then without them (tight 3)
  const box=$('#bodies'),scr=screen.classList;
  for(const [k,hint,tight] of [[2,1,0],[2,0,0],[2,0,1],[1,1,0],[1,0,0],[1,0,1],[1,0,2],[.5,0,2],[.5,0,3]]){
    // the battle back (48 x 60 since spec 023) also fits the column's width beside the map sprite: at the same scale
    // when it fits, else in half steps down to 1x (1.5x is 3 phone pixels a game pixel at 2x, so it stays crisp)
    const room=under.clientWidth-4-(m?m.w*k:0)-10,kb=b?Math.max(Math.min(1,k),Math.min(k,Math.floor(room/b.w*2)/2)):k;
    scr.toggle('idtight',tight>0);scr.toggle('idtight2',tight>1);scr.toggle('idtight3',tight>2);under.classList.toggle('nohint',!hint);put(cm,m,k);put(cb,b,kb);
    if(box.getBoundingClientRect().top>=under.getBoundingClientRect().top-.5)break}}
// the sprite files load after this one: draw the preview again once they're in
window.addEventListener('load',()=>{if(S.step==='identity')drawBodies()});
function drawLantern(){const c=$('#lantern');if(!c)return;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.setTransform(6,0,0,6,0,0);x.clearRect(0,0,16,16);const p=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h)};
  const fl=Math.random()<.5;p(7,0,2,2,'#5d5888');p(5,2,6,1,'#2a2440');p(4,3,8,1,'#3a3460');p(4,4,1,9,'#2a2440');p(11,4,1,9,'#2a2440');p(5,4,6,9,fl?'#ffd166':'#ffbf3f');p(6,6,4,5,fl?'#fff1c2':'#ffe08a');p(7,7,2,3,'#fffaf0');p(4,13,8,1,'#3a3460');p(5,14,6,1,'#2a2440');p(7,4,2,9,'rgba(20,12,30,.18)')}
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),1500)}

// ---------- INPUT ----------
function rowAt(i){return cur.rows[i]}
const inCreator=()=>STEPS.includes(S.step)&&!S.view;
function act(kind){
  // Big Hat's code-name box takes the presses while it's open: Up/Down choose, A picks, Start takes it, B closes it
  // (and steps back, as B does on the Dossier, when there's still no code name)
  if(S.hat&&S.step==='dossier'&&!S.view){
    if(kind==='up'||kind==='down')S.hat.sel=(S.hat.sel+(kind==='up'?2:1))%3;
    else if(kind==='a')hatPick(S.hat.sel);
    else if(kind==='start')hatPick(0);
    else if(kind==='b'||kind==='l'){S.hat=null;if(kind==='l'||!String(S.a.code||'').trim())prevStep()}
    render();return}
  const r=rowAt(S.sel[S.step]);
  if(kind!=='b')S.leaveArm=false;
  if(kind==='up'||kind==='down'){const ok=selectable(cur.rows),k=ok.indexOf(S.sel[S.step]);const nk=kind==='up'?Math.max(0,k-1):Math.min(ok.length-1,k+1);if(nk!==k){S.sel[S.step]=ok[nk]}render();return}
  if(kind==='left'||kind==='right'){if(r&&r[kind])r[kind]();render();return}
  if(kind==='a'){if(r&&r.input){focusInput(S.sel[S.step]);return}if(r&&r.a)r.a();render();return}
  if(kind==='b'){if(S.swap){S.swap=null}else prevStep();render();return}
  if(kind==='l'){if(inCreator())prevStep();render();return}
  if(kind==='r'){if(inCreator())nextStep();render();return}
  if(kind==='select'){if(r&&r.sel)r.sel();render();return}
  if(kind==='start'){
    if(S.step==='team')startGame();
    else if(S.step==='dossier'&&!S.view)done();
    else if(inCreator()){const g=gate(S.a,'profession');if(g)toast(g);else goto('dossier')}
    if(!(window.BLG&&BLG.active))render();return}
}
function focusInput(i){const el=list.querySelector(`.row[data-i="${i}"] input`);if(el){el.focus();const n=el.value.length;try{el.setSelectionRange(n,n)}catch(e){}}}
// Buttons and keyboard are shared (engine/input.js). While the game screen is up every press goes to the engine; otherwise to the creator.
StudioInput.start({press:k=>window.BLG&&BLG.active?BLG.input(k):act(k),walking:()=>!!(window.BLG&&BLG.active),hold:(d,on)=>{if(window.BLG)BLG.hold(d,on)}});
// taps on rows
list.addEventListener('click',e=>{
  const row=e.target.closest('.row');if(!row)return;const i=+row.dataset.i;const r=rowAt(i);if(!r)return;
  const actEl=e.target.closest('[data-act]');
  if(e.target.tagName==='INPUT'){if(S.sel[S.step]!==i){S.sel[S.step]=i;list.querySelectorAll('.row.on').forEach(x=>x.classList.remove('on'));row.classList.add('on')}return}
  S.sel[S.step]=i;S.leaveArm=false;
  if(actEl){r[actEl.dataset.act]&&r[actEl.dataset.act]();if(!(window.BLG&&BLG.active))render(false);return}
  if(r.input){render(false);focusInput(i);return}
  if(r.a)r.a();
  if(!(window.BLG&&BLG.active))render(false);
});
list.addEventListener('input',e=>{const t=e.target,b=t.dataset.bind;if(!b)return;
  if(b==='name')S.a.name=t.value;else if(b==='back'){S.a.backstory=t.value;const d=detail.querySelector("p");if(d){d.textContent=t.value;drawBodies()}}else if(b.startsWith('bond'))S.a.bonds[+b.slice(4)].name=t.value;saveDraft()});
list.addEventListener('focusout',e=>{if(e.target.tagName==='INPUT')setTimeout(()=>{if(!list.contains(document.activeElement)||document.activeElement.tagName!=='INPUT')render(false)},0)});

// ambient: blink + lantern flicker
setInterval(()=>{if(S.step==='identity'&&!(window.BLG&&BLG.active)){drawBig(true);setTimeout(()=>drawBig(false),140)}},3200);
setInterval(()=>{if(S.step==='title'&&!(window.BLG&&BLG.active))drawLantern()},180);

window.BL={key:K,S,beginCase,PROFS,ITEMDEF,WEAP,specOf,profOf,derived,skillVal,newAgent,fromTemplate,drawPortrait,portraitURL,store,render,goto,toast,esc,pick,rnd,SKILLS,HAIRC,SKIN,OUTC};
render();
})();
