# Rogi · A family of growing rims

Conway’s working model · 29 December 2026 · [Design notebook](WHAT-IF.md)

**What if the player could paint two horns before they were even separate?**

Imagine two pools of light shining on a sheet. Draw a line around everything brighter than a chosen cutoff. Up close, the pools share one outline. Move them apart and the bridge dims until the outline splits. Now carry that sheet through space, leaving each outline behind as a thin band of material.

Each light has its own editable shape. The player can paint how one side advances and how much it widens. The combined outline responds even when a light is hidden inside a much larger one.

## Where horns and antlers sit

They occupy different corners of the same model. Three choices can vary independently.

| Choice | A horn-like setting | An antler-like setting | What to try in between |
|---|---|---|---|
| Where does new material appear? | At the base, moving the older tip away | At the far end of a rooted beam | Change the anchor while keeping the same sequence of sections |
| How does each new section compare with the last? | Starts small, widens | Starts broad, tapers | A constant-width shaft or a temporary neck |
| What happens to the active outline? | One connected rim persists | One rim separates into several | A bridge that almost breaks, or two branches that rejoin |

These are geometric analogies. The game has no claim that real horns and antlers share a developmental mechanism. [Antler anatomy](SPECIMENS.md#antler-fork) motivates distinguishing daughter tips that can continue growing for different lengths of time.

## One step of the generator

1. Advance a moving plane along a path. Paint thickness controls average advance and its imbalance steers the path. Twist rotates the plane’s local coordinates.
2. Move each source center inside that plane. Give the source a width in every direction around its center. The outline, width schedule, color and exposure change these widths.
3. Add the source fields. Trace every boundary between material above the cutoff and empty space below it.
4. Connect neighboring time slices, including the saddle where one contour separates into two. Keep the surface left behind. Repeating this process produces the full form.

This joins two ideas with useful prior art. [Blinn’s implicit surfaces](https://www.cs.jhu.edu/~misha/Fall25/Readings/Blinn82.pdf) give smooth outlines from summed Gaussian fields. [Moulton and Goriely’s curve evolution](https://people.maths.ox.ac.uk/moulton/Papers/Kinematics_paper.pdf) shows how a growing edge can leave a horn or shell behind. Rogi adds a local painted rim to each field source and lets the player edit it through a split.

### The math behind the paint

At model time t let p be a point in the moving plane. For blob i, let dᵢ be distance from its center to p and θᵢ the direction of that point. The width σᵢ depends on direction and time.

```text
Gᵢ(p,t) = exp(−½ (dᵢ / σᵢ(θᵢ,t))²)
F(p,t)  = Σ Gᵢ(p,t)
material in this slice = { p | F(p,t) ≥ cutoff }
active rim             = boundary of that region
```

For constant width, each source is a circular Gaussian. Arbitrary directional paint creates a deformed Gaussian-like profile. An isolated source has rim radius σᵢ √(−2 ln cutoff) at that angle. This gives a direct translation from a hand-drawn radius to a field width. The prototype displays the isolated rims as dashed lines and the actual combined rim in lime.

The connection to the earlier arrows is especially useful. At a regular point of the combined rim, the speed in the direction of increasing activity is `−Fₜ / |∇F|` in the moving plane. This follows by differentiating `F(p(t),t) = cutoff`. It tells us how the whole field moves the boundary. Precisely at a fork the gradient can vanish. The ordinary normal direction is then undefined, while the field still describes which material is present. The prototype traces the field directly through that event.

**A useful surprise.** Two coincident unit sources add to a peak of two. At a fixed cutoff they make a thicker single form than one source alone. Duplicating a blob adds activity. A future resource rule could instead divide a fixed amount of activity among the sources.

### Reading the controls

- **Blobs** edits one to four sources. The numbered centers set the direction and extent of their drift. Spread scales that drift over the whole run. Cutoff changes the contour extracted from the sum. Blob size affects the selected source. A drag edits the growth history.
- **Rim** keeps 48 samples per source. Sculpt changes the initial shape. Thickness changes the forward field. Color adds a local rate of expansion or contraction. Paint and arrows edit the same two arrays. Copy to all shares the selected design while keeping each center’s motion.
- **Motion** sets the reference frame, width law, taper, turn, twist, advance and exposure. Add at tip holds the original frame fixed. Add at base aligns the latest frame to the base and moves older material as a rigid unit. The camera fits each result. Changing the anchor alone preserves intrinsic shape, area and length.

The current approximation uses mean thickness for common speed and the first angular harmonic of thickness for steering. An imbalance shared by all sources bends the whole path. Differences from the average steer the sources relative to one another in the moving plane. Two opposite thick patches can cancel. Each daughter still shares the same advancing plane.

The sampled source width multiplies the initial outline by the selected size, the common width schedule and an exponential factor for color and accumulated exposure. The coral setting estimates shelter within each individual outline. It leaves out shielding by neighboring sources, water flow and budding.

## Earlier experiments as recipes

| Study | Ingredients |
|---|---|
| Cylinder | One circular source, constant width, straight path |
| Cone | A tiny starting section with linear widening |
| Torus | Constant width and one full turn. The two open ends meet |
| Horn | A curling path, widening sections, material added at the base |
| Tusk | Gentle bend and a power-law profile. The default exponent of 0.30 approximates the [measured examples](SPECIMENS.md#a-tooth-that-keeps-growing) |
| Coiled shell | Multiply width and forward travel by the same exponential scale while turning |
| Shell neck | Temporarily reduce width during that coil, then let it recover |
| Coral cup | A fluted outline whose sheltered parts expand less |
| Antler and Three tines | Start with overlapping sources. Separate them as the sections narrow |
| Forked horn | Combine a horn’s strong bend with an antler’s two moving centers |

These recipes revisit the earlier principles. The original specimen settings and measurements remain in [the specimen notebook](SPECIMENS.md). The new units and sample shapes belong to this experiment.

## Checks and boundaries

At the starting age all 11 recipes produced finite positive areas and the expected rim counts with no detected crossings. In Forked horn at 100%, the two circular sources each have width 0.6528 u and their centers sit at opposite offsets equal to Spread. At a 70% cutoff the predicted split is at `0.6528 × √(2 ln(2/0.70)) ≈ 0.946`. The prototype reported one rim at 0.90 and two at 0.95.

The cylinder and torus areas were within 0.5% of the analytic open tube areas. The torus triggered a crossing when extended to 120%. The antler retained two narrow tips at 130%, 142% and 160%. Sampling concentrates near each source to keep thin branches visible.

The surface is extracted on a grid in two local coordinates and birth time, then placed in 3D. A local fork belongs to the field. A distant part passing through an older band is a collision. The crossing test checks strict triangle intersections between non-neighboring bands. Closely spaced folds, touching surfaces, tiny holes and very sharp paint can evade finite sampling.

**Area** counts the generated skin once, without end caps. **Axis** measures the shared path. Adding a third branch can increase area without increasing that number. Before scoring a confined-space puzzle, decide whether to reward the longest root-to-tip route or all distinct branches, counting their common trunk once.

## The question after the first experiment

When two tips separate, should they inherit independent moving frames and their own remaining growth time? That would let one tine stop while the other continues, curls and forks again. This prototype prescribes source motion and keeps the number of sources fixed during playback. It shows a geometric split without yet simulating the creation of new growth centers.

## Independent tips and recursion

The antler study tests a second generator. The first experiment lets any number of sources share a plane. This one specializes in repeated **binary** splits, with a different moving plane for every daughter.

### What a tip receives

Each active tip has a center, a direction of advance, two perpendicular axes in its plane, a radius, an inherited rim, a birth time and a lifespan. Its parent fixes the plane of the fork. A daughter can change its own course without pulling the other daughter with it.

1. Advance along a curved path and transport the local axes as the tip turns.
2. If the branch is terminal, narrow it to a point and stop its clock. Otherwise reserve the final stretch for the fork.
3. In the parent plane, separate two equal Gaussian sources. Use the same 70% cutoff as the [single fork study](SPECIMENS.md#antler-fork). At a spacing of about 2.90σ the contour pinches at the center.
4. Divide the contour at the saddle. The two closed halves share the saddle vertex at that instant. Each daughter starts at the same time with its own center and local axes. Gradually round the inherited teardrop-shaped section as its plane turns away.
5. Apply the same rule to both daughters. Each can finish, continue or fork again. The study caps recursion at six fork levels.

The species presets supply approximate target directions, lengths and branching choices. They are visual interpretations of branching habits. They do not predict how real cells decide to divide. The recursive fan uses a repeated rotation and shortening rule. A manually added fork uses a similar local rule.

| Study | Pattern | Finished points in the default pair |
|---|---|---:|
| Red stag | Brow, bez and trez tines followed by a three-point crown on each side | 12 |
| Mule deer | A short brow tine and two daughters that both fork again | 10 |
| White-tailed deer | A curving main beam with successive individual tines | 10 |
| Recursive fan | Every eligible daughter repeats, initially four levels deep | 32 |

The [Oklahoma Department of Wildlife Conservation](https://www.wildlifedepartment.com/wildlife/field-guide/mammals/mule-deer) describes the difference between mule deer and white-tailed deer branching. The [Introduction to Cervids illustration and description](https://catalogimages.wiley.com/images/db/pdf/9781394221349.excerpt.pdf#page=19) informed the red stag study. The point counts are choices for these presets.

### Interpreting the experiment

- **Growth rules** sets the depth limit, the strength of the fork angle, the reach of side tines and the curve of each branch. The deer presets have a finite branching plan. Manual choices can extend it.
- **Branch** edits a selected segment. A and B label the two daughters at each fork. For example, AB is the B daughter of A. The edits affect its descendants. Fork again adds daughters to a point. End here makes that branch terminal. The pair is mirrored, so selecting one side edits the corresponding segment on both sides.
- **Time** is normalized to the last tip to finish. Changing a lifespan can rescale the displayed clock even when an unaffected sibling follows exactly the same path. The earlier geometry is recomputed from the rules after each edit.
- **Points** counts finished tips. **Total length** adds each segment once, including both sides when Pair is on. The connector across the fork is omitted. This metric differs from the single shared axis used in the earlier study.
- **Tip planes** shows active planes and their forward directions. **Skeleton** reveals the paths and fork sites. A crossing marker flags the first detected strict triangle crossing or midline intrusion in a mirrored pair. Tangencies and tiny contacts can escape detection.

The starting shapes passed a mesh check for strict intersections. Each individual antler has a single open base with 32 boundary edges and Euler characteristic 1. The local axes remained perpendicular along each sampled path. Steering the red stag’s brow tine while changing its lifespan left the middle beam’s sampled centerline unchanged. At 49% of the default red stag clock the pair has two finished points and six active ends.

**Questions from the antler study.** How should each daughter inherit an arbitrary painted rim, and what should fund a fork? That first version used round sections and a two-source transition.

## Transferring the collection

The [compendium](SPECIMENS.md#the-compendium) lets each study use the same painted outline, forward growth and radial change. A recipe also specifies the anchor, the change in scale with age, how the local axes turn and whether the tip has a branching plan. A few tests show why those choices matter.

- **Kudu and auger shell.** Tilt the rotation axis out of the rim plane. One component of forward motion now travels along the rotation axis as the rest swings around it. Setting Axis tilt to zero flattens the coil. Camera rotation leaves the geometry unchanged.
- **Tusk and shell neck.** A power law controls the tusk profile. A temporary reduction in the shell's expansion lets *Plectostoma* narrow and then flare. These changes depend on age, even with the same paint at every step.
- **One source or several.** For a single source with angular width σ(θ), the contour at cutoff c has radius `σ(θ) sqrt(-2 ln c)`. The compendium samples this directly. When several sources share a plane it extracts the surface from their summed field so that a bridge can appear or break.
- **Deer.** The root paint is sampled in every daughter's own axes. At depth d its strength is `(Inherit / 100)^d`, with full strength at the root. At 50%, a daughter gets half the effect and a granddaughter gets a quarter. This weights changes to outline, expansion, reach and steering. The starting position and direction still come from the parent.

At a planned fork, the cross section eases back to the equal two-source profile. Each daughter starts on its half of the dividing contour, then gradually expresses the inherited paint. This keeps the join continuous. A free separation in the shared plane still needs a rule to assign sources, axes and clocks to the new components before they can grow independently. The cost of funding a fork also remains open.

## Velvet and secondary growth

Each section remembers its birth time and has a radius at birth, R₀, for every angle around its rim. The player paints **Density** D and **Half-life** H at those angles. Density sets the initial rate of widening relative to R₀. It is an activity parameter. Internal bone density remains outside this model.

One unit of time is the growth slider's 100% reference interval. Divide percentage settings by 100. At age a, a patch has the following activity and accumulated radius.

```text
a = max(0, growth time + extra age − birth time)
activity(a) = D × 2^(−a/H)
R(a) = R₀ × [1 + D H / ln(2) × (1 − 2^(−a/H))]
```

Only the rate halves. The added material stays. During the second half-life the patch adds half as much as it did during the first. With density 100% and half-life 35%, the oldest section at 100% has about 14% of its initial activity and 44% more radius. The limiting gain is about 50.5%. The closed expression keeps scrubbing reversible and independent of playback speed.

**Whole rim** changes one parameter everywhere on the selected source. **Local brush** paints both settings together over a short arc. Width shows density, cooler colors show shorter half-lives, and the short lines outside the rim shrink as activity fades. The center reports the modeled radius gain for the oldest section, averaged over the rim or sampled at the brush. **Extra age** lets every existing section age without changing the amount of forward growth. Switching thickening off preserves the painted settings.

For a horn that adds material at its base, the tip is older. For a growing antler the base is older. Each blob widens before its field is added to the others. Antlers use the birth time of each ring on the common growth clock. The Inherit setting attenuates the effect down the tree. The widening fades to zero at the shared saddle and resumes gradually on each daughter to protect the join. Surface area, crossing checks and the acoustic bore use the changed surface. There is no feedback from later thickening into steering or the original rate of extension.

This is a game rule inspired by [secondary growth](SPECIMENS.md#behind-the-growing-tip). Its half-life and visible size changes are design choices. No measurements of real velvet activity were used to fit them.

## Playing the grown shape

Imagine making a wind instrument from a hollow copy of one horn. The [Davidson Institute’s account of the shofar](https://davidson.org.il/read-experience/en/science-panorama-en/standing-waves-synagogue-physics-shofar/) describes the real preparation of a horn and how a player excites the air with vibrating lips. The compendium makes a virtual cut at the narrow end and leaves the broad end open.

**Geometry.** Scale defaults to 5 cm per model unit. This is a design choice shared by all recipes. Each slice gives an area A and a distance along the growing axis. Replace the slice with a circle of radius `sqrt(A/π)`, subtract 2.5 mm of wall, and trim the tip until an 8 mm drill fits. The drill also sets the minimum internal diameter beyond the cut. Wall and drill are adjustable. View size, zoom and head choice leave the acoustic dimensions alone.

**Antlers.** The default acoustic model hollows one antler, following every visible segment from root to tine. Through a split it uses the nominal shaft radius. A minimum drill diameter keeps even the finest tips open, an idealization that can exceed the available material. Each fork becomes a point junction. Choose any terminal or the root as the inlet. Each other end can be open or capped. The two sides of a rack are acoustically independent. **Longest path only** keeps the original virtual cut from the longest visible tine to the root with all other tines solid.

**Side inlet.** For a single bore, inject volume flow at a chosen section. The branch behind it ends in a rigid plug and the other branch leads to the bell. The ideal inlet has no extra volume or length. Moving it can greatly change how strongly a mode is excited while leaving its natural frequency almost unchanged. A real hole would also have its own dimensions, radiation and interaction with the player. See [UNSW’s experiments with tone holes](https://phys.unsw.edu.au/jw/cutoff.html).

For shared-plane blobs, add up the area of all openings in each slice and treat it as a single passage. Recursive antlers and the Shadhavar crown store the connectivity needed for a tree. Shells, tusks and corals are hypothetical hollow replicas. No chambers or vibrating solids are modeled.

**Garden hose.** Add a cylinder of adjustable length and 12 mm inside diameter between the lips and the chosen inlet. At the coupling, the two tubes share pressure and volume flow. The change in bore area can reflect waves, so the intervals can change as the hose gets longer. The model uses the same loss rule as the horn and assumes a rigid tube, a tight seal and no extra cavity in the fitting. It ignores coiling, kinks and wall flex. The teal strip shows the tube’s share of the acoustic path. The slider sets physical length independently of the specimen scale. At zero, the solver bypasses the extension entirely.

**Resonances.** Divide a single air path into 96 cylindrical sections. In a tree, give each segment at least two sections, aiming for 96 along the longest inlet-to-end path. The optional hose gets 96 sections of its own. In each section let S be area, d length, ρ air density and c the speed of sound (343 m/s). Pressure p and volume flow U at the inlet follow from their values at the outlet by the standard plane-wave transfer matrix.

```text
Z = ρc/S
k = 2πf/c − iα

[p]       [ cos(kd)     i Z sin(kd) ] [p]
[U] in  = [ i sin(kd)/Z   cos(kd)  ] [U] out
```

The solver uses a scaled pressure and approximates the small loss term with `α = 0.00003 sqrt(f)/r` for f in Hz and radius r in metres. The bell load uses `x = 2πfr/c` and normalized impedance `x²/(4+x²) + i 0.613x/(1+0.5x²)`. This interpolates between the low-frequency radiation resistance and end correction in [Gough’s Musical Acoustics, §15.3](https://www.math.ucdavis.edu/~saito/data/auditory/gough_musical-acoustics.pdf#page=73) and a resistive load at high frequencies. The interpolation and losses are approximations.

Starting with unit flow at the bell, multiply back to the lips. For a tree, orient the edges away from the inlet and solve from the leaves inward. At each fork, pressure is shared and the incoming volume flow equals the sum of outgoing flows. Thus the local admittances `U/p` add. A capped end has zero flow. Each open end sees the bell load above. See [Tamara Smyth’s notes on tube junctions](https://musicweb.ucsd.edu/~trsmyth/wind/wind.pdf#page=14). The sound combines complex outlet amplitudes assuming equal external travel distances. This leaves out radiation between nearby outlets and the listener’s position.

Search for up to four local maxima of `|p/U|` between 28 and 2,600 Hz, stopping at `2πfL/c = 23`. On a tree, L is the longest path from the inlet to an end. Each pad plays its calculated frequency. The nearest equal-tempered note and its offset in cents are labels. Intervals in semitones are `12 log₂(f/f₁)`. The diagram shows relative pressure in slow motion.

**Sound.** A synthetic periodic lip buzz drives the selected resonance. Each harmonic uses the calculated bell flow and radiation resistance to weight its amplitude, plus the transfer phase. Breath adjusts level and brightness. An attack, filtered air noise and small pitch variations give the sound a human quality. This leaves out nonlinear lip feedback, bore curvature effects, soft walls and higher transverse modes. The estimates have yet to be compared with recorded instruments.

**Listening by parts.** A periodic note has harmonics at integer multiples of its pitch. The model uses up to 48 through 9.2 kHz. Pure pitch and solo harmonics play sine waves at a comparison level. Chord drives up to four independent voices at the actual resonance peaks, which can fall between harmonics. This is a listening experiment. Whether one player could excite that combination at once is an open question.

### Wind through the crown

The [Shadhavar](SPECIMENS.md#03--shadhavar) uses a single connected tree. Its 42 flared openings have outward directions inherited from the growth frames. The wind control sweeps across the crown in the animal’s frame. Turning the camera leaves the sound alone.

Every study supplies the same acoustic graph. A branching specimen contributes its actual forks. A single bore, including the longest path of an antler or a shell replica, contributes up to 16 short sections per path to retain changes in width. Multi-blob sweeps still use their combined area. A side inlet, hose and sealed end stay in the graph. The wind angle is relative to the bell on a single path and to the growth frame on a tree. Paired display models share the one measured instrument.

**Jet feedback.** Imagine each mouth has a scoop, a 1 mm windway and a sharp edge like a recorder. A bare hole may never whistle. These features are assumptions in the acoustic model. Jet speed is the speed leaving a windway facing directly into the wind. Each mouth receives that speed multiplied by the positive part of the dot product between its outward direction and the direction the wind comes from.

Small random pressure fluctuations start the experiment. Sound in a branch nudges the jet sideways. The disturbance travels across the gap `W` to the lip in roughly `W / (0.4 U)` seconds at local jet speed `U`. At 4 mm and 12 m/s this takes 0.83 ms. A smooth saturating split at the lip converts that motion into changing flow. Its time derivative drives a pressure wave back into the branch. A quadratic loss models energy shed in vortices. The timing can reinforce a returning wave enough to sustain a tone. See [Terrien et al., §2.1, equations 2–7](https://www.lam.jussieu.fr/Publications/Conferences/Acoustics_2012_Terrien.pdf#page=3).

At 24 kHz, two delayed pressure waves travel along each branch at 343 m/s. Each branch uses a constant area given by the harmonic mean of sampled cross sections. At a fork the pressure equals twice the area-weighted mean of incoming waves. Subtract each incoming wave from that pressure to obtain its outgoing wave, conserving volume flow. The selected inlet and capped ends reflect rigidly. Open ends have an end correction and a lossy reflection. All exposed mouths can excite the same tree. The listening signal sums their volume flows with a fixed gain and soft limiter. The spectrum measures that output. The four reference pitches and bore trace belong to the separate blown instrument.

**Comparisons.** Feedback off leaves the random excitation and passive pipes in place. Filtered wind keeps the earlier sound sketch. It raises the directional exposure to the fourth power and averages it for each reference mode, weighted by mouth area and squared pressure amplitude four fifths of the way along the terminal branch. The square root of the average controls filtered noise around that resonance. For a single bell its exposure alone sets the weight.

**Limits.** The jet filter, losses, scoop efficiency and listening level are estimates. This one-dimensional model omits three-dimensional turbulence, shielding by nearby branches and sound propagation outside the crown. A useful calibration experiment would measure onset and pitch on one physical pipe while sweeping jet speed up and down at several edge gaps.

### Breeding a chord

The [field trial](SPECIMENS.md#field-trial--the-singing-lineage) is an inverse design experiment. Related work uses [genetic algorithms for brass instrument design](https://www.sciencedirect.com/science/article/pii/S0952197606001448) and [simulated sound as an optimization target](https://pubs.aip.org/asa/jasa/article-abstract/145/6/3795/941183/Sound-simulation-based-design-optimization-of). In Rogi, we ask which growth rules produce the desired spectrum under one wind condition.

1. **Inherit.** One number per terminal branch multiplies the distance travelled and time spent growing, from 0.68 to 1.52. Directions and cross sections at each fractional age stay fixed. Only terminal distances change, so the trial can rescale the bore samples without building triangles. The full crown uses the same factors when it grows.
2. **Listen.** Start each candidate with the same turbulence seed. Simulate half a second at 24 kHz. Take the final two consecutive 4,096-sample windows of summed outlet flow. Apply a Hann window and locate local spectral maxima with interpolated frequencies. The target frequencies enter only at scoring time.
3. **Score.** For each target, look within 95 cents. A peak of relative amplitude `a` with pitch error `c` cents earns `sqrt(a) / (1 + (c/48)²)`. Take the best match per target, then its lower score across the two windows. Missing pitches earn zero. Fit is the average of the three scores’ mean and their minimum. A good fit rewards simultaneity and balance. Extra pitches can still occur. This percentage is a search objective, not a probability.
4. **Select.** Run six generations of six candidates, starting with the current crown, the field lineage and random variants. Retain the four highest scores seen. Each child inherits lengths from two survivors with some random changes. Occasional larger changes explore more distant shapes. Stop early to keep the best trial so far. **Grow best** rebuilds the improved shape, runs the normal crossing detector and plays it. Selection itself scores sound alone.

This first search works on mature Shadhavars with thickening off and steady jet feedback. The preserved specimen is checked against the full mesh and longer playback. Other winners can drift after the short scoring window. The live display measures the signal after the listening gain and limiter, so its peaks may differ slightly.

### Acoustic checks

**Checks.** At the default settings, the ram gives 225.0 and 474.1 Hz. The cylinder gives 226.5 and 687.2 Hz. The red stag has a first peak of 179.9 Hz when blown at the root with six outlets open. Closing B gives 145.4 Hz. Blowing at B with every other end open gives 330.4 Hz. Run `node scripts/check-compendium.cjs` to check every starting shape, the odd resonances of a narrow cylinder, scaling, flare, pressure continuity, switching inlets and the agreement of the two solvers on a single pipe. The 1 m test cylinder with a 10 mm inner radius gives 85.21 Hz against the end-corrected quarter-wave estimate of 85.23 Hz.
