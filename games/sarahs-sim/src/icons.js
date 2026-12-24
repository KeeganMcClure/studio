// Every small icon on the tabs, the Start menu, the action bubble and the memory book (Keegan, Dec 24: the old one-color shapes were
// hard to read on a phone). Color with a dark outline, drawn here in code, no picture files. Rows of letters, one letter a game
// pixel ('.' is clear). SS.pic centers one in a box; a heart turns white on a rose button, so it never fades into it.
(function () {
  var SS = window.SS;
  var COL = { k: '#3b2430', j: '#6b4250', n: '#ffd9e2', h: '#c0602f', H: '#e58f52', d: '#8f3f22', s: '#f9d9c4', o: '#ee8a3c', O: '#f9b06a', D: '#c4642e', b: '#5f83b5', J: '#8fb0d6', B: '#44618f', w: '#fffaf0', x: '#ffffff', g: '#d9cfc4', y: '#f3d38a', Y: '#fbe9b8', z: '#d0a052', t: '#5fa398', T: '#93cbbf', u: '#437f77', l: '#a987cf', L: '#cdb4e8', m: '#7f60a8', r: '#e46f8b', R: '#f9b3c4', q: '#b44f63', e: '#5f9a54', E: '#8fc47b', f: '#437a47', a: '#bfe0f0', c: '#c9dcee', p: '#c08a56', P: '#e0b684', Q: '#8e5a37', i: '#c4604f', I: '#963f38', V: '#dcd9df', G: '#a19aa0' };
  var PIC = SS.PICS = {
    hair: ['....kkkkkkk....', '..kkHHHhhhhkk..', '.khHHHhhhhhhhk.', '.khHhhhhhhhhhk.', 'khhhhhdddhhhhhk', 'khhdddsssdddhhk', 'khhdsksssksdhhk', 'khhdsssssssdhhk', 'khhdsssssssdhhk', 'khhhdsssssdhhhk', 'khhhkdddddkhhhk', '.khhk.....khhk.', '..kk.......kk..'],
    tops: ['....kkk...kkk....', '..kkOookkkoookk..', '.kOoooooooooooDk.', 'kOoooooooooooooDk', 'kOookoooooookoDDk', 'kOokkoooooookkDDk', '.kk.kOooooDDk.kk.', '....kOooooDDk....', '....kOooooDDk....', '....kOooooDDk....', '....kOooooDDk....', '....kkkkkkkkk....'],
    bottoms: ['.kkkkkkkkk.', '.kJJJyJJJk.', '.kkkkkkkkk.', '.kJbbBbbBk.', '.kJbbBbbBk.', '.kJbbkJbBk.', 'kJbbBkJbbBk', 'kJbBk.kJbBk', 'kJbBk.kJbBk', 'kJbBk.kJbBk', 'kJbBk.kJbBk', 'kccck.kccck', 'kkkkk.kkkkk'],
    dresses: ['....k.....k....', '....kk...kk....', '....klkkklk....', '....kLlllmk....', '....kLlllmk....', '.....kyyyk.....', '....kLlllmk....', '...kLlllllmk...', '..kLlllLlllmk..', '..kLllLllllmk..', '.kLlllLllllmmk.', '.kLllLlllllmmk.', '.kkkkkkkkkkkkk.'],
    shoes: ['.kkkkkk..........', '.kTttttk.........', '.kTttttwkk.......', '.kTtttttwtkk.....', '.kTttttttwtwkkk..', '.kTttttttttttwwk.', 'kkuuuttttttttwwwk', 'kwwwwwwwwwwwwwwwk', 'kggggggggggggggwk', '.kkkkkkkkkkkkkkk.'],
    extras: ['.....kkkkkkk.....', '....kYYyyyyzk....', '....kYyyyyyzk....', '....krrrrrrqk....', '.kkkkrrrrrrqkkkk.', 'kYYyyyyyyyyyyyzzk', '.kkkkkkkkkkkkkkk.', '.................', '..kkkkkk.kkkkkk..', '..kawaakkkawaak..', '..kaaaak.kaaaak..', '...kkkk...kkkk...'],
    heart: ['..kkk...kkk..', '.krrrk.krrrk.', 'krRRrrkrrrrqk', 'krRrrrrrrrrqk', 'krrrrrrrrrrqk', 'krrrrrrrrrrqk', '.krrrrrrrrqk.', '..krrrrrrqk..', '...krrrrqk...', '....krrqk....', '.....kqk.....', '......k......'],
    giftbig: ['...kkk...kkk...', '..kyyyk.kyyyk..', '..kykyykyykyk..', '...kkkyyykkk...', 'kkkkkkkkkkkkkkk', 'kEEEEEyyyeeeefk', 'kkkkkkkkkkkkkkk', '.kEeeeyyyeeefk.', '.kEeeeyyyeeefk.', '.kEeeeyyyeeefk.', '.kEeeeyyyeeefk.', '.kkkkkkkkkkkkk.'],
    seating: ['..kkkkkkkk..', '.ktTTTTTTtk.', '.ktttttttuk.', '.ktttttttuk.', 'kkkttttttkkk', 'kTtkTTTTkTuk', 'kTtkttttktuk', 'kTtkkkkkktuk', 'kTttttttttuk', 'kkkkkkkkkkkk', '.kk......kk.'],
    tables: ['kkkkkkkkkkkkk', 'kPPPPPPPPPPpk', 'kpppppppppppk', 'kkkkkkkkkkkkk', '.kPk.....kpk.', '.kPk.....kpk.', '.kPk.....kpk.', '.kPk.....kpk.', '.kPk.....kpk.', '.kkk.....kkk.'],
    beds: ['kk...........', 'kPk..........', 'kpk..........', 'kpkkkkk......', 'kpkwwwwkkkkkk', 'kpkwwwgkRrrrk', 'kpkkkkkRrrrrk', 'kprrrrrrrrrqk', 'kkkkkkkkkkkkk', 'kpk.......kpk', 'kkk.......kkk'],
    storage: ['kkkkkkkkkkkk', 'kPPPPPPPPPpk', 'kkkkkkkkkkkk', 'kPppppppppQk', 'kPpppyypppQk', 'kkkkkkkkkkkk', 'kPppppppppQk', 'kPpppyypppQk', 'kkkkkkkkkkkk', 'kk........kk'],
    lights: ['...kkkkk...', '..kYYyyyk..', '..kYyyyzk..', '.kYyyyyyzk.', '.kYyyyyyzk.', 'kkkkkkkkkkk', '....kpk....', '....kpk....', '....kpk....', '..kkkkkkk..', '..kpppppk..', '..kkkkkkk..'],
    plants: ['...kkk.kkk..', '..keEkkEek..', '.kkeekkeekk.', 'kEekkeekkeek', 'keeekeekeeek', '.kkeefeeekk.', '...kkffkk...', '..kkkkkkkk..', '..kOooooDk..', '..kkkkkkkk..', '...kOooDk...', '...kOooDk...', '...kkkkkk...'],
    rugs: ['..k.k.k.k.k.k', '..kkkkkkkkkkk', '..krrrrrrrrrk', '..krwwwwwwwrk', '.krwyyyyywrk.', '.krwyyyyywrk.', 'krwwwwwwwrk..', 'krrrrrrrrrk..', 'kkkkkkkkkkk..', 'k.k.k.k.k.k..'],
    wall: ['kkkkkkkkkkkkk', 'kYyyyyyyyyyzk', 'kykkkkkkkkkzk', 'kykaaaayyakzk', 'kykaeaayyakzk', 'kykeeeaaeakzk', 'kykeeeeeeekzk', 'kykkkkkkkkkzk', 'kyzzzzzzzzzzk', 'kkkkkkkkkkkkk'],
    decor: ['....k....', '...kok...', '..koyok..', '..koYok..', '...kok...', '..kkkkk..', '..kwwgk..', '..kwwgk..', '..kwwgk..', 'kkkwwgkkk', 'kzyyyyyzk', '.kkkkkkk.'],
    recent: ['...kkkkkk...', '..kwwwwwwk..', '.kwwwkkwwwk.', 'kwwwwkkwwwwk', 'kwwwwkkwwwwk', 'kwwwwkkkkwwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwgk', '.kwwwwwwwgk.', '..kwwwwggk..', '...kkkkkk...'],
    stored: ['kkkkkkkkkkkkk', 'kPPPPPPPPPPpk', 'kkkkkkkkkkkkk', '.kPpppppppQk.', '.kPppwwwppQk.', '.kPpppppppQk.', '.kPpppppppQk.', '.kPpppppppQk.', '.kPpppppppQk.', '.kkkkkkkkkkk.'],
    holiday: ['..kkk...kkk..', '.kyyyk.kyyyk.', '.kykyykyykyk.', '..kkkyyykkk..', 'kkkkkkkkkkkkk', 'kEeeeyyyeeefk', 'kkkkkkkkkkkkk', '.kEeeyyyeefk.', '.kEeeyyyeefk.', '.kEeeyyyeefk.', '.kEeeyyyeefk.', '.kkkkkkkkkkk.'],
    room: ['........kkk........', '.....kkkRkrkkk.....', '..kkkRRRRkrrrrkkk..', 'kkRRRRRRRkrrrrrrrkk', 'kRRRRRRRRkrrrrrrrrk', 'kRRRRRRRRkrrrrrrrrk', 'kRRRRRRRkkkrrrrrrrk', 'kRRRRkkkPPPkkkrrrrk', 'kRkkkPPPPPPPPPkkkrk', 'kkPPPPPPPPPPPPPPPkk', '..kkkPPPPPPPPPkkk..', '.....kkkPPPkkk.....', '........kkk........'],
    wallb: ['kkkkkkkkkkkkkkkkk', 'kiiiigiiiiigiiiik', 'kiiiigiiiiigiiiik', 'kgggggggggggggggk', 'kiigiiiigiiiigiik', 'kiigiiiigiiiigiik', 'kgggggggggggggggk', 'kiiiigiiiiigiiiik', 'kiiiigiiiiigiiiik', 'kgggggggggggggggk', 'kiigiiiigiiiigiik', 'kiigiiiigiiiigiik', 'kkkkkkkkkkkkkkkkk'],
    door: ['kkkkkkkkkkk', 'kPpppppppQk', 'kPkkkkkkkQk', 'kPkaakaakQk', 'kPkaakaakQk', 'kPkkkkkkkQk', 'kPpppppppQk', 'kPpppppyyQk', 'kPpppppyyQk', 'kPpppppppQk', 'kPpppppppQk', 'kPpppppppQk', 'kkkkkkkkkkk'],
    window: ['kkkkkkkkkkkkkkk', 'kwwwwwwwwwwwwwk', 'kwaaaaawaaaaawk', 'kwaxxaawaxxaawk', 'kwaxaaawaxaaawk', 'kwaaaaawaaaaawk', 'kwwwwwwwwwwwwwk', 'kwaaaaawaaaaawk', 'kwaaaaawaaaaawk', 'kwaaaaawaaaaawk', 'kwwwwwwwwwwwwwk', 'kkkkkkkkkkkkkkk'],
    floor: ['.........k.........', '.......kkQkk.......', '......kQppppk......', '....kkQppppQPkk....', '...kQppppQPPPPQk...', '.kkQppppQPPPPQppkk.', 'kQppppQPPPPQppppQPk', '.kkppQPPPPQppppQkk.', '...kPPPPQppppQPk...', '....kkPQppppQkk....', '......kpppQPk......', '.......kkQkk.......', '.........k.........'],
    paper: ['kkkkkkkkkkkkkkk', 'kRrrrrrrrrrrrqk', 'krrrrrrrrrrrrqk', 'kkkkkkkkkkkkkkk', '..kwrwwrwwrwk..', '..kwrwwrwwrwk..', '..kwrwwrwwrwk..', '..kwrwwrwwrwk..', '..kwrwwrwwrwk..', '..kwrwwrwwrwk..', '..kwrwwrwwrwk..', '..kwrwwrwwrwk..', '..kkkkkkkkkkk..'],
    stairs: ['............kkkkk', '............kPPQk', '............kppQk', '........kkkkkpppk', '........kPPppppQk', '........kppppppQk', '....kkkkkpppppppk', '....kPPppppppppQk', '....kppppppppppQk', 'kkkkkpppppppppppk', 'kPPppppppppppppQk', 'kppppppppppppppQk', 'kkkkkkkkkkkkkkkkk'],
    erase: ['.....kkkkkkkkk.', '....kRRRRkJJJbk', '...kRRRRkJJJbBk', '..kRRRRkJJJbBBk', '.kkkkkkkkkkbBBk', '.krrrrrkbbbkBk.', '.krrrrrkbbbkk..', '.kkkkkkkkkkk...', '...............', 'k.kk.k.........'],
    ybeds: ['..krk...kyk..krk.', '.krrrk.kyyykkrrrk', '..krk...kyk..krk.', '...f.....f....f..', '..eee...eee..eee.', 'kkkkkkkkkkkkkkkkk', 'kQQQQQQQQQQQQQQQk', 'kkkkkkkkkkkkkkkkk', 'kPpppppppppppppQk', 'kPpppppppppppppQk', 'kkkkkkkkkkkkkkkkk'],
    ypaths: ['..kkkkkkkkkkkkk..', '.keeeeeeeeYYeeek.', 'keeeeeeeeYYYeeeek', 'keeeeeeeYYYeeeeek', 'keeeeeYYYYeeeeeek', 'keeeeeYYYYYeeeeek', 'keeeeeeYYYYYYeeek', 'keeeeeeeYYYYYYeek', 'keeeeeeYYYYYYYeek', '.keeeYYYYYYYeeek.', '..kkkkkkkkkkkkk..'],
    yfences: ['..k...k...k...k..', '.kwk.kwk.kwk.kwk.', 'kwwgkwwgkwwgkwwgk', 'kwwgkwwgkwwgkwwgk', 'kwwwgwwwgwwwgwwwk', 'kwwgkwwgkwwgkwwgk', 'kwwgkwwgkwwgkwwgk', 'kwwgkwwgkwwgkwwgk', 'kwwwgwwwgwwwgwwwk', 'kwwgkwwgkwwgkwwgk', 'kwwgkwwgkwwgkwwgk', 'kkkkkkkkkkkkkkkkk'],
    ydecor: ['..........kkk....', '.........kookk...', '...kkkkkkkoookk..', '..kaaaaaaaaaaak..', '..kVVVVVVVVVGGk..', '...kkkkVVGkkkk...', '......kVVGk......', '......kVVGk......', '......kVVGk......', '....kkkkkkkkk....', '....kVVVVVVGk....', '....kkkkkkkkk....'],
    ystruct: ['.......k.......', '.....kkikk.....', '...kkiiiiikk...', '.kkiiiiiiiiikk.', 'kiiiiiiiiiiiiIk', 'kkkkkkkkkkkkkkk', '.kPpppppppppQk.', '.kPkkkkpkkkpQk.', '.kPkQQkpkakpQk.', '.kPkQQkpkkkpQk.', '.kPkQQkppppppk.', '.kkkkkkkkkkkkk.'],
    yseeds: ['kkkkkkkkkkk', 'kYYYYYYYYzk', 'kkkkkkkkkkk', 'kwwwwrwwwwk', 'kwwwryrwwwk', 'kwwwwrwwwwk', 'kwwwwewwwwk', 'kwwewewewwk', 'kwwweeewwwk', 'kwwwwewwwwk', 'kwwwwwwwwwk', 'kkkkkkkkkkk'],
    ypots: ['..kkk...kkk..', '.keEk...kEek.', '..keek.keek..', '...kkefekk...', '.....kfk.....', 'kkkkkkkkkkkkk', 'kOoooooooooDk', 'kkkkkkkkkkkkk', '.kOoooooooDk.', '.kOoooooooDk.', '..kOoooooDk..', '..kkkkkkkkk..'],
    cats: ['kk.......kk', 'kOk.....kOk', 'kOokkkkkoOk', 'koooooooook', 'kookoookook', 'koooooooook', 'koowwqwwook', '.koowwwook.', '..kkkkkkk..'],
    garden: ['....kkk....', '..kkrrrkk..', '.krrryrrrk.', '.krryyyrrk.', '.krrryrrrk.', '..kkrrrkk..', '....kfk....', '.kkkkfkkkk.', '.keekfkeek.', '..kkeeekk..', '....kkk....'],
    pot: ['..G...G....', '...G...G...', '.kkkkkkkkk.', 'kTTTTTTTTuk', 'kkkkkkkkkkk', '.kTtttttuk.', '.kTtttttuk.', '.kTtttttuk.', '.kTtttttuk.', '.kkkkkkkkk.'],
    tree: ['....kyk....', '....kek....', '...kEeek...', '..kEereek..', '...kEeek...', '..kEeeeek..', '.kEyeeerek.', 'kEeeereeefk', 'kkkkkkkkkkk', '....kQk....', '....kkk....'],
    home: ['.....k.....', '....kik....', '...kiiik...', '..kiiiiik..', '.kiiiiiiik.', 'kkkkkkkkkkk', '.kwwwwwwwk.', '.kaakkkaak.', '.kaakQkaak.', '.kwwkQkwwk.', '.kkkkkkkkk.'],
    people: ['..kkk.kkk..', '.khhhkyyyk.', '.khsskssyk.', '.khsskssyk.', '..ksk.ksk..', '.kkkkkkkkk.', 'ktttukrrrqk', 'ktttukrrrqk', 'ktttukrrrqk', 'kkkkkkkkkkk'],
    heartsm: ['.kkk...kkk.', 'krRrk.krrqk', 'kRRrrkrrrqk', 'krrrrrrrrqk', 'krrrrrrrrqk', '.krrrrrrqk.', '..krrrrqk..', '...krrqk...', '....kqk....', '.....k.....'],
    note: ['kkkkkkkkkkk', 'kkwwwwwwwkk', 'kwkwwwwwkwk', 'kwwkwwwkwwk', 'kwwwkrkwwwk', 'kwwwwkwwwwk', 'kwwwwwwwwwk', 'kkkkkkkkkkk'],
    camera: ['...kkkkk...', 'kkkkGGGkkkk', 'kVVVVVVVVyk', 'kVVkkkkkVVk', 'kVVkaxakVVk', 'kVVkaaakVVk', 'kVVkkkkkVVk', 'kGGGGGGGGGk', 'kkkkkkkkkkk'],
    z: ['kkkkkkkkk', 'kLLLLLLLk', 'kkkkkLLLk', '...kLLLk.', '..kLLLk..', '.kLLLk...', 'kLLLkkkkk', 'kmmmmmmmk', 'kkkkkkkkk'],
    tv: ['kkkkkkkkkkkk', 'kaaaaaaaaaak', 'kaxxaaaaaaak', 'kaxaaaaaaaak', 'kaaaaaaaaaak', 'kaaaaaaaaaak', 'kaaaaaaaaaak', 'kkkkkkkkkkkk', '....kkkk....', '..kkkkkkkk..'],
    snack: ['.....kk...', '....kek...', '.kkkQkkkk.', 'krRrrrrrqk', 'krRrrrrrqk', 'krrrrrrrqk', 'krrrrrrrqk', 'krrrrrrrqk', '.krrrrrqk.', '..kkkkkk..'],
    brush: ['.........kk', '........kpk', '.......kpk.', '......kpk..', '.....kpk...', '...kkVk....', '..krrkk....', '.krRrk.....', '.krrrk.....', 'krrrk......', 'kkkk.......'],
    star: ['.....k.....', '....kyk....', '....kyk....', 'kkkkyyykkkk', 'kYYyyyyyyzk', '.kYyyyyyzk.', '..kyyyyyk..', '..kyyyyyk..', '.kyyykyyyk.', '.kykk.kkyk.', '.kk.....kk.'],
    bath: ['.JJ...J.....', '.JJ..JJJ.JJ.', '.....JJJ.JJ.', '............', 'kkkkkkkkkkkk', 'kwwwwwwwwwgk', '.kwwwwwwwgk.', '.kwwwwwwwgk.', '..kkkkkkkk..', '..kk....kk..'],
    openbook: ['.kkkk..kkkk.', 'kwwwwkkwwwwk', 'kwGGwkkwGGwk', 'kwwwwkkwwwwk', 'kwGGwkkwGGwk', 'kwwwwkkwwwwk', 'krrrrkkrrrrk', '.kkkkkkkkkk.'],
    chat: ['.kkkkkkkkkk.', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'kwrrwrrwrrwk', 'kwrrwrrwrrwk', 'kwwwwwwwwwwk', '.kkwwkkkkkk.', '..kwk.......', '..kk........'],
    treat: ['...kkkkk..kk', '..kOOooookok', '.kOkoooooook', 'kOoooooooook', '.kooooooooDk', '..kooooDkoDk', '...kkkkk..kk'],
    homes: ['...k..........', '..kik...kkkkkk', '.kiiik..kBBBBk', 'kiiiiik.kBBBBk', 'kkkkkkkkkkkkkk', 'kwwwwwkbbbbbbk', 'kwaawwkbaabaak', 'kwaawwkbaabaak', 'kwwwwwkbbbbbbk', 'kwkkkwkbbkkbbk', 'kwkQkwkbbkkbbk', 'kkkkkkkkkkkkkk'],
    book: ['kkkkkkkkkkk', 'kqRrrrrrrrk', 'kqrrrrrrrrk', 'kqrwwrwwrrk', 'kqrwwwwwrrk', 'kqrrwwwrrrk', 'kqrrrwrrrrk', 'kqrrrrrrrrk', 'kkkkkkkkkkk', 'kqwwwwwwwwk', 'kkkkkkkkkkk'],
    soon: ['..k.....k..', 'kkkkkkkkkkk', 'krrrrrrrrrk', 'kkkkkkkkkkk', 'kwwwwywwwwk', 'kwwyyyyywwk', 'kwwwyyywwwk', 'kwwyywyywwk', 'kwwwwwwwwwk', 'kkkkkkkkkkk'],
    guide: ['..kkkkkkkk..', '.kttttttttk.', 'ktttwwwwtttk', 'kttwwttwwttk', 'kttttttwwttk', 'ktttttwwtttk', 'ktttttwwtttk', 'kttttttttttk', 'ktttttwwtttk', '.kttttttttk.', '..kkkkkkkk..'],
    chores: ['....kpk....', '....kpk....', '....kpk....', '....kpk....', '....kpk....', '..kkkkkkk..', '..krrrrqk..', '.kkkkkkkkk.', '.kyyzyyzyk.', 'kyyzyyzyyzk', 'kyzyyzyyzyk', 'kkkkkkkkkkk'],
    settings: ['....kkk....', '.kk.kVk.kk.', '.kVkVVVkVk.', '..kVVVVVk..', 'kkVVkkkVVkk', 'kVVVkwkVVGk', 'kkVVkkkVGkk', '..kVVVVGk..', '.kVkVVGkGk.', '.kk.kGk.kk.', '....kkk....'],
    backup: ['....kkkk....', '....keek....', '....keek....', '..kkkeekkk..', '..keeeeeek..', '...keeeek...', 'kk..keek..kk', 'kVk..kk..kVk', 'kVkkkkkkkkVk', 'kVVVVVVVVVGk', 'kkkkkkkkkkkk'],
    restore: ['.....kk.....', '....kook....', '...kooook...', '..kooooook..', '..kkkookkk..', 'kk..kook..kk', 'kVk.kook.kVk', 'kVkkkkkkkkVk', 'kVVVVVVVVVGk', 'kkkkkkkkkkkk'],
    title: ['kkkkkkkk....', 'kPPPPPpk....', 'kPpppppk.k..', 'kPpppppk.kk.', 'kPpkkkkkkkok', 'kPpkoooooook', 'kPpkkkkkkkok', 'kPpppppk.kk.', 'kPpppppk.k..', 'kPpppppk....', 'kkkkkkkk....'],
    turn: ['......j....', '...jjjjj...', '..jjjjjjj..', '.jj...jj...', '.j....j...j', '.j.......jj', '.jj......j.', '..jj...jjj.', '...jjjjjj..', '....jjj....']
  };
  var WHITE = { r: 'w', R: 'w', q: 'n' };
  SS.pic = function (name, x, y, w, h, on) {
    var g = PIC[name], gw = g[0].length, x0 = Math.round(x) + Math.floor((w - gw) / 2), y0 = Math.round(y) + Math.floor((h - g.length) / 2), white = on && (name === 'heart' || name === 'heartsm');
    for (var j = 0; j < g.length; j++) for (var a = 0; a < gw;) {   // a run of one color at a time
      var q = g[j][a], b = a + 1; while (b < gw && g[j][b] === q) b++;
      if (q !== '.') SS.R(x0 + a, y0 + j, b - a, 1, COL[white && WHITE[q] || q]);
      a = b;
    }
  };
})();
