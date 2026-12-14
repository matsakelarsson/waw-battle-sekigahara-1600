# Research for the Battle of Sekigahara (1600)

`downloads/` is git-ignored. Rebuild it with:

```sh
sh tools/research/fetch.sh      # fetch what is missing
REFETCH=1 sh tools/research/fetch.sh   # fetch everything again
node research/dem.mjs fetch     # the GSI elevation grid (downloads/gsi-dem.json, .bin)
```

`fetch.sh` runs each block in `fetch.d/*.sh` in turn. They send the
User-Agent `battle-map-research/1.0` and stop at the first failed request; the
header of each block lists what it fetches.

## Notes

| File | What it holds |
|---|---|
| `notes/chronology.md` | The sources and how far to trust them; the run-up (A1–A7: Ieyasu at Akasaka, the Kuise fight, Kobayakawa and the Mōri, the Ōgaki council, the night march, the East's march, the meeting in the fog); the day step by step (B1–B12); the traditional and the revisionist accounts in full, with the counter-arguments (C1–C3); where the sources disagree (D1–D13); and how World at War's step compares. Every claim marked contemporary, Edo, Meiji, modern or inferred. |
| `notes/time-of-day.md` | The date (Keichō 5, 9th month, 15th day = 21 October 1600), sun and moon at Sekigahara (sunrise 06:12, sunset 17:18, local mean time), the unequal and the fixed Japanese hours with every time phrase in the sources converted, the weather, how long each phase lasted in each account, and the clock the map uses (§ 6). |
| `notes/forces.md` | Where the famous totals come from (the 1893 koku quotas) and the lists of 1600; the order of battle on each side; the revisionist differences; the side changes; how the armies formed up; losses; the split into map units (§ 7) and the choices the map makes (§ 8). |
| `notes/people.md` | Each person to follow: role, place, time and fate, with what is attested and what is legend. |
| `notes/topography.md` | The camp markers and what they stand for; the hills, streams, ponds, villages, roads, the Fuwa barrier and the palisades; the ground of 1600; the modern works to leave out; Shiramine's Yamanaka placement. |
| `notes/sites.json` | The named places with lon/lat, kind, source and how far each can be trusted. |

## Scripts

| File | What it does |
|---|---|
| `dem.mjs` | Builds the elevation grid from GSI's DEM5A, DEM5B and DEM10B text tiles (`fetch`) and samples it: `at`, `top`, `low`, `line`. |
| `png.mjs` | A small PNG reader for the GSI map tiles `geometry.mjs` reads. |
| `sun.mjs` | Sun and moon at Sekigahara, 20–22 October 1600: rise, set, twilights, the Edo first-light rule, the moon's phase (for `time-of-day.md`). |
| `geometry.mjs` | The ground and features: the paddies of the Meiji layer, the dry fields, the cut-over hills and woods, the villages, streams and ponds, the Nakasendō, the Hokkoku, Ise and Kurihara roads (routed along today's lanes between the places the sources fix; `downloads/roads.json`), the shrines, forts, barrier and palisades, the named hills, and the modern works left out of the relief; and `downloads/wet.json`, the ponds, for `npm run tracks`. |
| `units.mjs` | The units and people: the night march on the Makita road, the East's march on the Nakasendō, the deployment, the fights, Kobayakawa's turn and the four's, the collapse, the Shimazu breakout and the evening; the clock is `time-of-day.md` § 6. Writes through `tools/research/tracks.mjs`. |
| `battle.in.yaml` | Everything in `battle.yaml` but the generated parts (`@@EXCLUDES@@`, `@@AREAS@@`, `@@FEATURES@@`, `@@UNITS@@`, `@@PEOPLE@@`), which `node tools/research/assemble.mjs` fills in. |

`npm run tracks` checks what the build does not: opposing units close with
neither engaged, friendly blocks over each other, fast moves, events far from
their person, units in the ponds. Findings the battle means go in
`check-allow.txt`, each with a reason; there are none at present.

## What could not be fetched or read

- Bryant, *Sekigahara 1600* (Osprey 1995); Turnbull's books; Kasaya
  Kazuhiko (2000, 2022); Watanabe Daimon; Takahashi Yōsuke's books beyond
  two articles; Mizuno Goki (2023); Nakano (2017); Kirino Sakujin (2010):
  not open online, cited second-hand (mostly through the Japanese Wikipedia)
  and marked so.
- The Edo compilations themselves (関原軍記大成, 落穂集, 関原始末記, 内府公軍記):
  read only where Shiramine, the 1893 history or the Japanese Wikipedia
  quotes them.
- Shiramine's 2008 re-examination is an image-only scan, not read; his
  paper on the day's fighting (part 1) is not in the repository.
