COZY WINTER - Free 32x32 Top-Down Tileset
Pixel art by Sprout  |  2026
==================================================

A snowy village for top-down games, completely free: log cottages with warm
windows, a Christmas market square, frozen ponds, frosty trees and gentle
animations. Free for personal and commercial projects.


CONTENTS
--------
Tilesets_32x32/   5 tilesets, 32x32 tiles, each with a Tiled .tsx file
Props/            30 props, one PNG each, plus props.tsx for Tiled
Animated/         4 animated strips, each with an animated .tsx for Tiled
Examples/         demo_cozy_winter.tmx, a finished 40x24 Tiled map
Engine/Godot/     cozy_winter_tileset.tres, a Godot 4 TileSet with 4 terrains
Preview/          cover and preview images
LICENSE.txt       CC BY 4.0


TILE GUIDE (columns and rows count from 0)
------------------------------------------
winter_base.png       Row 0 and col 0 of row 1: plain snow and 8 snow variants.
                      Row 1, cols 1-4: full grass, dirt, ice and cobblestone fills.
                      Row 2: fence. Cols 0-2 horizontal (left end, middle, right
                      end), cols 3-5 vertical (top, middle, bottom), col 6 single
                      post, col 7 gate.
winter_grass.png      47-tile terrain: frosty grass
winter_path.png       47-tile terrain: dirt path
winter_ice.png        47-tile terrain: frozen pond (variants: crack, fishing hole,
                      reeds, snow patch)
winter_cobble.png     47-tile terrain: cobblestone square

All terrain sheets share one layout: rows 0-5 hold the 47 terrain tiles (the last
slot is empty) and row 6 holds full-tile variants. They are transparent outside, so
paint them on layers above the snow. In Tiled use the Terrain Brush (T).


PROPS
-----
Buildings   cabin_red, cabin_purple, cabin_teal (160x176), market_stall, well
Trees       pine_tree, pine_tree_tall, pine_tree_small, bare_tree, frost_tree,
            frost_tree_blue
Nature      bush, holly_bush, frost_bush, rock, boulder, ice_crystal, log, stump
Village     lamp_post, signpost, bench, barrel, firewood, snowman, sled,
            gift_red, gift_blue, gift_purple
Light       light_glow (a soft light circle for night scenes; try additive blending)

ANIMATED (frames in one row, left to right)
christmas_tree      4 frames, 64x112, 360 ms per frame
campfire            6 frames, 32x48, 120 ms per frame
chimney_smoke       8 frames, 32x64, 180 ms per frame
snowfall_overlay   16 frames, 128x128, 90 ms per frame. Repeat it over the whole
                    screen: it is seamless on every side and in time.


GODOT 4
-------
Copy this pack folder into your project root and name it "CozyWinter" (or fix the
res:// paths in the .tres). Add a TileMapLayer, load
Engine/Godot/cozy_winter_tileset.tres and paint in the Terrains tab.
Set the texture filter to Nearest for sharp pixels.


LAYER ORDER (top to bottom)
---------------------------
snowfall, smoke, objects (sorted by y), fence, cobblestone, ice, path, grass, snow

More assets: https://sproutg.itch.io
