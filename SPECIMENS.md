# Rogi · Natural forms

30 December 2026 · [Design notebook](WHAT-IF.md)

The presets are hand-tuned explorations of a silhouette. The references informed the shapes and patterns. All measurements below come from the simulated geometry. Each antelope study measures one horn, including when a mirrored pair appears on a head. The shells model the outer surface and opening, with no chambers or internal walls. The animals are separate display models.

## A horn reference shelf

- **Compare shapes.** José R. Castelló’s [Bovids of the World, illustrated introduction](https://assets.press.princeton.edu/chapters/i10713.pdf) puts 14 horn shapes together in figure 2. Figures 5–7 follow the changing profiles of black-faced impala, European mouflon and blue wildebeest across ages.
- **Look around a spiral.** The National Museum of Nature and Science in Japan offers a [3D gallery](https://yoshimoto.kahaku.go.jp/3d/en/thumbnails/). Compare the [greater kudu](https://yoshimoto.kahaku.go.jp/3d/en/NSMTM32212/) with the [addax](https://yoshimoto.kahaku.go.jp/3d/en/NSMTM32067/). Double-tap a horn to center rotation there. The museum lists its models and related images under CC BY-NC 4.0.
- **Trace the old tip.** In [The Book of Antelopes, volume II](https://www.gutenberg.org/cache/epub/71134/pg71134-images.html), figures 41 and 42 align rings on two specimens of different ages. Could one growth recipe match both profiles at different times? These are two individuals, so allow for variation.

## The compendium

The [combined study](work/rogi-compendium.html) brings 41 editable recipes together. The original 31 are joined by Longhorn cow, Bull, Billy goat, Velvet stag, Giraffe, White rhino, Unicorn, Narwhal, Krampus and Shadhavar. At 100% each opens at its chosen reference stage. For example, 100% on the auger shell corresponds to 960% in the earlier sketch. The original measurements, time scales and sources are preserved below. [How the rules transfer](GROWTH.md#transferring-the-collection)

| Menu | Studies |
|---|---|
| Speculative Zoology | Shadhavar |
| Alpine folklore | Krampus |
| Unicorns of land and sea | Narwhal, Unicorn |
| Wildlife fittings | Elephant · bull, Elephant · cow, Giraffe, White rhino |
| Sea life | Nautilus, Auger shell, Sundial |
| Head studies | Ram horn, Billy goat, Greater kudu, Red stag, Longhorn cow, Bull |
| Deer antlers | Velvet stag, Mule deer, White-tailed deer |
| Antelope horns | Sable antelope, Scimitar oryx, Blackbuck |
| Other invertebrates | Plectostoma, Coral cup |
| Branching studies | Recursive fan, Gaussian fork, Forked horn, Antler fork, Three tines |
| Growth studies | Curling horn, Coiled shell, Shell neck, Fluted cup, Power tusk, Corkscrew, Tight curl |
| Geometry | Torus, Cone, Cylinder, Flower |

## Speculative Zoology

### 01 · *Equus unicornis* 🦄

**Common name** · Unicorn<br>
**Imagined family** · Equidae<br>
**Status** · Fictional species named for Rogi on 29 December 2026

**Conway’s field hypothesis.** Imagine an equid lineage in which a small forehead crest began as a courtship display. A growing rim with five raised lobes would leave five ridges. If the rim turned a little as it grew, those ridges would catch the light in sequence as the animal bowed its head.

**Playable recipe.** Choose **Unicorn**. A single golden horn grows from the middle of the forehead. The axis stays straight while the rim rotates 0.96 turns. Set **Motion → Twist** to zero to straighten the ridges, then reverse the twist. Compare with **Narwhal**, whose spiral belongs to a tooth. [Ideas for the next entries](WHAT-IF.md#speculative-zoology)

### 02 · Krampus

The [Rauris mask tradition](https://www.salzburgerland.com/en/krampus-and-perchten/) inspired the painted face, red tongue and paired horns. Rogi’s original mask has pointed ears, brass hoops and a shaggy beard.

**Playable recipe.** The horn’s direction changes with age. A sine wave added to the usual steady turn makes the ridged horns sweep outward, turn up and curl at the tips. Set **Motion → Turns** to zero to keep the rings and lose the curves. Try **Ram horn** or **Greater kudu** with **Model → Krampus** to compare silhouettes.

### 03 · Shadhavar

**Playable.** In [al-Qazwini’s account, discussed by Richard Ettinghausen in *The Unicorn*](https://archive.asia.si.edu/research/downloads/occasional-papers/Ettinghausen%20Unicorn.pdf#page=78), wind makes music in a horn with 42 hollow branches. Rogi interprets those as 42 terminal openings on a single crown. The teal antelope, gilt bells and branching plan are our inventions.

**Try it.** Tap **Play wind** with **Jet feedback** selected. Leave the gap at 4 mm and the angle at −45°. Try 8 m/s, then 12 m/s. In one run the strongest peak moved from about 810 Hz to 1,250 Hz. Switch to **Feedback off** at the same speed. Then restore feedback, turn on **Gust** and listen for the moment the whistle catches.

**Listen for memory.** With Gust enabled before playback and peak speed at 12 m/s, a seven-second simulation gave a low whistle, a jump up, then a return to the lower whistle. Near 10 m/s the strongest peak was about 830 Hz on the way up and 1,070 Hz on the way down. This is a result from the model. The speed at which a real whistle changes register would need measuring.

**Change the instrument.** Sweep the angle from −90° to +90° and watch the glowing openings. Under **Sound → Open outlets**, close several on one side and turn the wind back. For a smaller crown, try **Forks → Fork depth** at four. Return to six to restore the full spread. Tap **Stop wind** or play an individual resonance to switch back.

**Growth rule.** Each fork divides its share of the 42 openings as evenly as possible. Each daughter turns toward its own section of the fan. Five or six generations produce 41 forks and 42 flared mouths. [How the wind is synthesized](GROWTH.md#wind-through-the-crown)

### Field trial · The singing lineage

30 December 2026 · Shadhavar · 42 open mouths · Steady jet at 12 m/s, −45°, 4 mm edge gap

**Question.** Can a single connected crown whistle three pitches together if we change only how far its final branches grow?

**Observation.** The ancestor gave one dominant peak near 1,255 Hz. During a search for a major triad we heard a different chord. A sixth-generation candidate in trial 36384 carried three strong peaks near 980, 1,098 and 1,250 Hz. We kept it as the **Field specimen** and chose a whole-tone cluster as the first playable target. Its three pitches sit within 20 cents of B5, C♯6 and D♯6. The crown passed the crossing check and its total branch length grew from 149.18 to 154.31 units. The same three peaks appeared in later windows through 2.5 seconds of simulated wind.

**Listen.** Tap **Field specimen** to load this crown and the recorded wind conditions. Tap **Ancestor** to hear the same experiment with the terminal length factors removed. To hear a different lineage, select a chord and root in Hz, tap **Evolve**, then **Grow best** if the fit improves. The top numbers are targets. Below them are the strongest matches from the best trial during selection or the live sound during playback. Green means within 30 cents. **Undo** restores the previous study state.

**Wind survey.** All 41 recipes use the [same excitation rule](GROWTH.md#wind-through-the-crown). Aim at 0° for a single bell. Try a ram, a nautilus and a red stag. The first two use their varying bore widths. Each open point of the drilled stag can catch a different share of the wind. Some forms only hiss at 12 m/s. Try a stronger jet or a smaller gap. Hollow copies, scoops and lips are inventions for this experiment.

### Field notes · proposed studies

The following four entries are ideas for future specimens. Their growth rules and challenges are proposals for Rogi.

| Creature and source | Growth experiment | Player challenge |
|---|---|---|
| [Yale · medieval bestiaries](https://www.getty.edu/art/mobile/center/beasts/stop.php?id=369729) | Put each curved horn on a swivel. Check the entire sweep as it rotates. | Reach two targets without the horns touching on the way. |
| [Jackalope · Great Plains folklore](https://plainshumanities.unl.edu/encyclopedia/doc/egp.fol.029.html) | Grow antlers around a jackrabbit’s two long, moving ears. | Maximize the number of tines while keeping both ears free to turn. |
| [Qilin · Asian Art Museum](https://artsandculture.google.com/asset/a-mythical-animal-qilin-offering-a-book/8AHZumKTDXHagA?hl=en) | Take inspiration from the single fleshy horn in this account. Give the core and its soft covering separate growth rates. | Keep the point covered even during the fastest growth spurt. |
| [Ceryneian hind · Apollodorus, *Library* 2.5.3](https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0548.tlg001.perseus-eng2/section%3A2.5.3/) | Grow a golden rack. Compare solid gold with a thin gold covering over a lighter core. | Get the widest spread under a fixed weight limit. |

## Head studies

The eighteen mannequins are original, stylized 3D models. The top menu chooses a study with a suggested animal. **Model** swaps the wearer and keeps your edits. Try **Greater kudu** on **Goat**, **Horse** or **Dog**. Choose **None** to inspect the surface on its own. Each study remembers your last fitting during the session.

- **Narwhal** has a straight tusk growing from the left upper jaw. The [NOAA Fisheries account](https://www.fisheries.noaa.gov/species/narwhal/science) informed the placement, spiral, mottling and flukes. The recipe uses a taper exponent of 0.58 and a three-lobed rim turning 2.8 times. These are artistic choices. Move **Motion → Twist** to zero and watch the ridges straighten. The surface area changes while the axis and acoustic profile stay the same. The sound is a hypothetical hollow replica.
- **Unicorn** holds the [*Equus unicornis*](#speculative-zoology) spiral on a single forehead mount. Try the same recipe on **Horse** to see a pair.
- **Garden hose** puts the specimen on a brass fitting. Selecting it adds 100 cm of hose if the slider is off. Change the length while watching the coils. Their winding is illustrative. The acoustic calculation uses the displayed centimetres.
- **Elephant** carries either of the two [tusk studies](#tusks-and-a-narrowing-shell) beside the trunk. Compare their tips in profile.
- **Giraffe** gets a short stem, a rounded knob and a dark tuft. A small bulge early in the radius curve produces the knob. This is a geometric analogy for the [giraffe’s hair-covered bony ossicones](https://animals.sandiegozoo.org/animal-glossary/ossicones).
- **White rhino** places two horns along the nose. Editing the larger horn changes the smaller one too. The rear copy uses 46% of the front horn’s dimensions, an artistic choice. The [International Rhino Foundation](https://rhinos.org/about-rhinos/rhino-species/white-rhino/) describes the square lip and the two horns.
- **Nautilus** puts a [hood and tentacles](https://www.aquariumofpacific.org/onlinelearningcenter/species/chambered_nautilus) at the opening. **Sea snail** carries the auger and sundial on the same body for comparison. Its feelers and eyes draw on [sundial snails](https://www.wildsingapore.com/wildfacts/mollusca/gastropoda/architectonicidae/architectonicidae.htm). The animal stays the same size during growth.

- Drag to orbit. Pinch or use the wheel to zoom from 40% to 600%. Pan with two fingers or Shift and drag. The keyboard controls are arrows, plus, minus and zero. **Fit** restores the starting view.
- **View size** changes the proportions relative to the animal. It leaves growth units, sound, surface area and branching rules unchanged. Replay holds the attachment points fixed. The size of each animal and angle of each mount were chosen for visual comparison.
- **Crossings** checks the original study. For mirrored or tandem horns, this checks a single horn against itself. Deer keep the antler study's pair check. The model omits contact with the wearer, so a tip can still pass through a cheek or an ear.

### Playing a specimen

Hold a pitch above the model and slide sideways to change register. Keyboard keys 1–4 play the resonances individually. **Chord** or key 5 plays the available notes together at their calculated intervals. On a phone, turn on **Sustain**, tap a note, then scrub the growth slider or paint the rim. Tap the active note again to stop. Sustained notes stop automatically after 30 seconds. Very short shapes may need more growth before any modes are in range.

**Listen** switches between the synthesized timbre, a pure sine at the chosen pitch and individual harmonics. Solo harmonics are raised to an audible listening level. The frequency labels follow your selection. The pressure diagram follows the underlying resonance, using the first one for chords.

**Hose length** adds up to 200 cm of tubing before the selected inlet. The length stays with the study when you change mannequins. Slide to zero to disconnect it. Sustain the unicorn’s first note at 100% growth. With the default settings the model gives about 307 Hz at zero, 153 Hz at 50 cm and 81 Hz at 100 cm. Now try the chord and watch the intervals.

Try **Red stag** at 100% with **Blow into** set to **Root**. Hold the lowest note and close **B**, the brow tine. Reopen it and try blowing into **B** instead. The root becomes an outlet. Cover every outlet to silence the instrument. **Longest path only** recalls the original one-channel experiment.

On **Ram horn**, slide **Inlet site** to move an ideal air source along the bore. The narrow end remains sealed. Listen for changes in tone colour even if the pitch barely moves. **Scale** sets physical size. See [the acoustic model](GROWTH.md#playing-the-grown-shape) for assumptions and checks.

### Antler pairs

The [deer study](work/rogi-stags.html) supplies the original branch paths and timing. Length adds each segment once on each side. Each row measures the complete pair with default paint. The fan tests recursion without a species template. See [branching patterns and sources](GROWTH.md#independent-tips-and-recursion).

| Pair | What to look for | Points | Length (u) | Area (u²) |
|---|---|---:|---:|---:|
| Red stag | Three lower tines and a crown per side | 12 | 55.84 | 52.58 |
| Velvet stag | Same growth history, with age-dependent thickening | 12 | 55.84 | 61.11 |
| Mule deer | Both daughters fork again | 10 | 46.48 | 47.49 |
| White-tailed deer | Individual tines along a continuing beam | 10 | 44.24 | 44.58 |
| Recursive fan | Four successive levels of forks | 32 | 73.21 | 49.83 |

The mule deer and white-tail have the same point count. Scrub back through their growth to see how they reach it by different routes.

Compare Red stag and Velvet stag by toggling **Thickening** on the latter. The other 34 studies open with thickening off. Try the same rule on Cylinder to isolate the effect of age on equal starting radii. See [velvet and secondary growth](GROWTH.md#velvet-and-secondary-growth).

### Transfer checks

Run `node scripts/check-compendium.cjs` to regenerate the comparisons from the original sketches and the compendium. The checks measure agreement with earlier simulations. Real specimens could have different dimensions and branching patterns.

- Across the four antelopes, two tusks, four shells and coral cup in the [earlier collection](work/rogi-corals.html), axis lengths agreed to displayed precision. The largest surface area difference was 0.81% on the coral cup. After aligning the axes, the largest root mean square distance between corresponding surface samples was 0.0254 u, also on the cup.
- All four branching plans retained their point counts, fork counts, branch start and stop times, endpoints and total lengths. Changing the rim on the red stag changes its area. Varying inheritance changes how much of that effect reaches its daughters.
- Each default produced a finite surface and the expected count of rims or points. Only Tight curl triggered the crossing warning. Growing the torus beyond closure to 120% also triggered it. The [Gaussian fork](work/rogi-antlers.html) and [shared-plane study](work/rogi-family.html) remain available for investigating the split itself.

## What the starting shapes cost

The arrows beside the specimen name move through the collection. Open the menu to jump to a particular study. Each specimen starts at a chosen growth time. The camera fits each shape independently, so use the meters to compare sizes.

| Study and reference | Shape to look for | Growth | Length (u) | Area (u²) |
|---|---|---:|---:|---:|
| [Greater kudu](https://animals.sandiegozoo.org/animals/spiral-horned-antelope) | Broad, open corkscrew | 286% | 34.57 | 136.68 |
| [Sable antelope](https://seaworld.org/animals/facts/mammals/sable-antelope/) | Ridged, strongly swept arc | 104% | 10.82 | 35.50 |
| [Scimitar-horned oryx](https://www.nationalzoo.si.edu/animals/scimitar-horned-oryx) | Slender backswept blade | 114% | 15.81 | 35.42 |
| [Blackbuck](https://www.animaldiversity.org/accounts/Antilope_cervicapra/) | Narrow, closely repeated twists | 337% | 42.80 | 136.12 |
| [Chambered nautilus](https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/chambered-nautilus) | Striped coil with a rapidly widening opening | 265% | 8.53 | 33.00 |
| [Auger shell](https://media.australian.museum/media/dd/Uploads/Documents/29129/AMS368_V6-10_lowres.4887f2d.pdf#page=6) | Long spire of stacked turns | 960% | 59.26 | 297.12 |
| [Common sundial](https://txmarspecies.tamug.edu/invertdetails.cfm?scinameID=Architectonica+nobilis) | Low spire with rows of brown markings | 470% | 19.70 | 40.61 |

Two pairs make good starting points for an area budget. The oryx is about 46% longer than the sable at almost identical cost. The blackbuck is about 24% longer than the kudu. A narrow enclosure could change which shape wins.

## How to read the meters

- **Length** accumulates the distance traveled along the centerline, including every turn. One model unit is written as u. No conversion to centimeters is assumed.
- **Surface area** sums the area of each triangle of the generated surface once. It includes modeled ridges, leaves the opening uncapped and counts both patches in a crossing. It excludes painted markings and any hypothetical inner wall. Treat it as a resource proxy. Material mass would also depend on wall thickness and density.
- **Growth** is elapsed model time, with 100% as a reference. Each shape has its own starting age. Edits regenerate the whole history.

## What the generator needed

All studies use the two editable fields. Thickness drives advance and the imbalance that bends the axis. Color controls local expansion. The horn studies vary the axis tilt, widening and ridge spacing. For shells, the size of the opening and the distance covered per turn grow together by a scale factor. The rate, tilt and initial aperture are preset parameters. Two equal painted rings can therefore produce different results across families.

The shell patterns are procedural. The brush colors still refer to growth. To see the distinction, switch from Nautilus to Sundial and compare their rings before editing either.

## Stress test of the first seven

Each study was sampled at 25%, 50%, 75%, 100%, 125% and 150% of its own starting age. The 42 final samples all had finite, positive lengths and areas. None triggered the crossing detector. This check covers discrete snapshots. Fine folds and brief contacts may escape detection.

- **Area check.** For a unit-radius cylinder of length 2π, the open surface measured 39.471 u² against 4π². A torus of major radius 2 and tube radius 1 measured 78.915 u² against 8π². Both errors were below 0.1%.
- **Crossing check.** Tight curl still triggered the warning at 138%. Narrowing the nautilus aperture parameter from 1.21 to 1.19 cleared a crossing at its starting age.
- **Growth check.** Switching shell scale from exponential to linear at the starting age caused crossings in both the nautilus and sundial at 125% and 150% of that age. Keeping a constant ratio between successive turns cleared those crossings. At extreme sizes the simulation slows the clock while preserving the scale relationship.
- **Limits.** The mesh has a fixed sampling budget. Long runs lose detail, and closely packed shell turns are especially sensitive to the aperture size. The results are suitable for comparing these game designs, with no claim of anatomical accuracy.

## Tusks and a narrowing shell

The first seven profiles reflect a sampling bias. Every rim started with a cosine variation in advance and a uniform positive expansion color. All three original shells even used the same advance and color values. In these new studies, read the graph from the oldest section on the left to the current rim on the right. Height shows mean radius before surface ornament, and horizontal distance follows the centerline. Each graph scales to its own maximum. A descending red segment means the next section is narrower.

| Study | Growth | Length (u) | Area (u²) | Rim radius (u) |
|---|---:|---:|---:|---:|
| African elephant bull · USNM 49759 | 135% | 17.03 | 74.81 | 0.91 |
| African elephant cow · USNM 165501 | 135% | 17.03 | 49.89 | 0.60 |
| *Plectostoma concinnum* | 570% | 29.28 | 107.71 | 1.12 |

### A tooth that keeps growing

[South African National Parks](https://www.sanparks.org/conservation/parks/kruger/letaba-elephant-hall/learn-more/tusks-ivory) describes elephant tusks as upper incisors that grow throughout life and can wear unevenly. The studies each show a single tusk. [Evans et al., Figure 4a](https://pmc.ncbi.nlm.nih.gov/articles/PMC8008625/#Fig4) fitted two right tusks with radius proportional to distance from the tip raised to a power. The presets use the reported exponents of 0.303 and 0.287. These describe shape along a tusk. The growth slider does not predict an elephant’s age.

At default paint, radius is `R × (s / L)^p`, where `L` is the starting example’s full length, `s` is distance from the tip and `R` is its chosen base radius. Both examples have the same model length. The bends and scale are illustrative, with no wear or breakage simulated. After the first unit of length, painting changes the exponent locally. Green holds radius steady and red narrows successive layers.

### A temporary neck

[Liew et al., Figure 5](https://peerj.com/articles/383/#fig-5) measured the changing perimeter of the shell opening in *Plectostoma concinnum*. The snail builds a spire, passes through a constriction and opens into a looser final coil. Rogi represents that change with a circular opening and an adjustable dip in radius. The timing, depth and path are illustrative. The blue ring gives the baseline expansion and the neck slider temporarily modifies it. The shell can keep advancing as the aperture narrows.

At 500% growth, compare 0% and 46% neck constriction. The former gives a widening rim of 0.86 u and the latter a narrowing rim of 0.65 u. With the default constriction the radius is about 0.49 u at 513% and recovers to 0.97 u at 540%. No earlier band loses material.

For comparison, [Kohn et al.](https://pubmed.ncbi.nlm.nih.gov/16592680/) describe cone snails dissolving a protected inner wall from several millimeters to under 0.05 mm while depositing shell elsewhere. That would require tracking wall thickness or removed material. The current surface-area meter cannot represent it.

The three new studies passed the same six growth snapshots each, with positive finite surface areas and no detected crossings. The snail also passed at 470%, 490%, 500%, 513%, 540% and 570% with constriction set to 0%, 46% and 80%. These are discrete checks of the simulated mesh.

## Coral cup and editable bases

[NOAA’s guide to the coral skeleton](https://cdhc.noaa.gov/coral-biology/coral-skeleton/) describes the skeletal cup of an individual stony coral polyp, the radiating partitions inside it and how new polyps form by budding. The Rogi study represents just the outline and outer wall of one cup. The opening at the foot, the ridges and all dimensions are illustrative.

Some [models of coral growth](https://onlinelibrary.wiley.com/doi/10.1155/2013/159170) add layers over a whole surface. Local access to resources changes as the surface grows, so branching can emerge without an explicit instruction to fork. [A study of Pocillopora verrucosa](https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1002849) examines how water flow can bias growth upstream. A single closed loop swept through time cannot produce two independent daughter rims without a split or another change to the mesh.

### What the controls do

- **Base** sets 96 radii around a center. Each paint sample and arrow stays at its original angle when the outline changes. The horns, shells and tusks multiply their usual radii by the new outline. Expansion is measured along rays from the center. For an oval or a fluted base these rays generally differ from the outward normals to the outline.
- **Exposure effect** applies only to the coral cup. At each step, the model estimates how much of the outward half-circle each point can see in the plane of the rim. It measures the highest obstruction on either side, smooths over immediate neighbors and reduces positive radial growth in proportion to the blocked angle and slider value. A setting of zero removes that feedback. This is a geometric experiment with no simulation of water, diffusion, actual nutrient uptake, budding or colony branching.
- **Area** uses the changed mesh. The presets have different starting sizes and perimeters. To isolate the effect of exposure, keep the same outline and vary just that slider.

### Checks

At 100% growth with the initial paint, the circular cup stayed at a radius of 1.746 u across exposure settings. On the fluted cup, increasing exposure from 0% to 100% moved a groove from 1.56 u to 1.16 u and a crest from 1.93 u to 1.82 u. Surface area rose from 27.01 to 28.17 u² even as the opening narrowed.

All six base presets produced finite positive areas and no detected crossings on the cup at 25%, 100%, 150% and 370% growth with exposure set to 0%, 80% and 100%. A new base can break the fit between tight coils. At the nautilus starting age the circle cleared the crossing check and the oval, clover, fluted and pebble outlines triggered it.

### Two ridges and a groove

The [2D comparison](work/rogi-coral-window.html) isolates the effect of the environment. Every point on the profile starts with the same willingness to grow. The two rules differ in what limits growth.

- **Open space** measures the portion of the upper half-circle that the neighboring ridges leave visible. This is the flat version of the Coral cup's shelter calculation.
- **Nutrients** treats the surface as an absorber. Fresh resource enters from above and, with current, from upstream. Each step estimates steady transport by diffusion and a simplified flow tangent to the bed. The surface collects incoming flux, shares it over a few adjacent cells, and converts local supply J into a growth rate proportional to `J / (0.05 + J)`. This saturates when supply is abundant.

The fastest visible point advances one vertical unit each step. The labels compare growth rates within a step. They cannot establish which environment makes the whole colony grow faster. With initial spacing 34, the groove begins at 38% of the fastest rate under open space and about 4% under still-water diffusion. The starting profile and all constants are illustrative.

The full [Pocillopora study](https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1002849) models a three-dimensional colony, water flow and local uptake. Our comparison uses a height profile, so it can sharpen ridges but cannot create overhangs or independent branches. The dissolved resource is an abstraction. [NOAA describes several ways reef-building corals obtain nutrition](https://flowergarden.noaa.gov/education/coralbasics.html), including photosynthetic partners and captured plankton.

## Antler fork

### What deer do

[Histology of growing red deer antlers](https://pubmed.ncbi.nlm.nih.gov/12867154/) shows a dome-shaped band of rapidly dividing cells near the tip. [Heckeberg et al., Figure 1](https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24956) illustrates branching in fallow deer. A growing apex can split into two, often with one daughter growing for longer and splitting again. There are exceptions. In red and fallow deer, the brow tine and main beam can already have separate growth centers early in regeneration. The review discusses inherited branching rules and uncertainty about their molecular control.

### Behind the growing tip

The [growing tip](https://pmc.ncbi.nlm.nih.gov/articles/PMC8131589/) is a region of dividing cells and developing cartilage. Its width helps set the width of the section it leaves behind. In [red deer tracked with bone labels](https://pubmed.ncbi.nlm.nih.gov/23000508/), bone continued to fill spaces in the earlier scaffold, starting toward the base and progressing toward the tips. A section can get denser while its outline changes very little.

[Studies of antler and pedicle bone](https://onlinelibrary.wiley.com/doi/full/10.1111/joa.12091) distinguish two kinds of widening. The seasonal antler adds a limited amount of bone around the outside, most clearly near its base. The permanent bony support on the skull, the pedicle, can grow wider across seasons.

### A mathematical example

The study starts with two overlapping spots of activity of equal strength and width σ. Their spacing is imposed. The number of peaks and connected outlines follows from the field. This only explains how separation could yield a fork. It leaves open what would make two biological centers move apart.

Measure positions and spacing in units of σ. For spacing d and cutoff c, define

```text
G(x,y) = exp(-((x-d/2)²+y²)/2) + exp(-((x+d/2)²+y²)/2)
active region = all points where G(x,y) ≥ c
```

The cutoff is a fraction of the peak of one isolated spot. The sum can reach 200% when the two coincide.

1. **One peak becomes two.** At the midpoint the second derivative along x is `2 exp(-d²/8) (d²/4 - 1)`. Above d = 2 its sign turns positive. The midpoint changes from a maximum into a saddle, with a higher peak on either side.
2. **One outline becomes two.** The highest activity anywhere on the dividing line is `G(0,0) = 2 exp(-d²/8)`. The regions separate once that falls below c. The critical spacing is `sqrt(8 ln(2/c))`, about 2.90 at a cutoff of 70%. Exactly at the threshold the lobes touch at one point.

The 3D study stacks contours as spacing increases and adds taper and bend for display. The overhead field and graph show the unscaled local coordinates. At spacing 3σ, changing the cutoff from 70% to 50% reconnects the regions without changing either peak. This is a geometric demonstration. It omits the cell biology, unequal growth durations, further forks and mineralization of real antlers.
