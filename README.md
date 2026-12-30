# Rogi

[Play Rogi](https://comco.github.io/rogi/) · Grow an instrument, then let the wind play it.

Rogi is a single-player browser experiment about how a small rule, repeated over time, becomes a horn, shell or branching crown. The collection includes 41 editable studies. It works with touch or a mouse and uses the browser for geometry, drawing, sound and selection.

## A first experiment

1. Open [the standalone page](docs/index.html) locally in a browser. On GitHub, download the file or follow the Pages link in the repository’s About section.
2. Select **Shadhavar** and tap **Field specimen**. Listen for three pitches in one steady breeze. **Ancestor** lets you hear the original crown under the same conditions.
3. Keep the wind steady, choose a chord and tap **Evolve**. If the fit improves, **Grow best** rebuilds the crown. Change the wind angle and see how easily the chord breaks up.

For a quieter experiment, choose **Cylinder** and paint one side of the **Rim** thicker. Before you turn the shape, predict which side will become the outside of the bend.

This is a geometry and acoustics playground. The jet model assumes a sharp lip and windway at each open end. Real horns and antlers would require preparation. The mythical species and their anatomy are speculative.

## Explore the project

| Start here | What you will find |
| --- | --- |
| [Design history](WHAT-IF.md) | How the experiments led to one another and which game ideas remain open |
| [Growth and sound](GROWTH.md) | Equations, approximations and checks |
| [Field book](SPECIMENS.md) | Natural references, invented animals and measured results |
| [Agent instructions](AGENTS.md) | A guide for picking up the work and handing it on |

## Develop

Use Node.js 18 or later. No package installation is needed.

```sh
node scripts/check-compendium.cjs
node scripts/export-standalone.cjs
```

Edit [the compendium](work/rogi-compendium.html) and regenerate `docs/index.html`. The other files under `work/` preserve earlier experiments. Some are regression fixtures. The exported page runs offline and remembers the last study in browser storage when available. It makes no application network requests.

GitHub Pages serves `/docs` on `main`. Commit the regenerated page with its source. The repository itself is public, including the research notes and prototypes.
