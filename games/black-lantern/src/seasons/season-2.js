// Black Lantern · seasons/season-2.js
// Season 2's data (spec 009, step 1; spec 027): its regular cases in queue order, then its agency cases ({id, at, finale}:
// the number of closed regular cases that unlocks each, and which is the finale) and Big Hat's lines for each unlock and
// the season's end, by how the finale ends. Set up the same way as seasons/season-1.js, from the secret arc in story/.
// None of these cases is built yet: a case listed here that isn't built simply doesn't pin, and an agency case that
// isn't built never unlocks (season.js checks the case exists).
// Season 2's board set (spec 024) comes later, as its own To do item; until then the board draws no season pieces and
// Big Hat's note reads MORE ON THE WAY while none of its cases is built (case-board.js).
registerSeason({n:2,
 regular:['still-life','sunrise-service','golden-years','high-water','phase-four','ghost-light'],
 agency:[{id:'lantern-04',at:2},{id:'lantern-05',at:4},{id:'lantern-06',at:6,finale:true}],
 text:{unlock:{'lantern-04':['Somebody pinned a picture on my board.','I want to know who. Then I want to know how she\'s in it.'],
  'lantern-05':['Weather service called. Weather service don\'t call.','Two suns over a lake in Michigan. Every July. One of \'em\'s lyin\'.'],
  'lantern-06':['No folder this time. It came in on its own.','It\'s got our address on it. Says opening night.']},end:{
  clean:['Season\'s over. Go home.','Cork\'s bare. I took every pin out myself and counted \'em. Counted \'em twice.','Couple dozen people woke up this mornin\' in their own beds and cried about it and don\'t know why.','...Next year somethin\' wet. I can feel it in my knee.'],
  costly:['Season\'s over. Go home.','Somebody\'s standin\' on a beach that ain\'t anywhere, holdin\' a door shut with their whole self.','I put their name on the plaque. Spelled it right. Checked it three times.','...Next year, I\'m gonna ask what\'s on the other side of all that water. I\'m gonna ask polite.'],
  worst:['Season\'s over. I think.','Woke up in my own chair with a pie in my lap. Pumpkin. I don\'t eat pumpkin.','Board\'s full again. I didn\'t pin it. You didn\'t pin it.','...Tide\'s comin\' in somewhere. I can hear it from here.']}},
 // every mark in the season (spec 025, step 7): each case's part B adds its own marks here as it's built
 marks:[]
});
