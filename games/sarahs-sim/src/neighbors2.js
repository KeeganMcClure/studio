// Sarah's Sim: the other three neighbors' stories and sets (spec 008, part B; bible, Visitors, The block). Dot's is in
// visitors.js; this adds Marco and Jules, Priya (with Biscuit) and Theo to the same cast, with the same four beats:
// visits 1 to 3 are a chat and a story gig (250 coins), visit 2's gig unlocks the first piece of their set, visit 4 asks for
// their home (one big gig, 600), and when it's done the rest of the set unlocks. Visit 2's piece (Claude default, Dec 2):
// the rocking chair for Marco and Jules, the dog bed for Priya (it matches her visit 1 gig) and the studio easel for Theo.
// The set pieces are in sets.js. The chat lines are a Claude draft from the bible's beats. Outfit gigs dress them on the
// Style screen (visitors.js, SS.startOutfitGig).
(function () {
  // ---------- the stories (Claude draft lines from the bible's beats) ----------
  var V = SS.VISITORS;
  V['marco-jules'] = {
    name: 'MARCO & JULES', rel: 'The couple next door', short: 'Marco and Jules', they: true,
    story: [
      { lines: ['Hi! Sorry, we\'re behind the boxes. I\'m Marco,', 'this is Jules. We just moved in next door.', 'We\'ve been living out of boxes for a month.', 'We can\'t even find the couch.'],
        ask: ['Could you make us one cozy corner to sit in?', 'Just one spot that feels like home.'],
        gig: { kind: 'room', ask: 'One cozy corner to sit in, finally', where: 'Behind their wall of boxes', w: 5, d: 4, floor: 'planks', paper: 'cream', likes: ['seating', 'rug', 'lights'] } },
      { lines: ['We sat in that corner every night this week.', 'Jules says it\'s the first time it felt like', 'we live here now. So, about the rest of it.'],
        ask: ['Would you do the whole living room? A real', '"we live here now" room.'],
        gig: { kind: 'room', ask: 'A "we live here now" living room', where: 'Their front room', w: 6, d: 5, floor: 'planks', paper: 'sage', likes: ['seating', 'table', 'art'] },
        unlock: ['rocking-chair'] },
      { lines: ['Nothing fits Jules anymore, and Marco only', 'owns band shirts. The baby shower is soon.', 'We need to look like grown-ups. Ish.'],
        ask: ['Would you dress us both? Comfy for Jules,', 'and a dad look for Marco.'],
        gig: { kind: 'outfit', ask: 'Comfy for Jules, a dad look for Marco', where: 'For the baby shower',
          guests: [{ who: 'jules', name: 'JULES', likes: ['comfy', 'comfy-shoes', 'color'] }, { who: 'marco', name: 'MARCO', likes: ['warm', 'comfy-shoes', 'dark'] }] } },
      { lines: ['The baby\'s coming in a few weeks!', 'And the nursery is still a room full of boxes.', 'We\'re a little bit panicking.'],
        ask: ['Would you come over and make the nursery?', 'And maybe help us unpack the rest?'],
        gig: { kind: 'room', ask: 'The nursery, and the last boxes unpacked', where: 'Their nursery', w: 6, d: 5, floor: 'planks', paper: 'cream', likes: ['soft', 'rug', 'lights'], pay: 600, home: true },
        unlock: ['nursery-crib', 'cloud-mobile', 'cloud-rug'] }
    ],
    pool: ['Jules found the couch. It was in the bathroom.', 'We painted the nursery door yellow.', 'Marco is learning lullabies on the guitar.', 'Your cats stared at us through the window. We waved.', 'We finally unpacked the last box. It was mugs.', 'The baby kicks whenever the music\'s on.', 'Marco built the crib backward. Twice.', 'We hung your picture over the couch.'],
    gift: 'Marco and Jules brought you a little plant.'
  };
  V.priya = {
    name: 'PRIYA', rel: 'The nurse with Biscuit', short: 'Priya',
    story: [
      { lines: ['BISCUIT! Oh no, I\'m so sorry. He got loose', 'and ran straight into your yard. I\'m Priya,', 'from down the street. He thinks your yard is his.', 'Louie grumbled at him. Ralph just... left.'],
        ask: ['He\'s never had a proper bed. Would you', 'make him a spot of his own?'],
        gig: { kind: 'room', ask: 'A spot for Biscuit to curl up', where: 'Her living room, Biscuit\'s favorite', w: 4, d: 4, floor: 'planks', paper: 'honey', likes: ['soft', 'rug', 'warm'] } },
      { lines: ['Biscuit sleeps in it every day now. Thank you.', 'I work nights in the ER, and I realized', 'I own scrubs and one sad sweatshirt.'],
        ask: ['Would you help me look like a person on my', 'days off? Anything that isn\'t scrubs.'],
        gig: { kind: 'outfit', ask: 'Off-duty clothes that aren\'t scrubs', where: 'For her days off', guests: [{ who: 'priya', name: 'PRIYA', likes: ['comfy', 'color', 'comfy-shoes'] }] },
        unlock: ['dog-bed'] },
      { lines: ['After a night shift my head is so loud.', 'I get home at seven in the morning and I', 'can\'t switch off. Biscuit tries his best.'],
        ask: ['Could you make me a calm corner for winding', 'down after work?'],
        gig: { kind: 'room', ask: 'A calm corner to wind down after a night shift', where: 'Her bedroom window', w: 5, d: 4, floor: 'planks', paper: 'sage', likes: ['cool', 'soft', 'lights'] } },
      { lines: ['I slept eight hours! In a row! It was that', 'corner. So I\'m going to be greedy.', 'The rest of my bedroom is a mess.'],
        ask: ['Would you do the whole bedroom, and a', 'little reading nook? I\'d owe you forever.'],
        gig: { kind: 'room', ask: 'A calm bedroom and a reading nook', where: 'Priya\'s bedroom', w: 6, d: 5, floor: 'planks', paper: 'sage', likes: ['bed', 'books', 'cool'], pay: 600, home: true },
        unlock: ['blackout-curtains', 'calm-wingback', 'tea-cart'] }
    ],
    pool: ['Biscuit learned to sit. Mostly.', 'Long shift. Very long shift. I\'m fine!', 'Biscuit says hi to Louie. Louie does not.', 'I made tea and actually drank it hot.', 'The ER had a cat in today. Not as cute as yours.', 'Biscuit ate a sock. He\'s fine. The sock is not.', 'I read a whole chapter before bed!', 'Your yard smells like flowers. Biscuit agrees.'],
    gift: 'Priya brought you flowers on her way home from work.'
  };
  V.theo = {
    name: 'THEO', rel: 'The painter on the corner', short: 'Theo',
    story: [
      { lines: ['Oh. Hi. I\'m Theo, I paint, on the corner.', 'Sorry. I practiced this. I\'m selling at the', 'market this weekend, my first time, and', 'I don\'t know what painters wear. To be seen.'],
        ask: ['Would you help me pick an outfit for the', 'market? Something that says "buy my art"?'],
        gig: { kind: 'outfit', ask: 'An outfit for selling paintings at the market', where: 'For the weekend market', guests: [{ who: 'theo', name: 'THEO', likes: ['color', 'comfy-shoes', 'hat'] }] } },
      { lines: ['I sold four paintings. Four! People talked', 'to me and I talked back. Mostly about my', 'plants, but still. Now I want to paint more.'],
        ask: ['Could you set me up a spot by the window to', 'paint in? The light there is perfect.'],
        gig: { kind: 'room', ask: 'A spot by the window to paint in', where: 'His tiny studio', w: 4, d: 4, floor: 'planks', paper: 'cream', likes: ['art', 'lights', 'plants'] },
        unlock: ['studio-easel'] },
      { lines: ['I got into an art show. A real one, with', 'wine in little cups. Opening night is Friday.', 'I might actually faint.'],
        ask: ['Would you dress me for opening night?', 'Something sharp. I\'ll try not to faint in it.'],
        gig: { kind: 'outfit', ask: 'A sharp outfit for opening night', where: 'For his first art show', guests: [{ who: 'theo', name: 'THEO', likes: ['dark', 'dressy', 'warm'] }] } },
      { lines: ['The show went well. Someone wants to visit', 'my studio to see more work. My studio is', 'paint, plants and a mattress on the floor.'],
        ask: ['Would you turn it into a loft I could show', 'people? I\'ll paint you something, I promise.'],
        gig: { kind: 'room', ask: 'His studio into a gallery-ready loft', where: 'Theo\'s loft', w: 6, d: 6, floor: 'planks', paper: 'lilac', likes: ['art', 'seating', 'lights'], pay: 600, home: true },
        unlock: ['splatter-rug', 'gallery-rail', 'loft-daybed'] }
    ],
    pool: ['I talked to a stranger today. On purpose.', 'My fern has a name now. It\'s Gerald.', 'I painted your cats from memory. Badly.', 'Someone bought the blue one!', 'I\'m trying a new color. It\'s called "brave".', 'The light was perfect this morning.', 'I hung one of mine by the window. Like you said.', 'I bought a second plant. Gerald seems jealous.'],
    gift: 'Theo brought you a tiny painting of your home.'
  };
  SS.STORY_ORDER = ['dot', 'marco-jules', 'priya', 'theo'];

  // ---------- the looks of the people she dresses in outfit gigs ----------
  SS.GUEST_LOOKS = {
    jules: { look: { face: 'oval', eyes: 'lashes', eye: 3, nose: 'button', lips: 'smile', lip: 2, build: 'curvy', skin: 4, blush: true }, outfit: { hair: 'curls', shade: 1, top: { id: 'orange-rocks-tee', sw: 0 }, bottom: { id: 'straight-jeans', sw: 0 } } },
    marco: { look: { face: 'square', eyes: 'round', eye: 1, nose: 'straight', lips: 'smile', lip: 1, build: 'broad', skin: 3 }, outfit: { hair: 'fade', shade: 0, top: { id: 'orange-rocks-tee', sw: 1 }, bottom: { id: 'straight-jeans', sw: 1 } } },
    theo: { look: { face: 'long', eyes: 'round', eye: 2, nose: 'straight', lips: 'smile', lip: 3, build: 'slim', skin: 1, freckles: true }, outfit: { hair: 'shag', shade: 2, top: { id: 'orange-rocks-tee', sw: 2 }, bottom: { id: 'straight-jeans', sw: 2 } } },
    priya: { look: { face: 'oval', eyes: 'lashes', eye: 4, nose: 'button', lips: 'smile', lip: 2, build: 'slim', skin: 5 }, outfit: { hair: 'topknot', shade: 0, top: { id: 'orange-rocks-tee', sw: 3 }, bottom: { id: 'straight-jeans', sw: 0 } } }
  };
})();
