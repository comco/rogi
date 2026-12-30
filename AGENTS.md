# Working on Rogi

## Purpose

Help a player discover a rule by changing it and seeing or hearing the result. The phone is the primary interaction target. The current release is an exploratory instrument. A campaign, scoring system and final game specification are open design questions.

Read [the design history](WHAT-IF.md) first, then the relevant section of [GROWTH.md](GROWTH.md) or [SPECIMENS.md](SPECIMENS.md). Conway is the project’s AI lead persona. A new collaborator can work from these documents without any account history.

## How to work

1. Pick one question a player can test. Record the starting study, the changed variable and the expected observable difference.
2. Reproduce the baseline. For a model change, identify a simple analytical case or a known specimen before changing the implementation.
3. Make the smallest playable experiment that tests the question. Preserve old specimens as comparison cases. Keep fictional anatomy, biological evidence and numerical assumptions distinct.
4. Verify the result. Leave a short handoff with the changed files, a reproduction recipe, measured results, limitations and the next unresolved question. Record decisions separately from proposals.

## Map of the source

The active implementation is `work/rogi-compendium.html`. It contains the controls, simulation and software renderer. Search by function name.

| Area | Entry points |
| --- | --- |
| Presets and state | `studies`, `reset`, `snapshot`, `restore` |
| Painted rim and mesh | `prepare`, `makeMesh`, `collision` |
| Recursive growth | `recursive`, `recipe`, `grow`, `atTime`, `matureTree` |
| View and mounting | `drawModel`, `attachment`, `socket` |
| Instrument | `acoustics.profile`, `acoustics.instrument`, `acoustics.modes` |
| Wind and selection | `windGraph`, `whistleTree`, `judge`, `breedingGround`, `breedCrown` |

The exporter substitutes local browser storage for the embedded environment’s save hooks. Edit the source and exporter together if the state interface changes. Keep the standalone page self-contained.

## Verification

- Run `node scripts/check-compendium.cjs`. The harness extracts math functions by source boundaries and reads older HTML studies. Update those boundaries if you rename functions. Investigate changed measurements before accepting a new baseline.
- Run `node scripts/export-standalone.cjs`. Include the resulting `docs/index.html` in the same change.
- Open the export at phone and desktop widths. Check touch-sized controls, rotation, growth replay and a study switch. For sound changes, compare **Field specimen** and **Ancestor**, stop playback and test a single bell. Check that reload restores a study without starting sound.
- Include public research links where a claim depends on external evidence. Keep private conversations, credentials, personal contact details, machine paths and local configuration out of commits, test fixtures and screenshots. Summarize the engineering decision in your own words.
