// Black Lantern · seasons/test-season.js · DEV BUILD ONLY
// A made-up test season for checking the season flow (spec 009, Done when): three stand-in regular cases and two
// stand-in agency cases, the second the finale, with small unlock counts so a test is quick. Nothing here is the real
// season's data. The build leaves this file out of Release (tools/build.js drops data-dev parts when STUDIO_CHANNEL is
// release), and even on Dev it only stands in for Season 1 while Dev: test season is switched on from the title.
// Each stand-in walks Still Harvest's town and ends from Start → Dev: finish case, through the real debrief.
(function(){
 const W='DEV ONLY · TEST SEASON';
 const card=(file,title,town,pin)=>({file,title,town,place:W,hook:['A stand-in case for the test season.','Start, then Dev: finish case, ends it.'],pin});
 // Case marks (spec 025): each stand-in sets one mark when it closes clean and one as it opens (G.fs.marks, kept only once
 // it closes), and reads two from the other stand-ins: a line from Big Hat that remembers, and a clue already in the
 // Case file with its red thread. Close one, and a red string runs from its keepsake spot to each card it marks.
 const stand=(id,c,marks={})=>registerCase({id,card:c,marks,
  opening:async()=>{const ties=caseTies(loadSeason(),id);
   await bigHatScene(async()=>{await say('BIG HAT','Stand-in case, '+c.title+'. Walk around, then Start, Dev: finish case.');
    if(ties.length)await say('BIG HAT','A line that remembers: this one ties back to '+ties.map(markCaseName).join(' and ')+'.')});
   G.mode='world';goMap('town',14,16,'up');
   (marks.reads||[]).forEach(m=>clueFromMark(m,'mark:'+m,'A stand-in clue, already found because of an earlier case.'));
   (marks.sets||[]).filter(x=>!x.ending).forEach(x=>setMark(x.id));
   checkpoint();await fade(0)},
  next:()=>'Start, then Dev: finish case.',items:{},quiet:false,
  label:()=>'clean',facts:l=>({label:l,clues:[],saved:0,overstep:stepName(),san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),items:[],choices:{},tried:[],lost:[]}),
  debrief:{clues:[],lines:{clean:[['BIG HAT','Stand-in closed. Sit.']]},stories:[{name:'Nothing happened',skill:'Persuade',verb:'sell it',pass:[['BIG HAT','Nothing happened. Good.']]}],weak:{name:'Kids',pass:[]}}});
 stand('test-a',card(91,'STAND-IN A','TESTVILLE','#7fbf6a'),{sets:[{id:'test.a-clean',ending:'clean'},{id:'test.a-kept'}],reads:['test.b-clean','test.c-kept']});
 stand('test-b',card(92,'STAND-IN B','TESTVILLE','#3fb8a8'),{sets:[{id:'test.b-clean',ending:'clean'},{id:'test.b-kept'}],reads:['test.a-clean','test.c-clean']});
 stand('test-c',card(93,'STAND-IN C','TESTVILLE','#d9772b'),{sets:[{id:'test.c-clean',ending:'clean'},{id:'test.c-kept'}],reads:['test.a-kept','test.b-kept']});
 stand('test-l1',card(1,'STAND-IN AGENCY','RECORDS','#7a1a18'),{reads:['test.a-clean','test.b-clean','test.c-clean']});
 stand('test-l2',card(2,'STAND-IN FINALE','RECORDS','#7a1a18'),{reads:['test.a-clean','test.b-clean','test.c-clean','test.a-kept','test.b-kept','test.c-kept']});
 registerSeason({id:'test',n:1,board:SEASONS[1]&&SEASONS[1].board,  // the stand-ins use Season 1's board set (spec 024)
  marks:['test.a-clean','test.a-kept','test.b-clean','test.b-kept','test.c-clean','test.c-kept'],  // every mark in the season (spec 025)
  regular:['test-a','test-b','test-c'],agency:[{id:caseById('lantern-01')?'lantern-01':'test-l1',at:1},{id:'test-l2',at:2,finale:true}],  // a built first agency case stands in for test-l1, so its real unlock can be tried (spec 014)
  text:{unlock:{'lantern-01':(SEASONS[1]&&SEASONS[1].text.unlock['lantern-01'])||[],'test-l1':['Test agency case. It pins on now.'],'test-l2':['Test finale. It pins on now.']},end:['Test season over.']}});
})();

// Reality shifts (spec 026): STAND-IN SHIFTS, a Dev-only case that uses all six tools, never shipped to Release.
// The south road out of town is a wrong door into a hallway that loops (a crack in the wall breaks it, or it breaks on
// its own on lap 3); coming back, the town has changed; a bell rings before its time and settles later in the Log;
// waiting at the sign loses time into night; and the lead's name and one of Big Hat's lines garble, then settle.
(function(){
 const SX={
  town:()=>{const M=MAPS.town(),b=mapState('town')==='b',F=G.flags;
   M.npcs=[];M.light=F.shiftNight?'night':'dusk';M.bg=b?'town-shifted':'town';M.name=b?'MARROW CREEK?':'MARROW CREEK';
   if(b)[[24,13],[25,13],[26,13],[24,14],[26,14]].forEach(([x,y])=>M.g[y][x]='T');  // a stand of trees where there was none
   M.O={'12,17':{id:'shiftSign',name:'SIGN',look:async()=>{
     if(b&&settleScene('bell','DUSK'))await say('','The church bell rings three times. You\'ve heard this exact sound before.');
     else await say('',b?'WELCOME TO MARROW CREEK. The paint is fresh. It was peeling an hour ago.':'WELCOME TO MARROW CREEK.')},
    opts:()=>F.shiftNight?[]:[{label:'Wait for dark',run:()=>lostTime(async()=>{F.shiftNight=1;goMap(G.map,G.x,G.y,G.dir,{restore:true})},'It\'s night. Nobody saw you go. Nothing in town has closed.')}],used:()=>!!F.shiftNight}};
   M.warps=shiftWarps('town');return M},
  hall:()=>{const W=14,H=7,g=mk(W,H,'.');rect(g,0,0,W,1,'T');rect(g,0,H-1,W,1,'T');rect(g,0,0,1,H,'T');rect(g,W-1,0,1,H,'T');rect(g,0,3,W,1,',');
   const O={'7,2':{id:'crack',name:'CRACK',look:'A crack in the hedge wall. Light on the other side that isn\'t the same light as here.',
    opts:()=>StudioShift.broken(G.fs.shift,'hall')?[]:[{use:'sweep',ok:async()=>{await say('','Behind the crack: the town, close enough to touch. The loop is broken.');breakLoop('hall')},fail:()=>say('','Just hedge.')}],used:()=>StudioShift.broken(G.fs.shift,'hall')}};
   return{name:'THE LONG HEDGE',w:W,h:H,g,O,npcs:[],warps:shiftWarps('hall'),light:'dusk',art:SHA,bg:'hall'}}};
 registerCase({id:'test-shift',card:{file:94,title:'STAND-IN SHIFTS',town:'TESTVILLE',place:'DEV ONLY · TEST SEASON',hook:['Every reality shift tool, on stand-in maps.','South out of town. Start, Dev: finish case.'],pin:'#c8a850'},
  maps:SX,marks:{reads:['test.a-clean','test.b-kept']},
  shifts:{states:{town:['a','b']},hub:'town',goals:['town'],garble:true,
   exits:{town:{'14,19':{to:'hall',x:1,y:3,dir:'right',wrong:true,notice:'hall',garble:true},'15,19':{to:'hall',x:1,y:3,dir:'right',wrong:true,notice:'hall',garble:true}},
    hall:{'0,3':{back:true,to:'town',x:14,y:17,dir:'up',shift:['town','b'],notice:'town'},
     '13,3':{loop:'hall',to:'hall',x:1,y:3,dir:'right',lapLine:'The hedge again. The same crack in it. You\'ve come round.',out:{to:'town',x:14,y:2,dir:'down',shift:['town','b']}}}}},
  opening:async()=>{await bigHatScene(async()=>{await say('BIG HAT','Stand-in shifts. Head south out of town and see what holds still.');
    await sayGarbled('BIG HAT','Names won\'t sit right for you in there. Mine included.')});
   G.mode='world';goMap('town',14,16,'down');
   await earlyScene('bell',()=>say('','A church bell rings three times. Nobody in town looks up.'));
   checkpoint();await fade(0)},
  next:()=>'Go south. Find the crack in the hedge, or keep walking.',items:{},quiet:false,
  label:()=>'clean',facts:l=>({label:l,clues:[],saved:0,overstep:stepName(),san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),items:[],choices:{},tried:[],lost:[]}),
  debrief:{clues:[],lines:{clean:[['BIG HAT','Shifts held. Sit.']]},stories:[{name:'Nothing happened',skill:'Persuade',verb:'sell it',pass:[['BIG HAT','Nothing happened. Good.']]}],weak:{name:'Kids',pass:[]}}});
 SEASONS.test.regular.push('test-shift');
})();
