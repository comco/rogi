# Rogi · Design history

What would a player learn if the only way to sculpt a horn were to change the way it grows?

## From a brush mark to a surface

The first sketches explored a drawing gesture that could work on a phone. A mark on the rim specifies a local growth rate. Every new layer uses the same rule, so even a small imbalance can leave a long trace.

The first useful test was a cylinder. Uniform advance keeps it straight. More advance on one side puts that side on the outside of a bend. A second channel controls whether the rim expands or contracts. This separation makes a cone and a torus useful checks. A cone changes radius while its axis stays straight. A torus keeps its radius while its axis turns through a full circle.

The [arrow study](work/rogi-arrows.html) added handles for editing the same two quantities. An open question is how much of the rule a new player can infer without labels. A freehand starting outline and a base that changes over time remain promising extensions.

## Age changed the puzzle

The [horn study](work/rogi-growth.html) moved new material to the base, leaving the oldest material at the tip. Continuing past a reference age revealed that an old band can swing back into the growing surface. The [contact study](work/rogi-contact.html) added a crossing warning and optional pause. Length and surface area became useful measurements.

**Proposed challenge.** Maximize the length of a horn inside a bounded space with an area allowance. Decide whether every intermediate shape has to fit. A final-stage check alone would miss a tip that passed through the wall halfway through growth.

## When one rim becomes two

Shell experiments brought in taper, changes of scale and narrowing apertures. The [coral experiment](work/rogi-coral-window.html) asked how neighbouring ridges might compete for exposure. Antlers posed a different problem. A single moving plane could represent a split for a short time, but the two new tips needed independent directions.

The [recursive study](work/rogi-stags.html) gave daughters their own moving frames, growth durations and permission to split again. A later rule let older tissue thicken after the tip had moved on. The collection became a set of regression cases for each new generalization. A shared model is useful only if a player can still recognize and reproduce the earlier shapes.

## Speculative Zoology

Mounting a specimen on a head made scale and orientation easier to judge. Separating the mount from the growth recipe also turned the fitting room into a playground for improbable animals. The [field book](SPECIMENS.md#speculative-zoology) distinguishes folklore, natural references and invented anatomy.

The next question was what a hollow copy would sound like. A simple pipe gave a reference pitch. Forks, capped openings, different inlets and a hose tested whether the model really used the whole connected air column. A comparison between a played resonance and a wind-driven whistle showed why the source of excitation matters.

## A crown selected by ear

The Shadhavar provided a test with 42 possible outlets. A first pass shaped noise around calculated resonances. The next pass let the returning pressure waves deflect small jets at the mouths. As the wind changed, a sustained whistle could appear, jump to a different register or fade.

That observation suggested an inverse problem. Keep the air fixed and vary how far each terminal branch grows. Select the crowns whose sound comes closest to three target pitches at once. The first preserved [singing lineage](SPECIMENS.md#field-trial--the-singing-lineage) came from a search for a major triad. It produced a whole-tone cluster instead. The unexpected result became a reproducible specimen and a new target.

## Open directions

- **A puzzle by ear.** Hide a horn, play its sound, and accept different shapes that produce a close match. Begin with a single pitch before scoring timbre.
- **A climate for a chord.** Compare a specialist crown with one selected across a range of wind speeds and bearings. Measure how long all three pitches survive.
- **A mathematical field guide.** Let players browse by growth rule and compare species at equal age or equal material cost.
- **A first game loop.** Choose one short experiment, watch a player make a prediction, and see whether the result guides their next edit. Use that observation to choose the first formal game objective.

## Research trail

[Picado’s horn model](https://www.mat.uc.pt/~picado/conchas/eng/cornoseng.html) motivates the unequal-growth experiment. [Moulton and Goriely](https://people.maths.ox.ac.uk/moulton/JMB-Growth_kinematics.pdf) provide a framework for evolving a rim. [Perfect Freehand](https://github.com/steveruizok/perfect-freehand) suggests ways to vary brush width on a touchscreen. The [model notes](GROWTH.md) trace the acoustic experiments and their limitations.
