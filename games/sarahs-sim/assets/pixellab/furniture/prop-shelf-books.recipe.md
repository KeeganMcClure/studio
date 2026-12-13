# prop-shelf-books (prop, game size), Dec 7, 2026

- front: 25x45 px, the same box as bookshelf.front; anchor = the bookshelf's front anchor, at = that same point, so the books sit in the shelves exactly. back: empty 1x1.
- Made in code, 0 gens: each shelf cavity of the approved bookshelf.front picture filled column by column with 1 px book spines (pink, sage, butter, blue, cream, rust, green, lilac), a darker top and bottom pixel per book, a gap now and then, random seed 11 (/tmp/furtools/books.py, copy in project files).
- Part map: all fixed.

## Refit Dec 13, 2026 (0 gens)

Redone for the redrawn bookshelf front (25x45, anchor [5, 29]): the same method, columns 3 to 15, lightness 20 to 62 counts as cavity, books 3 px or taller (the new shelves are shallower and slanted), seed 11. Tool: project files `gift-life-sim/tools/people-map/books2.py` (`books2.py front.png out.png 62 3 16 11 2`). The old picture is kept in `gift-life-sim/pixellab-originals-2026-12-13/bookshelf-front/`.
