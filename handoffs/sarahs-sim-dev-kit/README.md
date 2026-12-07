# Developer note: fit clothes onto the Creator bodies in code (Keegan's pick, Dec 7, 2026)

Keegan picked "Code fits them at load" over delivering ~3,000 extra pictures (+8 MB). No new clothes pictures are coming for the six adult Creator bodies.

**Goal.** Any adult clothing picture drawn for `sarah` (women's builds) or `keegan` (men's builds) is reshaped at load onto `body-slim-w`, `body-sturdy-w`, `body-broad-w`, `body-slim-m`, `body-sturdy-m` and `body-curvy-m`, for every view (front, side, back) and at map size. Pieces in `SS.herOnly` stay off men's bodies. Young bodies don't use this: they wear their own `kid-*` pieces.

**Reference code** (Python; port it to JS): `clothes-fit-warp.py` in this folder (the warp and tidy functions) and `clothes-fit-test.py` in this folder (how each slot is handled). Keegan OK'd the adult results on a test sheet in the Designer's files (Dec 7).

1. **Landmarks per body and view.** Find the neck row (women 62/64/63, men 43/45/44 for front, side and back), the waist (top of `underlayer-bottom`), the crotch and the feet (lowest row).
2. **Rows.** Map each target row to a source row with a piecewise-linear map through neck, waist, crotch and feet. Above the neck, shift the rows so the necks line up.
3. **Columns.** For each row, match the run edges of the source body silhouette to the target body's. Stretch linearly between edges. Where the number of runs differs, use only the outer edges. Then take a vertical median over ±2 rows.
4. **By slot:**
   - Shoes keep their drawn shape: one stretch from the source feet box (bottom 8 rows) to the target's.
   - Coats: warp, then tidy.
   - Bottoms: warp, tidy, then grow the edges out to the legs below the crotch (up to 7 px). Fill holes closed on 3 sides.
   - Everything else: warp, tidy, then fill holes closed on all 4 sides.
5. **Tidy.** Fill gaps of 3 px or less that lie over the body. Drop specks under 15 px.
6. **Part maps** go through the same warp (nearest pixel, so part colors stay exact).
7. **Map size.** Either run the same rules on the map pictures, or shrink the fitted style picture the same way the delivered map pictures were made.

Cache the results per piece, body and view, because they are fixed. Then the people switch-on rule (spec 012, part G) can count fitted clothes as "has a picture" for the Creator bodies.

**About the Python files.** They're the Designer's working scripts, copied as reference only: they read pictures from `assets/pixellab/people/` and use scratch paths under `/tmp` that won't exist for you. Port the logic, not the file handling. Not part of the game build.
