# Brief 294: paint the plate backlog, then a future apparatus library

Root, 1 December 2026. Read `00-standing-rules.md` and the plate rules below. Do not spawn sub-agents. No commits, renders or publication. Plates only: do not edit designs or lesson source. This is a large batch. Work through it in order, and hand in after each part so root can use plates as they land. Painting is not voicing: it may run while voicing runs, but keep one heavy process at a time.

## Why

The owner wants plates made in bulk now, including plates future lessons will need. Root scanned every design for backticked `.png` names that do not exist under `public/assets/`: 150 plates across about 140 designs. The full list, with tiers and the designs naming each plate, is `docs/production/claude-pm/plate-backlog-2026-12-01.json`.

## Plate rules (all parts)

- Transparent PNG with a real alpha channel. Never a white or cream background.
- Painted house style matching the neighbouring plates the design names. Use soft studio light from the upper left, with no cast shadow on the background.
- No people, hands, faces or body parts. The only exceptions are a biology specimen or tissue the design asks for.
- No text, labels or numbers painted in: the build codes those.
- At least 1600 px on the long side, or the size the design states. Centre the subject with even margins.
- Apparatus is shown side-on or as the design states.
- **Anchors sidecar.** Where a build attaches anything (a probe, a tube, a liquid level, a pointer), write `<name>.anchors.json` in the image's native pixels, as `y12p-crt-tube-v1.anchors.json` does.
- Spec source: each design's "Codex asset brief" or "Assets" section. Where a design gives no spec, follow the scene's Visual line.
- Save to the folder the design's neighbours use (`public/assets/biology/`, `chemistry/`, `physics/` or `maths/`). Add a row to that folder's provenance or plate log, as earlier plate briefs did.

## Part 1: built lessons on a stand-in (44 plates, tier 0)

These lessons are already built. Before painting, read the lesson's `src/explainer/lessons/<design>/assets.ts` and its build notes (`docs/production/claude-pm/builds/<design>-notes.md`):
- **Skip the plate** if the build already uses an existing plate for that object, or if a later design revision dropped it. Record "skipped: in use as <file>".
- **Paint the plate** only where the build drew a coded stand-in or a fallback.

Hand in the list of plates painted, so root can swap them in.

## Part 2: designed but unbuilt lessons (about 104 plates)

Paint in this order, which is the owner's course order:
1. Year 12 Biology and Chemistry (2 plates).
2. Year 12 Maths Standard (21).
3. Year 11 Maths Advanced and Standard (31).
4. Year 11 Physics (29) and Year 11 Biology (21).
5. Health and Movement Science last (2). Its builds are on hold, but the plates can still be made.

For each, check the design's latest revision still names the plate.

Maths plates show everyday objects (money, sport, travel, phones, food), per the owner's rule that Maths anchors come from everyday life. Paint objects only, no people.

## Part 3: future apparatus library (lessons not yet designed)

Designs for Year 11 Chemistry Modules 3 and 4, and the later Year 11 Physics and Biology focus areas, will need standard apparatus. First, list what already exists under `public/assets/`, then paint only the gaps. Use a consistent side-on view and scale, and include anchors for each:
- **Chemistry:**
  - test tube rack with tubes;
  - boiling tube;
  - evaporating basin;
  - filter funnel with paper;
  - burette on a stand;
  - pipette with filler;
  - polystyrene-cup calorimeter with lid and thermometer;
  - spirit burner;
  - gas syringe;
  - delivery tube into an inverted measuring cylinder in a trough;
  - electronic balance;
  - pH probe;
  - conductivity probe;
  - electrolysis cell with two electrodes;
  - flame-test wire loop;
  - Bunsen burner (blue flame and safety flame).
- **Physics:**
  - trolley;
  - ramp;
  - ticker timer;
  - light gate;
  - pulley with hanging masses;
  - spring balance;
  - slinky;
  - ripple tank;
  - signal generator with loudspeaker;
  - tuning fork;
  - ray box;
  - glass block;
  - converging lens on a holder;
  - ammeter;
  - voltmeter;
  - power pack;
  - resistor on a board;
  - immersion heater.
- **Biology:**
  - light microscope;
  - slide with coverslip;
  - quadrat;
  - transect tape with pegs;
  - pitfall trap;
  - sweep net;
  - Petri dish (sealed);
  - potometer;
  - dissecting tray with tools;
  - leaf disc in a syringe.

Name new plates `lib-<subject>-<object>-v1.png` and list them in `docs/production/claude-pm/assets/plate-library-2026-12.md`. For each, give the file, its size, its alpha box and its anchors.

## Hand-in to `status.md` (after each part)

The plates painted, with file, size, alpha bounding box and anchors file; the plates skipped, with the reason; and any spec you had to infer.
