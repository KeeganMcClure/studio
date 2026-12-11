// Sarah's Sim private data: PLACEHOLDER ONLY (bible, Overview, Private data; spec 007, Privacy).
// Keegan's real words, notes, idle-life lists, hug and kiss variations, romance details and real people's names live
// only in his private project files. They never go in this repo. At the final build he saves the real file as
// src/private.js (git ignores it) with exactly this shape, and tools/build.js builds dist-private/ from it.
// Every field below is dummy text, so the game builds and its checks run without the real data.
window.SS_PRIVATE = {
  // the Coming soon board's hearts (spec 016, part D): in Keegan's private.js this line is on, without the //, so her copy sends
  // her hearts (only the card ids and a time) to its own address, where dist-private/_worker.js keeps them. It stays off here,
  // so the public and Dev builds never send anything.
  // soonSend: true,
  // the first-open gift card (spec 001, part A): lines in order, then who signed it
  christmas: { lines: ['Merry Christmas,', 'Sarah.'], sign: 'Keegan' },
  // for later specs; the placeholder keeps the shape so nothing breaks when they're built
  // idle Sarah (spec 006, part D): what she's in the middle of when Life opens. PLACEHOLDER: generic entries from the bible's
  // public summary (doomscrolling, painting, reading); phone: true means she's on her phone (its battery runs down)
  sarahIdle: {
    morning: [{ text: 'Scrolling on her phone', at: 'sofa', phone: true }, { text: 'Painting', at: 'easel' }],
    daytime: [{ text: 'Scrolling on her phone', at: 'sofa', phone: true }, { text: 'Reading', at: 'bookshelf' }],
    evening: [{ text: 'Scrolling on her phone', at: 'sofa', phone: true }, { text: 'Painting', at: 'easel' }],
    lateNight: [{ text: 'Scrolling in bed', at: 'bed', phone: true }]
  },
  // the note in a gift under the tree on Christmas morning (spec 009, part B; spec 007). PLACEHOLDER text only.
  treeNote: { lines: ['A placeholder note under the tree.'], sign: 'Keegan' },
  // Keegan's notes hidden around the home (spec 007, part C). Each row: id; lines and sign (the note itself); where (a few
  // words in the book, like "On her pillow"); at (the kind of piece it hides in: bed, dresser, sofa, bookshelf, fridge, desk,
  // frame, jar, coat, gift, chair); and either date: 'MM-DD' (findable from that day on) or month: n (the nth first-month
  // note, findable 3 x n days after her first day of play). PLACEHOLDER rows only: dummy text, two dates from the public spec.
  notes: [
    { id: 'pillow-jul', date: '07-10', at: 'bed', where: 'On her pillow', lines: ['A placeholder note.'], sign: 'Keegan' },
    { id: 'birthday', date: '08-31', at: 'bed', where: 'On her pillow', lines: ['A placeholder birthday note.'], sign: 'Keegan' },
    { id: 'first-1', month: 1, at: 'dresser', where: 'In a drawer', lines: ['A placeholder note.'], sign: 'Keegan' },
    { id: 'first-2', month: 2, at: 'sofa', where: 'Under a pillow', lines: ['A placeholder note.'], sign: 'Keegan' },
    { id: 'first-3', month: 3, at: 'frame', where: 'Behind a frame', lines: ['A placeholder note.'], sign: 'Keegan' },
    { id: 'first-4', month: 4, at: 'bookshelf', where: 'In a book', lines: ['A placeholder note.'], sign: 'Keegan' }
  ],
  // Keegan's idle life (spec 006, part D): what he's busy with at each time of day. Each entry: what the People card and his
  // bubble say, where he does it (a piece's Life use: desk, sofa, stove, bed, bookshelf, chair, tv), and busy: true for things
  // he can't stop (her together action waits until he's done). PLACEHOLDER: generic entries from the bible's public summary
  // (Play, Idle life: cooking, school work, gaming, reading, couch time, sleeping). The real list is in the private files.
  idleLife: {
    morning: [{ text: 'Making coffee', at: 'stove' }, { text: 'Doing school work', at: 'desk' }, { text: 'Reading', at: 'bookshelf' }],
    daytime: [{ text: 'In class', at: 'desk', busy: true }, { text: 'Doing school work', at: 'desk' }, { text: 'Gaming', at: 'sofa' }],
    evening: [{ text: 'Cooking dinner', at: 'stove' }, { text: 'Gaming', at: 'sofa' }, { text: 'Reading', at: 'bookshelf' }],
    lateNight: [{ text: 'Gaming', at: 'sofa' }, { text: 'Sleeping', at: 'bed' }]
  },
  // together moments (Keegan's call, Dec 7; together.js). PLACEHOLDER: every moment off, dummy words, no pictures and an
  // empty after list, so the public build has the systems and plays none of them. The real block is in the private files.
  // on: which moments play. nightIn: its label in Keegan's bubble, his ask lines and her two answers, and the line on the
  // fade. cats: what they say when shooed and at the door. after: the end scenes in play (ids from together.js). giggle and
  // rest: lines in two of them. pages: memory book page names by id. art: which picture in romanceArt each slot uses.
  romance: {
    on: {},
    nightIn: { label: 'Placeholder', ask: ['A placeholder ask?'], yes: 'Yes', no: 'No', line: ['A placeholder line.'] },
    cats: { shoo: ['...'], door: ['...', '...'] },
    after: [],
    giggle: ['...'],
    rest: { line: '...' },
    // the small touches (touches.js): lines when one taps the other, a few short lines, and how often (minutes; a chance)
    pat: { her: ['...'], him: ['...'] },
    flirt: ['...'],
    lines: { look: '...', dance: '...', smooch: '...', box: '...', keyboard: '...', hostage: '...', bed: '...', five: '...', win: '...' },
    // kisses and cuddles (cuddles.js): a line for the quick kiss; how often each variation plays
    peck: ['...'],
    // more moments (moments.js): notes on a piece of a kind ({ at, lines, startsNightIn }), texts, a label in his bubble
    notes: [],
    texts: [],
    shower: { label: '...' },
    pacing: { tapMins: 60, tapChance: .5, idleMin: 10, idleMax: 20, longKiss: .3, longSecs: 6, peck: .6, ralphJoins: .5 },
    // where a sofa picture's hips and his middle are, in its own pixels (cuddles.js)
    artFit: {},
    pages: {},
    art: {}
  },
  romanceArt: {},
  hugs: ['A warm hug.'],
  kisses: ['A kiss.'],
  // real friends and family who visit (spec 008, part D). Each row: id, name, rel (a few words on the knock card), look and
  // outfit in the Creator's shape (spec 003), pool (their chat lines), gift (the line when they bring one). PLACEHOLDER rows
  // only: dummy people with dummy lines. The real people, with their names and photos, are in Keegan's private files.
  // what real people say at a party (party.js; party-guests prompt, Dec 11): a pool per holiday (the ids in party.js's DAYS:
  // christmas, newyear, valentines, ...), plus any for every party and Invite over. A row's own party pool comes first, then
  // its group's. PLACEHOLDER lines only.
  party: { christmas: ['A placeholder Christmas party line.'], newyear: ['A placeholder New Year line.', 'Another placeholder New Year line.'], any: ['A placeholder party line for anyone.', 'Another placeholder party line.'] },
  people: [
    { id: 'friend', name: 'A friend', rel: 'A placeholder friend', look: { face: 'oval', eyes: 'round', eye: 2, nose: 'button', lips: 'smile', lip: 1, build: 'slim', skin: 3 },
      outfit: { hair: 'curls', shade: 3, top: { id: 'plain-tee', sw: 3 }, bottom: { id: 'straight-jeans', sw: 1 } }, pool: ['A placeholder line.', 'Another placeholder line.', 'A third placeholder line.'],
      // optional: their own lines at a party (party-guests prompt, Dec 11); without it, the general party pool below
      party: ['A placeholder party line.', 'Another placeholder party line.'],
      // optional art block (Job 6): the picture layers they draw from when every one has a picture; otherwise the look above
      // plays. body, skin, head, face (drawn for that head), hair (id, tint, hi), beard and beardTint, clothes (wardrobe ids
      // in the outfit's shape; glasses and hoops stay code extras). PLACEHOLDER: generic ids, nobody real
      art: { body: 'sarah', skin: 3, head: 'head-round-w', face: 'face-bright-smile', hair: { id: 'pixie', tint: '#4a3a30', hi: '#9a9a9a' },
        clothes: { top: { id: 'plain-tee', sw: 3 }, bottom: { id: 'straight-jeans', sw: 1 }, shoes: { id: 'sneakers', sw: 0 }, glasses: { id: 'clear-glasses', sw: 0 } } } },
    { id: 'family', name: 'Family', rel: 'Placeholder family', look: { face: 'round', eyes: 'almond', eye: 1, nose: 'button', lips: 'smile', lip: 0, build: 'slim', skin: 1 },
      outfit: { hair: 'bob', shade: 0, top: { id: 'plain-tee', sw: 1 }, bottom: { id: 'soft-joggers', sw: 0 } }, pool: ['A placeholder family line.', 'Another placeholder family line.'] },
    // a real friend with a four-visit story and a set (spec 008 part D). PLACEHOLDER: a dummy friend with a dummy story, so the
    // checks can play it. story: 4 steps of { lines, ask, gig: { ask, where, w, d, floor, paper, likes } }; every gig is a room
    // gig at 250, and step 4 is the bigger room at their place across town. set: the catalog set their story unlocks.
    // thanks: the line when the rest of the set unlocks. The real friend's row is in Keegan's private files.
    { id: 'story-friend', name: 'A story friend', rel: 'A placeholder friend with a story', look: { face: 'heart', eyes: 'round', eye: 4, nose: 'button', lips: 'smile', lip: 2, build: 'slim', skin: 2 },
      outfit: { hair: 'curls', shade: 5, top: { id: 'plain-tee', sw: 0 }, bottom: { id: 'straight-jeans', sw: 2 } }, pool: ['A placeholder story friend line.', 'Another placeholder line.'],
      set: 'curio', thanks: 'A placeholder thank-you line.',
      story: [
        { lines: ['Placeholder visit 1, line one.', 'Placeholder visit 1, line two.'], ask: ['A placeholder ask for gig 1?'],
          gig: { ask: 'Placeholder gig 1', where: 'Their place', w: 4, d: 3, floor: 'planks', paper: 'cream', likes: ['seating', 'lights'] } },
        { lines: ['Placeholder visit 2, line one.', 'Placeholder visit 2, line two.'], ask: ['A placeholder ask for gig 2?'],
          gig: { ask: 'Placeholder gig 2', where: 'Their place', w: 4, d: 3, floor: 'planks', paper: 'sage', likes: ['books', 'table'] } },
        { lines: ['Placeholder visit 3, line one.', 'Placeholder visit 3, line two.'], ask: ['A placeholder ask for gig 3?'],
          gig: { ask: 'Placeholder gig 3', where: 'Their place', w: 4, d: 4, floor: 'planks', paper: 'honey', likes: ['plants', 'warm'] } },
        { lines: ['Placeholder visit 4, line one.', 'Placeholder visit 4, line two.'], ask: ['A placeholder ask for the big room?'],
          gig: { ask: 'Placeholder big room', where: 'Their place across town', w: 7, d: 6, floor: 'planks', paper: 'cream', likes: ['seating', 'table', 'lights'] } }
      ] },
    // a group (spec 008 part D, Group visits and more stories): members names 2 to 4 grown-up rows, who knock as one visit with
    // one chat and one gig; each pool or story line says who's talking ({ who: '<member id>', line }). Now and then one grown-up
    // comes alone with their own pool. A kid row (kid: true, groups: [group ids]) never knocks alone: it tags along with one of
    // its groups at random. day: the day of Life the group's story starts. PLACEHOLDER: two dummy grown-ups and a dummy child,
    // with a dummy four-visit story and the Kitchen set, so the checks can play a group knock and a group story.
    { id: 'grown-up-a', name: 'Grown-up A', rel: 'A placeholder grown-up', look: { face: 'round', eyes: 'round', eye: 3, nose: 'button', lips: 'smile', lip: 1, build: 'slim', skin: 5 },
      outfit: { hair: 'straight', shade: 2, top: { id: 'plain-tee', sw: 1 }, bottom: { id: 'straight-jeans', sw: 0 } }, pool: ['A placeholder line from grown-up A.', 'Another line from grown-up A.'] },
    { id: 'grown-up-b', name: 'Grown-up B', rel: 'A placeholder grown-up', look: { face: 'square', eyes: 'almond', eye: 1, nose: 'button', lips: 'smile', lip: 0, build: 'sturdy', skin: 7, gender: 'man' },
      outfit: { hair: 'crop', shade: 0, top: { id: 'plain-tee', sw: 2 }, bottom: { id: 'straight-jeans', sw: 1 } }, pool: ['A placeholder line from grown-up B.', 'Another line from grown-up B.'] },
    { id: 'little-one', name: 'Little one', rel: 'A placeholder kid', kid: true, groups: ['placeholder-family'], look: { face: 'round', eyes: 'round', eye: 2, nose: 'button', lips: 'smile', lip: 2, build: 'slim', skin: 6, age: 'kid', gender: 'woman' },
      outfit: { hair: 'kid-bob', shade: 1, top: { id: 'plain-tee', sw: 3 }, bottom: { id: 'soft-joggers', sw: 0 } }, pool: ['A placeholder kid line.'],
      // a kid's art block can name a kid hair picture (kid-bob, kid-bowl) instead of the code cap (hair: { cap: true, tint })
      art: { body: 'kid-g', skin: 6, head: 'head-round-kid-g', face: 'face-kid-girl', hair: { id: 'kid-bob', tint: '#3d3038' },
        clothes: { top: { id: 'kid-tee', sw: 0 }, bottom: { id: 'kid-jeans', sw: 0 }, shoes: { id: 'kid-sneakers', sw: 0 } } } },
    { id: 'little-two', name: 'Little two', rel: 'A placeholder kid', kid: true, groups: ['placeholder-family'], look: { face: 'round', eyes: 'round', eye: 1, nose: 'button', lips: 'smile', lip: 0, build: 'slim', skin: 5, age: 'kid', gender: 'man' },
      outfit: { hair: 'kid-bowl', shade: 3, top: { id: 'plain-tee', sw: 0 }, bottom: { id: 'soft-joggers', sw: 1 } }, pool: ['Another placeholder kid line.'],
      art: { body: 'kid-b', skin: 5, head: 'head-round-kid-b', face: 'face-kid-boy', hair: { id: 'kid-bowl', tint: '#5a3b2b' },
        clothes: { top: { id: 'kid-tee', sw: 1 }, bottom: { id: 'kid-jeans', sw: 0 }, shoes: { id: 'kid-sneakers', sw: 0 } } } },
    { id: 'placeholder-family', name: 'The placeholders', rel: 'A placeholder family', members: ['grown-up-a', 'grown-up-b'], day: 3,
      pool: [{ who: 'grown-up-a', line: 'A placeholder group line.' }, { who: 'grown-up-b', line: 'A placeholder reply.' }, { who: 'little-one', line: 'A placeholder kid line.' }, { who: 'grown-up-a', line: 'One more placeholder line.' }],
      set: 'kitchen', thanks: 'A placeholder thank-you from the group.',
      story: [
        { lines: [{ who: 'grown-up-a', line: 'Placeholder group visit 1.' }, { who: 'grown-up-b', line: 'Placeholder reply 1.' }], ask: [{ who: 'grown-up-a', line: 'A placeholder ask for gig 1?' }],
          gig: { ask: 'Placeholder group gig 1', where: 'Their place', w: 4, d: 3, floor: 'planks', paper: 'cream', likes: ['table', 'lights'] } },
        { lines: [{ who: 'grown-up-b', line: 'Placeholder group visit 2.' }, { who: 'grown-up-a', line: 'Placeholder reply 2.' }], ask: [{ who: 'grown-up-b', line: 'A placeholder ask for gig 2?' }],
          gig: { ask: 'Placeholder group gig 2', where: 'Their place', w: 4, d: 3, floor: 'planks', paper: 'sage', likes: ['plants', 'warm'] } },
        { lines: [{ who: 'grown-up-a', line: 'Placeholder group visit 3.' }, { who: 'grown-up-b', line: 'Placeholder reply 3.' }], ask: [{ who: 'grown-up-a', line: 'A placeholder ask for gig 3?' }],
          gig: { ask: 'Placeholder group gig 3', where: 'Their place', w: 4, d: 4, floor: 'planks', paper: 'honey', likes: ['seating', 'books'] } },
        { lines: [{ who: 'grown-up-b', line: 'Placeholder group visit 4.' }, { who: 'grown-up-a', line: 'Placeholder reply 4.' }], ask: [{ who: 'grown-up-b', line: 'A placeholder ask for the big room?' }],
          gig: { ask: 'Placeholder big family room', where: 'Their place across town', w: 7, d: 6, floor: 'planks', paper: 'cream', likes: ['seating', 'table', 'lights'] } }
      ] }
  ]
};
