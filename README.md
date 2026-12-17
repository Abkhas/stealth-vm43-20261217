# YOUR SHADOW ARRIVES FIRST

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm43-20261217/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm43-20261217/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**Wardens read your shadow round corners — before they ever see
you.** A tanuki thief lifts the $1,180 Golden Persimmon from a
dusk persimmon orchard of tiled pavilions, tea stalls, stone
lanterns and a reed pond. Every lit lamp throws her shadow away
from itself; the tip rounds cover her body never crossed, and a
warden whose solid red cone touches the tip starts naming her —
the dashed ghost on the cover is where Boro thinks she is. DASH
in 2.4s (shadow stretches +18%, −$50), DOUSE the lamp (shadow
shrinks to her feet for 9s, smoke +3, −$70), or WAIT FOR MOON
(toll −$96, Boro cools 82% → 21%). No free safe move, and the
NEXT strip forecasts the lamp swing and the next warden turn
before they happen.

Four named wardens on the cover, each with a live state timer:
Boro the boar captain (net in 2.4s, 82%), Sable the owl lookout
(turns in 3.8s), Miso the badger sweeper (heard leaves, 1.9s),
Pell the crane dozer (wakes in 5.1s). Peaking at 70–99% is a
near miss: the watch goes WARY, the ghost marks the shadow tip,
and tree shade cools Boro 82% → 41% → 21% if you break the line.

**336 nights (28 orchards × 12 nights), 1,008 medals, 18 warden
kinds, 18 cover kinds** — every count summed from the campaign
data by `tools/verify.mjs`, which also runs a patience bot
(move-or-wait, body and shadow both unseen) through **all 336
levels unseen** to loot and gate.

Play: WASD/arrows move, Shift dash, 1 dash, 2 douse lamp,
3 wait for moon, R retry, click throws a pebble. Serve the
folder and open `game/index.html` in a desktop browser; no
network, no build. Verify with `node tools/verify.mjs`;
re-render screenshots with `python3 tools/shots.py` (game served
on :8943). Screens: live near-miss cover at level 187/336,
doused-lamp recovery in tree shade, the gate run with the
$1,180 loot on her back, and Fen the sniffer following douse
smoke — four live states, no menus. Footsteps, near-miss
bell and douse hiss are synthesized, with on-screen labels for
silent play.
