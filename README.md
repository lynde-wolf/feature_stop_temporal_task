# Feature Stop Task — Temporal Variant

Three-condition follow-up to the
[Feature Stop Task (no-plain variant)](../feature_stop_noplain/): the
conjunctive (shape AND color) rule is kept, but the color half of the
conjunction can now arrive **before** the shape and must be **held in working
memory** across a delay. Adapted from `feature_stop_noplain/`, which was in
turn adapted from `feature_stop_task/` and
`experiment_3_task/simple_stop_signal_e3/`. Tests whether the SSRT cost of
conjunctive stimulus–response binding persists (or grows) when the binding is
maintained in working memory rather than read off the display — bridging the
feature-stop series to the working-memory × stop-signal experiments (exps
1–3).

Design figure: [`notes/feature_stop_temporal_block_cascades.html`](../notes/feature_stop_temporal_block_cascades.html)
(one trial-cascade panel per condition).

## Design

Three within-subject block conditions, all running the **identical two-event
trial timeline** — fixation → cue ring → blank delay → go stimulus → ITI — so
the conditions differ only in the response rule and in *when* the color
arrives, never in pacing:

| condition | cue ring | go stimulus | rule |
|---|---|---|---|
| **control** | gray (uninformative) | 1 of 4 shapes, neutral gray | shape → key (pairs) |
| **simultaneous** | gray (uninformative) | triangle/cross in pink/blue | (shape AND color) → key, XOR |
| **temporal** | **pink or blue** (hold in memory) | triangle/cross in neutral gray | (shape AND **remembered ring color**) → key, same XOR |

The two conjunctive conditions intentionally share shapes, colors, and rule —
that holds the binding constant so **temporal vs. simultaneous isolates the
maintenance component** of the binding cost; condition-order counterbalancing
absorbs the fact that the XOR mapping is only "fresh" in whichever conjunctive
condition comes first. **Simultaneous vs. control** replicates the parent
task's conjunction cost on the new timeline.

No separate memory probe is needed in the temporal block: the XOR rule itself
is the memory test — a forgotten or mis-bound ring color surfaces as a choice
error on the go response, so temporal go accuracy doubles as the
binding-memory manipulation check.

## Trial structure

Every trial, every condition:

1. **Fixation** — 0.5 s
2. **Cue ring** — 0.5 s (*provisional; may need adjustment after piloting*).
   A hollow ring around the fixation cross: gray in control/simultaneous,
   pink or blue in temporal.
3. **Delay** — 1.5 s blank (**fixed**, no jitter)
4. **Go stimulus** — shape shown 1 s, response window 1.5 s. On stop trials
   (1/3 of test trials) the star appears around the shape at SSD after
   go-stimulus onset and stays for 0.5 s.
5. **ITI** — 0.5 s fixation

Total 4.5 s/trial. SSD staircase: 1-up/1-down targeting 50% inhibition,
initial 250 ms, ±50 ms steps, bounded [0, 1000] ms, **reset at the start of
each condition**.

## Blocks and trial counts

- 3 conditions × 3 test blocks × **60 test trials** (20 stop each) = 540 test
  trials; **60 stop trials per condition** (above the ~48/condition floor for
  stable SSRT estimation).
- Every block condition opens with instructions, then the uniform two-phase
  practice carried over from the parent: a **go-only phase** (12 trials,
  loops until go accuracy > 0.75 or 3 rounds) to learn the rule, then the
  withhold-your-response instructions, then a **with-stop phase** (12 trials,
  ~1/3 stop, same gate).
- In the temporal block, incorrect go responses during practice get a **cue
  recap** ("The ring was pink and the shape was a triangle → , key") since
  binding errors are otherwise opaque to the participant; that feedback screen
  runs 1.5 s instead of the usual 0.5 s.
- Session length estimate: 540 × 4.5 s ≈ 40.5 min of test time; the noplain
  task's 39-min mean wall-clock on the same test-trial count implies roughly a
  **~57 min session**. `config.json` says 60. Revisit after piloting.

## Stimuli

All shapes and cue rings are rendered as **inline SVG** (resolution-independent,
colored dynamically per trial); only the stop-signal star (`stopSignal.png`)
is a bitmap. Shapes fit a 160×160 viewBox with a ~120-px visual footprint; the
cue ring is an annulus (r=56, stroke 14) around the fixation cross with the
same footprint.

- **Control** — circle, square, pentagon, heart in neutral gray `#A6A6A6`:
  the four least-weird shapes from the July 2026 norming, carried over from
  the noplain feature block, split into two key-mapped pairs.
- **Simultaneous / temporal** — triangle and cross in the equiluminant pink
  `#FF79AE` / blue `#00B7C6` (CIELAB L* ≈ 67.9, from `shine_stimuli`; see the
  noplain README for the palette derivation and the protanopia caveat). The
  cross (not a star) avoids confusion with the star-shaped stop signal. Pink
  and blue never appear in the control block. The neutral gray `#A6A6A6` sits
  near the same L*, so neutral stimuli carry roughly the same luminance as the
  colored ones.

## Counterbalancing

`group_index` 1–36 cycles all cells of **6 block orders × 2 key configs × 3
control shape pairings** (block order every 1, key direction every 6, pairing
every 12). Keys: comma (index finger) and period (middle finger). The primary
control pairing (pairing 1) is circle+heart vs. square+pentagon, the most
weirdness-balanced partition. Set the deploy server's Study Collection to
**36 groups** — there is no group-index shift in this task (cf. the noplain
batch-2 +1 rotation).

## Running locally

```bash
python3 -m http.server 8793 --directory feature_stop_temporal_task
```

Then open `http://localhost:8793/` for the selector (block dropdown +
group_index with a live mapping preview), or jump straight in with URL
params:

- `http://localhost:8793/?group_index=1` — full 3-block session
- `http://localhost:8793/?task_type=temporal&group_index=1` — single condition
  (piloting); `task_type` ∈ `control` / `simultaneous` / `temporal`

The local `index.html` stubs the expfactory plugins (stop-signal, attention
check) and ends with `displayData()`; the deployed task uses the real
poldrack-plugins via `config.json` and syncs through the expfactory
deployment.

## Data fields

Per stop-signal trial (beyond the parent tasks' fields):

- `block_condition` — `control` / `simultaneous` / `temporal`
- `color` — the **rule-relevant** color (cue color in temporal, fill color in
  simultaneous, `neutral` in control) — same semantics as the parent tasks'
  `color` column
- `cue_color` — what the ring before this trial showed (`neutral` outside the
  temporal block)
- `displayed_color` — the go shape's actual fill (`neutral` in temporal and
  control)
- `cue_duration` / `delay_duration` — session-level constants stamped on every
  row
- Cue and delay screens are logged as their own rows (`test_cue` /
  `test_delay`, `practice_cue` / `practice_delay`) with `cue_color` on cue
  rows.

## Provisional parameters (flagged for post-pilot review)

- **Cue duration 0.5 s** — generous for a single color, but untested.
- **RT-feedback thresholds** — control 800 ms, simultaneous 900 ms, temporal
  900 ms (100 ms below the intended QC bounds, following the noplain
  convention). No data yet on how the maintenance demand shifts temporal go
  RT; set the analysis pipeline's QC bounds first, then re-derive these.
- **Fixed 1.5 s delay** — fully predictable foreperiod; if piloting shows
  anticipatory responding (go RTs bunched near stimulus onset or elevated
  stop-failure rates early in the SSD range), consider a modest jitter.

## Ambiguities & choices made

- **Uninformative ring color**: the same neutral gray as the control shapes
  (`#A6A6A6`), so "ring = no information" is carried by color identity, not
  luminance.
- **Ring vs. filled patch as the color carrier**: ring around fixation — a
  filled patch would read as another shape (a filled circle IS a control
  stimulus).
- **Delay screen**: fully blank (no fixation cross), per the design figure —
  distinguishes the retention interval from fixation/ITI.
- **Cue on every trial** (not just temporal): keeps the three conditions'
  trial timelines identical so pacing/delay cannot confound the condition
  contrasts.
- **`color` column semantics**: kept as the rule-relevant color so the
  analysis pipeline's (shape, color) → key checks work unchanged across all
  three conditions; the display-side facts live in `cue_color` /
  `displayed_color`.

## Caveats

- Not yet preregistered; trial counts and timing reflect the July 2026 design
  discussion (see the design figure in `notes/`).
- Local `localSave`/`displayData` is for piloting only; real data collection
  runs through the expfactory deployment (as with the parent tasks).
- The protanopia deltaE-9 caveat on the pink/blue pair (see the noplain
  README) applies to both conjunctive conditions; the normal-color-vision
  inclusion criterion carries that weight.
