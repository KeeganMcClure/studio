// Life After items: every item in items.md (part of the bible) as data, with the numbers from spec 002 (8, 9).
// kind sets how it stacks (spec 002, 8): food, med, part and the small consumables up to 5 in a slot; ammo up to 30;
// weapons, tools, bags, keepsakes and finds don't stack. slots: bag squares it takes. food: hunger points (spec 002, 9).
// keeps: days before it spoils (0 = never in this slice). bag: extra slots when worn. Look-alike brands only. window.LAI.
(function () {
  var STACK = { food: 5, med: 5, part: 5, small: 5, ammo: 30, weapon: 1, tool: 1, bag: 1, keep: 1, find: 1, key: 1 };
  // [id, name, kind, slots, extra]
  var LIST = [
    // food and water
    ['beans', 'Farmstead canned beans', 'food', 1, { food: 40, can: 1 }],
    ['ravioli', "Chef Tony's ravioli", 'food', 1, { food: 40, can: 1 }],
    ['soda', 'Kola King soda', 'food', 1, { food: 8 }],
    ['water', 'Clear Springs water', 'food', 1, { food: 5 }],
    ['cereal', 'Crunch Bunch cereal', 'food', 1, { food: 20, keeps: 21 }],
    ['jerky', 'Beef jerky (Trail Boss)', 'food', 1, { food: 20 }],
    ['eggs', 'Fresh eggs', 'food', 1, { food: 30, keeps: 4 }],
    ['veg', 'Garden vegetables', 'food', 1, { food: 30, keeps: 4 }],
    ['rawmeat', 'Raw meat', 'food', 1, { food: 50, keeps: 1 }],
    ['berries', 'Wild berries', 'food', 1, { food: 20, keeps: 1 }],
    ['spoiled', 'Spoiled food', 'food', 1, { food: 15 }],
    // medicine and remedies
    ['bandage', 'Bandages', 'med', 1], ['alcohol', 'Rubbing alcohol', 'med', 1],
    ['painkillers', 'Painkillers (Relievo)', 'med', 1], ['antibiotics', 'Antibiotics', 'med', 1],
    ['splint', 'Splint kit', 'med', 1], ['firstaid', 'First aid kit', 'med', 2],
    ['cure', 'Unlabeled vials', 'med', 1], ['willowTea', 'Willow bark tea', 'med', 1], ['yarrow', 'Yarrow poultice', 'med', 1],
    // weapons (noise and wear from items.md; damage comes with part C)
    ['knife', 'Kitchen knife', 'weapon', 1, { noise: 'quiet', wears: 'fast' }],
    ['bat', 'Baseball bat (Slugger)', 'weapon', 1, { noise: 'low', wears: 'medium' }],
    ['nailbat', 'Nail bat', 'weapon', 1, { noise: 'low', wears: 'medium' }],
    ['pipe', 'Lead pipe', 'weapon', 1, { noise: 'low', wears: 'slow' }],
    ['fireaxe', 'Fire axe', 'weapon', 2, { noise: 'medium', wears: 'slow', force: 1 }],
    ['machete', 'Machete', 'weapon', 1, { noise: 'quiet', wears: 'medium' }],
    ['hatchet', 'Hatchet', 'weapon', 1, { noise: 'low', wears: 'medium' }],
    ['golfclub', 'Golf club', 'weapon', 1, { noise: 'low', wears: 'fast' }],
    ['shovel', 'Shovel', 'weapon', 2, { noise: 'low', wears: 'slow' }],
    ['hockey', 'Hockey stick', 'weapon', 1, { noise: 'low', wears: 'fast' }],
    ['pitchfork', 'Pitchfork', 'weapon', 2, { noise: 'low', wears: 'medium' }],
    ['cleaver', 'Meat cleaver', 'weapon', 1, { noise: 'quiet', wears: 'fast' }],
    ['rifle', 'Hunting rifle', 'weapon', 2, { noise: 'very loud', gun: 1, ammo: 'rifleAmmo' }],
    ['revolver', 'Revolver', 'weapon', 1, { noise: 'very loud', gun: 1, ammo: 'revolverAmmo' }],
    ['bow', 'Hunting bow', 'weapon', 2, { noise: 'quiet', gun: 1, ammo: 'arrows' }],
    ['shotgun', 'Pump shotgun', 'weapon', 2, { noise: 'very loud', gun: 1, ammo: 'shells' }],
    ['pistol', '9mm pistol', 'weapon', 1, { noise: 'very loud', gun: 1, ammo: 'pistolAmmo' }],
    // ammo: [fewest, most] in a box (items.md)
    ['rifleAmmo', 'Rifle rounds', 'ammo', 1, { box: [5, 10] }], ['revolverAmmo', 'Revolver rounds', 'ammo', 1, { box: [6, 12] }],
    ['arrows', 'Arrows', 'ammo', 1, { box: [4, 6] }], ['shells', 'Shotgun shells', 'ammo', 1, { box: [4, 8] }],
    ['pistolAmmo', '9mm rounds', 'ammo', 1, { box: [8, 15] }],
    // tools and light
    ['flashlight', 'Flashlight (Beamline)', 'tool', 1, { light: 1 }], ['batteriesD', 'D batteries', 'small', 1],
    ['crowbar', 'Crowbar', 'tool', 1, { force: 1 }], ['lockpicks', 'Lockpicks', 'tool', 1],
    ['hammer', 'Hammer', 'tool', 1, { force: 1 }], ['nails', 'Nails', 'part', 1, { box: [6, 16], stack: 40 }], ['canopener', 'Can opener', 'tool', 1],
    ['lighter', 'Lighter (Flint King)', 'tool', 1], ['radio', 'Battery radio', 'tool', 1], ['roadmap', 'Road map', 'tool', 1],
    ['fieldguide', 'Field guide', 'tool', 1, { teaches: ['willowTea', 'yarrow'] }], ['rod', 'Fishing rod', 'tool', 2],
    ['snare', 'Snare wire', 'tool', 1], ['seeds', 'Seed packets', 'small', 1], ['feed', 'Animal feed', 'small', 1],
    // bags
    ['fannypack', 'Fanny pack', 'bag', 1, { bag: 2 }], ['backpack', 'School backpack', 'bag', 1, { bag: 6 }],
    ['duffel', 'Duffel bag', 'bag', 1, { bag: 8, slow: 1 }], ['hikingpack', 'Hiking pack', 'bag', 1, { bag: 10 }],
    // vices and comforts
    ['cigarettes', 'Cigarettes (Marlo Reds)', 'small', 1], ['whiskey', 'Whiskey (Old Ridge)', 'small', 1],
    ['weed', 'Homegrown weed', 'small', 1], ['pills', 'Sleeping pills', 'med', 1],
    ['chocolate', 'Chocolate bar (Cocoa Joe)', 'food', 1, { food: 10 }],
    // crafting parts
    ['wood', 'Scrap wood', 'part', 1], ['ducttape', 'Duct tape', 'part', 1], ['rope', 'Rope', 'part', 1],
    ['rags', 'Rags', 'part', 1], ['bottle', 'Glass bottle', 'part', 1], ['gasoline', 'Gasoline', 'part', 1], ['cans', 'Tin cans', 'part', 1],
    // spec 004: metal scrap for the stove; a mattress for the real bed (2 slots, or dragged when there's no room)
    ['metal', 'Metal scrap', 'part', 1], ['mattress', 'Mattress', 'find', 2],
    // keepsakes and 1990s finds
    ['mixtape', 'Mixtape', 'keep', 1], ['photo', 'Family photo', 'keep', 1], ['drawing', "Kid's drawing", 'keep', 1],
    ['carkeys', 'Car keys', 'keep', 1], ['cassette', 'Cassette player (Soundwave)', 'find', 1], ['boombox', 'Boombox', 'find', 2],
    ['pocketpixel', 'Pocket Pixel', 'find', 1], ['cbradio', 'CB radio', 'find', 2], ['camera', 'Instant camera', 'find', 1],
    ['vhs', 'VHS tape', 'small', 1], ['cards', 'Sports cards', 'small', 1], ['batteriesAA', 'AA batteries', 'small', 1],
    ['quarters', 'Quarters', 'small', 1],
    // reading: a how-to magazine teaches one recipe (spec 002, 10)
    ['magFixer', 'Home Fixer magazine', 'find', 1, { teaches: ['nailBat'] }],
    ['magPrepper', 'Backyard Prepper magazine', 'find', 1, { teaches: ['canAlarm'] }],
    // a key to one lock (the name says which)
    ['key', 'Key', 'key', 1],
    // things you make (items.md, Crafting parts and first recipes): the recipe's Makes column as items to carry
    ['canalarm', 'Can alarm', 'tool', 1], ['torch', 'Torch', 'tool', 1, { burn: 120 }],
    ['firebomb', 'Firebomb', 'small', 1], ['ragbandage', 'Rag bandage', 'med', 1]
  ];
  // batteries (spec 002, 9): which cells a thing takes and how many hours a pair lasts
  var CELLS = { flashlight: ['batteriesD', 8], radio: ['batteriesD', 24], boombox: ['batteriesD', 6], cassette: ['batteriesAA', 6], pocketpixel: ['batteriesAA', 6] };
  // shorter names for the Bag's squares and cards, with the brand first as on the package (mockup 07)
  var SHORT = { bat: 'Slugger bat', flashlight: 'Beamline flashlight', painkillers: 'Relievo painkillers', jerky: 'Trail Boss jerky',
    lighter: 'Flint King lighter', cigarettes: 'Marlo Reds', whiskey: 'Old Ridge whiskey', chocolate: 'Cocoa Joe bar', beans: 'Farmstead beans',
    cassette: 'Soundwave player', water: 'Clear Springs water', cereal: 'Crunch Bunch cereal', soda: 'Kola King soda',
    hammer: 'Hammer', fireaxe: 'Fire axe', magFixer: 'Home Fixer', magPrepper: 'Backyard Prepper', batteriesD: 'D batteries', batteriesAA: 'AA batteries' };
  // what each thing is for, in a line or two (items.md's What it does, in plain words)
  var TEXT = {
    bandage: 'Stops bleeding and closes a deep cut.', alcohol: 'Cleans a wound so it doesn\'t get infected.', painkillers: 'Less slowdown from wounds for a day.',
    antibiotics: 'Treats an infected wound. Maybe slows a bite.', splint: 'Lets a broken arm or a bad ankle heal.', firstaid: 'Bandages, painkillers and antiseptic in one.',
    cure: 'Unlabeled vials. Someone said they stop a bite from turning you.', willowTea: 'A weak painkiller.', yarrow: 'A weak bleeding stop.', pills: 'A deep sleep, then slow and groggy.',
    ragbandage: 'A weaker bandage.',
    knife: 'Weak, but a sure quiet kill from behind.', bat: 'The all-rounder.', nailbat: 'Hits harder and leaves more wounds.', pipe: 'Heavy and tough.',
    fireaxe: 'Strong. Also forces doors.', machete: 'Fast. Long cuts, more bleeding.', hatchet: 'Also chops scrap wood.', golfclub: 'Long reach, breaks quickly.',
    shovel: 'Shoves a zombie back. Also digs a garden.', hockey: 'Light and quick, but weak.', pitchfork: 'The longest reach. Keeps them off you.', cleaver: 'A big hit, short reach.',
    rifle: 'Long range, big damage. Very loud.', revolver: 'Short range, quick. Very loud.', bow: 'Quiet. Arrows can be picked back up.', shotgun: 'Hits everything close. Very loud.',
    pistol: 'More shots before a reload, less damage. Very loud.',
    rifleAmmo: 'For the hunting rifle.', revolverAmmo: 'For the revolver.', arrows: 'For the hunting bow.', shells: 'For the pump shotgun.', pistolAmmo: 'For the 9mm pistol.',
    flashlight: 'Light at night, in a cone in front of you.', batteriesD: 'Power for the flashlight, the radio and the boombox.', crowbar: 'Forces locks.',
    lockpicks: 'Opens locks quietly.', hammer: 'Drives nails. Can force a lock.', nails: 'A nail bat takes 4. Each build that needs nails takes 4, and fixing a board takes 1.', canopener: 'Opens cans fast and quietly.', lighter: 'Lights fires, torches and cigarettes.',
    radio: 'A day\'s warning of weather and events.', roadmap: 'Shows the roads between sections.', fieldguide: 'Know-how for wild food and remedies.',
    rod: 'Catch fish at the lake.', snare: 'Set in the woods; check it the next day for meat.', seeds: 'Plant in a garden plot.', feed: 'Feeds hens and goats.',
    fannypack: '2 more slots.', backpack: '6 more slots.', duffel: '8 more slots, but every step takes 2 minutes.', hikingpack: '10 more slots.',
    cigarettes: 'A fast lift. A lit one can be seen at night.', whiskey: 'A big lift, but clumsy while drunk.', weed: 'A lift and calm. Trades very well.',
    wood: 'For torches, board-ups and the hideout\'s builds.', ducttape: 'Fixes a worn weapon or tool.', rope: 'For can alarms.', rags: 'For torches, firebombs and rag bandages.',
    bottle: 'For firebombs.', gasoline: 'For firebombs.', cans: 'For can alarms and the can alarm build.',
    metal: '4 make a stove at your hideout.', mattress: 'With 2 scrap wood, a real bed at your hideout.',
    mixtape: 'A cassette with a hand-written label.', photo: 'Someone\'s family, smiling.', drawing: 'A kid drew their house and the sun.',
    cassette: 'Music on the go. Runs on AA batteries.', boombox: 'Loud. Runs on D batteries.', pocketpixel: 'A handheld game. Runs on AA batteries.',
    cbradio: 'Talk to other survivors. Raiders can listen too.', camera: 'An instant photo of someone becomes a keepsake.', vhs: 'Needs a TV with power.',
    cards: 'Worthless now, but some people trade for them.', batteriesAA: 'Power for the cassette player and the Pocket Pixel.', quarters: 'Worthless now.',
    canalarm: 'Rattles when something walks into it.', torch: 'Light for 2 hours. Fire scares some of them off.', firebomb: 'A fire trap, or thrown fire. Very loud.'
  };
  // the first recipes (items.md; spec 002, 10). parts: [item, how many] used up; tools: kept. where: can't be made in town.
  var RECIPES = [
    { id: 'torch', name: 'Torch', parts: [['rags', 1], ['wood', 1]], tools: ['lighter'], makes: 'torch' },
    { id: 'weaponFix', name: 'Weapon fix', parts: [['ducttape', 1]], fix: 30, text: 'Puts back almost a third of a weapon or tool\'s wear. Jury-rig (Fixing 5) makes it like new.' },
    { id: 'nailBat', name: 'Nail bat', parts: [['bat', 1], ['nails', 4]], tools: ['hammer'], makes: 'nailbat', text: 'Hits harder. Wears the bat faster.' },
    { id: 'canAlarm', name: 'Can alarm', parts: [['cans', 3], ['rope', 1]], makes: 'canalarm' },
    { id: 'firebomb', name: 'Firebomb', parts: [['bottle', 1], ['gasoline', 1], ['rags', 1]], makes: 'firebomb' },
    { id: 'ragBandage', name: 'Rag bandage', parts: [['rags', 1], ['water', 1]], makes: 'ragbandage' },
    { id: 'gardenPlot', name: 'Garden plot', where: 'Built at your hideout.', text: 'Plant seed packets in spring and summer.' },
    { id: 'willowTea', name: 'Willow bark tea', where: 'Needs willow bark from the woods.', text: 'A weak painkiller.' },
    { id: 'yarrow', name: 'Yarrow poultice', where: 'Needs yarrow from the fields.', text: 'A weak bleeding stop.' }
  ];
  RECIPES.forEach(function (r) { r.parts = r.parts || []; r.tools = r.tools || []; if (!r.text && r.makes) r.text = TEXT[r.makes]; });
  var ITEMS = {};
  LIST.forEach(function (r) {
    var o = Object.assign({ id: r[0], name: r[1], kind: r[2], slots: r[3] }, r[4] || {});
    o.stack = o.stack || STACK[o.kind];
    o.short = SHORT[o.id] || o.name; o.text = TEXT[o.id] || '';
    if (CELLS[o.id]) { o.cell = CELLS[o.id][0]; o.hours = CELLS[o.id][1]; }
    // a wear mark: melee weapons and the tools that wear when you force a lock (spec 002, 7 and 8)
    o.wears = o.wears || (o.id === 'crowbar' || o.id === 'hammer' ? 'slow' : null);
    o.wearMark = !!(o.wears && !o.gun);
    ITEMS[o.id] = o;
  });
  // how much hunger a meal's worth is (a can of beans), for the food budget (spec 002, 6)
  var MEAL = 40;
  window.LAI = { ITEMS: ITEMS, STACK: STACK, MEAL: MEAL, RECIPES: RECIPES };
})();
