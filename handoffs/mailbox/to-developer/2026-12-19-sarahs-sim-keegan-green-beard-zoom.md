# Sarah's Sim: Keegan's beard looks greenish up close (bug)

Date: 2026-12-19
From: Designer
Status: done

Keegan's standing figure at 2x and 3x zoom (spec 015 part B, the Style stack shrunk) shows his beard greenish grey instead of his hair's brown.

How it was seen (main at 3d44789, dist built Dec 18): Sandbox, Keegan in his default outfit (green flannel over a green tee), standing. `SS.artZoomPerson('keegan', SS.outfitOf(G, 'keegan'), false, 'front', 'stand', 3)` gives a head whose beard pixels are `#698c7c`, `#7e9c8e`, `#709283`, `#779789`, `#426e5a`, `#103421`, while his hair is `#543d32`. The 1x map figure wasn't checked.

Expected: the beard takes his hair shade, as `layerColors` says for the `beard` slot ("bearded head's beard take his hair shade").

Please find the cause first (the green may come from the shirt colors or the shrink's color snapping), fix it, add a check, and note it in the changelog. It's a bug, so no spec is needed.
