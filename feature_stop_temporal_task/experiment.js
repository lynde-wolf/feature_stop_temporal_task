/* ************************************ */
/*     Feature Stop Temporal Task       */
/* ************************************ */
/*  LWG 2026
/* ************************************ */
/*       Define Helper Functions        */
/* ************************************ */

/* Roundtable API */
// Prolific passes participant identifiers as URL parameters — this study is
// configured (Prolific "Recording Prolific IDs" → URL parameters) to send
// PROLIFIC_ID / STUDY_ID / SESSION_ID. Read them once at load so they can
// (a) tag the Roundtable session via data-user-id and (b) be stamped into the
// trial data alongside the Roundtable session id. Together that gives a
// deterministic PROLIFIC_ID ↔ Roundtable-session join, replacing the manual
// VPN-activity crosswalk. All lookups are guarded: locally (or if a param is
// absent) they resolve to '' and nothing breaks.
var rtUrlParams = new URLSearchParams(window.location.search);
// Prefer PROLIFIC_ID (this study's configured param); fall back to Prolific's
// default PROLIFIC_PID placeholder in case the study config changes.
var prolificId =
  rtUrlParams.get('PROLIFIC_ID') || rtUrlParams.get('PROLIFIC_PID') || '';
var prolificStudyId = rtUrlParams.get('STUDY_ID') || '';
var prolificSessionId = rtUrlParams.get('SESSION_ID') || '';

// rt.js exposes window.getRoundtableSessionId() once it has initialized (the
// id lives in sessionStorage, per tab). It returns nothing until then, so we
// read it lazily at stamp time rather than caching. Named distinctly from the
// global so this wrapper can't clobber Roundtable's own function.
function readRtSessionId() {
  try {
    return typeof window.getRoundtableSessionId === 'function'
      ? window.getRoundtableSessionId() || ''
      : '';
  } catch (e) {
    return '';
  }
}

const script = document.createElement('script');
script.src = 'https://cdn.roundtable.ai/v1/rt.js';
script.dataset.siteKey = 'pub-79mS8k3mSPfyoMLcjICe';
// Tag the Roundtable session with the Prolific ID (stable per participant) so
// Roundtable's own dashboard/report is keyed by PROLIFIC_ID directly.
if (prolificId) script.dataset.userId = prolificId;
window.addEventListener('load', (event) => {
  console.log('Roundtable API loaded');
  document.body.appendChild(script);
});

/* ---- Covert Bot / Automation Detection ---- */
var botFingerprint = {};

var botFingerprintTrial = {
  type: jsPsychCallFunction,
  func: function () {
    var f = {};
    // Automation tool flags
    f.webdriver = !!navigator.webdriver;
    f.headless = /HeadlessChrome/i.test(navigator.userAgent || '');
    f.phantomjs = !!window._phantom || !!window.callPhantom;
    f.selenium =
      !!window.__selenium_evaluate ||
      !!window.__selenium_unwrapped ||
      !!document.querySelector('[selenium-evaluate]');
    f.puppeteer = !!window.__puppeteer_evaluation_script__;
    f.playwright = !!window.__playwright;

    // Browser environment signals
    f.languagesLen = (navigator.languages || []).length;
    f.pluginsLen = (navigator.plugins || []).length;
    f.hardwareConcurrency = navigator.hardwareConcurrency || 0;
    f.platform = navigator.platform || '';
    f.hasTouchSupport = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // Composite flag: any automation indicator detected
    f.anyAutomationFlag =
      f.webdriver || f.headless || f.phantomjs || f.selenium || f.puppeteer || f.playwright;

    botFingerprint = f;
    jsPsych.data.addProperties({ bot_fingerprint: JSON.stringify(f) });
  },
};

var staticITIms = 500; // 0.5 s fixed ITI

function shuffleArray(array) {
  // Create a copy of the original array
  const shuffledArray = [...array];

  // Perform Fisher-Yates shuffle
  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  }

  return shuffledArray;
}

const getExpStage = () => expStage;

const getCurrAttentionCheckQuestion = () =>
  `${currentAttentionCheckData.Q} <div class=block-text>This screen will advance automatically in 1 minute. Do not press shift.</div>`;

const getCurrAttentionCheckAnswer = () => currentAttentionCheckData.A;

var attentionCheckData = [
  // key presses
  {
    Q: "<p class='block-text'>Press the q key</p>",
    A: 81,
  },
  {
    Q: "<p class='block-text'>Press the p key</p>",
    A: 80,
  },
  {
    Q: "<p class='block-text'>Press the r key</p>",
    A: 82,
  },
  {
    Q: "<p class='block-text'>Press the s key</p>",
    A: 83,
  },
  {
    Q: "<p class='block-text'>Press the t key</p>",
    A: 84,
  },
  {
    Q: "<p class='block-text'>Press the j key</p>",
    A: 74,
  },
  {
    Q: "<p class='block-text'>Press the k key</p>",
    A: 75,
  },
  {
    Q: "<p class='block-text'>Press the e key</p>",
    A: 69,
  },
  {
    Q: "<p class='block-text'>Press the m key</p>",
    A: 77,
  },
  {
    Q: "<p class='block-text'>Press the i key</p>",
    A: 73,
  },
  {
    Q: "<p class='block-text'>Press the u key</p>",
    A: 85,
  },
  // alphabet
  // start
  {
    Q: "<p class='block-text'>Press the key for the first letter of the English alphabet.</p>",
    A: 65,
  },
  {
    Q: "<p class='block-text'>Press the key for the second letter of the English alphabet.</p>",
    A: 66,
  },
  {
    Q: "<p class='block-text'>Press the key for the third letter of the English alphabet.</p>",
    A: 67,
  },
  // end
  {
    Q: "<p class='block-text'>Press the key for the third to last letter of the English alphabet.</p>",
    A: 88,
  },
  {
    Q: "<p class='block-text'>Press the key for the second to last letter of the English alphabet.</p>",
    A: 89,
  },
  {
    Q: "<p class='block-text'>Press the key for the last letter of the English alphabet.</p>",
    A: 90,
  },
];
attentionCheckData = shuffleArray(attentionCheckData);
var currentAttentionCheckData = attentionCheckData.shift();

const getInstructFeedback =
  () => `<div class = centerbox><p class = center-block-text>
    ${feedbackInstructText}
    </p></div>`;

const getFeedback =
  () => `<div class = bigbox><div class = picture_box><p class = block-text>
    ${feedbackText}
    </font></p></div></div>`;

// Trial builders (used by all three block conditions: control, simultaneous,
// temporal).
// Each block practices in two phases — a go-only phase to learn the rule, then
// a phase with stop signals — of practicePhaseLen trials each. The same
// builders produce the test set (numTrialsPerBlock trials per test block).

// One fresh 'go' trial object per (shape, color) combo for the given block.
// In the temporal block, `color` is the CUE-RING color (the shape itself is
// drawn neutral); in the simultaneous block it is the shape's fill color; in
// the control block it is always 'neutral'.
var goCombosForBlock = function (blockCondition) {
  var blockShapes = shapesForBlock(blockCondition);
  var stimColors = stimColorsForBlock(blockCondition);
  var combos = [];
  for (var s = 0; s < blockShapes.length; s++) {
    for (var c = 0; c < stimColors.length; c++) {
      combos.push({
        stim: blockShapes[s],
        color: stimColors[c],
        block_condition: blockCondition,
        correct_response: getResponseForStim(blockShapes[s], stimColors[c]),
        condition: 'go',
      });
    }
  }
  return combos;
};

// n trials drawn as evenly as possible from combos: whole repeats of the full
// combo set, then the remainder sampled with replacement (needed when n is not
// a multiple of the combo count). Each returned object is a fresh clone so
// later per-trial mutation (assigning stop conditions) can't alias.
var balancedDraw = function (combos, n) {
  var trials = [];
  var whole = Math.floor(n / combos.length);
  for (var r = 0; r < whole; r++) {
    for (var i = 0; i < combos.length; i++) {
      trials.push(Object.assign({}, combos[i]));
    }
  }
  var extra = jsPsych.randomization.sampleWithReplacement(
    combos,
    n - trials.length
  );
  for (var e = 0; e < extra.length; e++) trials.push(Object.assign({}, extra[e]));
  return trials;
};

// Go-only practice round (no stop signals): teaches the rule -> key binding.
var createGoRound = function (n, blockCondition) {
  return shuffleArray(balancedDraw(goCombosForBlock(blockCondition), n));
};

// n trials with stop signals: exactly round(n/3) become stop trials. Used for
// both the with-stop practice phase (n=12) and each test block (n=60).
var createStopRound = function (n, blockCondition) {
  var trials = shuffleArray(balancedDraw(goCombosForBlock(blockCondition), n));
  var nStop = Math.round(n / 3);
  var conds = [];
  for (var i = 0; i < n; i++) conds.push(i < nStop ? 'stop' : 'go');
  conds = shuffleArray(conds);
  for (var j = 0; j < trials.length; j++) trials[j].condition = conds[j];
  return trials;
};

// Geometry shared by renderColoredShape and miniSvg. Returns the inner SVG
// element string for a given shape, sized to a 160x160 viewBox.
var shapeInnerSvg = function (shape, hex) {
  if (shape === 'circle') {
    return '<circle cx="80" cy="80" r="60" fill="' + hex + '"/>';
  }
  if (shape === 'pentagon') {
    // Regular pentagon, point-up, circumradius 60 (matches circle).
    return (
      '<polygon points="80,20 137.1,61.5 115.3,128.5 44.7,128.5 22.9,61.5" fill="' +
      hex +
      '"/>'
    );
  }
  if (shape === 'triangle') {
    // Equilateral-ish triangle, point up, fills the 120x120 bounding box.
    return '<polygon points="80,20 140,134 20,134" fill="' + hex + '"/>';
  }
  if (shape === 'cross') {
    // Plus/cross, arm width 40, spanning the 120x120 bounding box. Chosen for
    // the conjunctive rule instead of a star so the stimulus is not confused
    // with the star-shaped stop signal.
    return (
      '<polygon points="60,20 100,20 100,60 140,60 140,100 100,100 100,140 60,140 60,100 20,100 20,60 60,60" fill="' +
      hex +
      '"/>'
    );
  }
  if (shape === 'heart') {
    // Classic two-lobe heart, point-down, within the 120x120 bounding box.
    return (
      '<path d="M80,45 C70,25 30,25 30,60 C30,95 80,120 80,135 ' +
      'C80,120 130,95 130,60 C130,25 90,25 80,45 Z" fill="' +
      hex +
      '"/>'
    );
  }
  // square — slight corner softening (rx=4).
  return (
    '<rect x="20" y="20" width="120" height="120" rx="4" ry="4" fill="' +
    hex +
    '"/>'
  );
};

// Ring (annulus) used for the pre-stimulus cue: hollow circle around the
// fixation cross. Same 160 viewBox as the shape stimuli; outer edge matches
// the 120-px visual footprint of the shapes.
var ringInnerSvg = function (hex) {
  return (
    '<circle cx="80" cy="80" r="56" fill="none" stroke="' +
    hex +
    '" stroke-width="14"/>'
  );
};

var renderColoredShape = function (shape, color) {
  var hex = colorHex[color] || colorHex.neutral;
  return (
    '<svg width="160" height="160" viewBox="0 0 160 160" class="center">' +
    shapeInnerSvg(shape, hex) +
    '</svg>'
  );
};

var renderCueRing = function (color) {
  var hex = colorHex[color] || colorHex.neutral;
  return (
    '<svg width="160" height="160" viewBox="0 0 160 160" class="center">' +
    ringInnerSvg(hex) +
    '</svg>'
  );
};

var getStopStim = function () {
  return "<img class='center' src='" + pathSource + "stopSignal.png'>";
};

// Cue color for the UPCOMING trial: peek (don't shift) the front of the stim
// queue. Only the temporal block has informative cues; the control and
// simultaneous blocks show the same ring in neutral gray every trial so all
// three conditions share an identical cue -> delay -> go trial timeline.
var getCueColor = function () {
  if (currentBlockCondition === 'temporal' && stims.length > 0) {
    return stims[0].color;
  }
  return 'neutral';
};

// Cue screen: ring around the fixation cross.
var getCueStim = function () {
  cueColor = getCueColor();
  return (
    '<div class = centerbox><div class = fixation>+</div><div class = cue-text>' +
    renderCueRing(cueColor) +
    '</div></div>'
  );
};

var getStim = function () {
  stim = stims.shift();
  shape = stim.stim;
  color = stim.color;
  correct_response = stim.correct_response;
  condition = stim.condition;

  // The temporal block draws the go shape in neutral — its color half of the
  // conjunction was carried by the cue ring and must come from memory.
  var displayColor = currentBlockCondition === 'temporal' ? 'neutral' : color;

  stim = {
    image:
      '<div class = centerbox><div class = cue-text>' +
      renderColoredShape(shape, displayColor) +
      '</div></div>',
    data: {
      stim: shape,
      color: color,
      displayed_color: displayColor,
      block_condition: stim.block_condition || currentBlockCondition,
      condition: condition,
      correct_response: condition === 'go' ? correct_response : null,
    },
  };

  stimData = stim.data;
  return stim.image;
};

const getCurrBlockNum = () =>
  getExpStage() === 'practice' ? practiceCount : testCount;

const getSSD = () => SSD;

const getCondition = () => condition;

const getCorrectResponse = () => correct_response;

var appendData = function (data) {
  currentTrial += 1;

  data.stim = stimData.stim;
  data.color = stimData.color;
  data.displayed_color = stimData.displayed_color;
  // cue_color: what the ring before this trial actually showed. Informative
  // (== data.color) only in the temporal block; neutral elsewhere.
  data.cue_color =
    stimData.block_condition === 'temporal' ? stimData.color : 'neutral';
  data.block_condition = stimData.block_condition;
  data.group_index = group_index;
  data.block_order_idx = blockOrderIdx;
  data.key_config_idx = keyConfigIdx;
  data.pairing_idx = pairingIdx;
  data.correct_response = correct_response;
  data.current_trial = currentTrial;
  data.condition = stimData.condition;
  data.block_num = getExpStage() == 'practice' ? practiceCount : testCount;
  // Practice phase tag ('no_stop' / 'with_stop'; null during the test).
  data.practice_phase =
    getExpStage() === 'practice' ? practicePhase : null;

  if (data.condition == 'stop') {
    data.correct_trial = data.response === null ? 1 : 0;
    if (data.response == null && SSD < maxSSD) {
      SSD += 50;
    } else if (data.response != null && SSD > minSSD) {
      SSD -= 50;
    }
  } else {
    data.correct_trial = data.response === data.correct_response ? 1 : 0;
  }
};

/* ************************************ */
/*    Define Experimental Variables     */
/* ************************************ */
const fixationDuration = 500;
// New two-event trial structure (vs the parent feature-stop tasks): every
// trial in every condition is fixation -> cue ring -> blank delay -> go
// stimulus -> ITI, so the conditions differ only in the response rule and in
// WHEN the color arrives, never in pacing.
const cueDuration = 500; // provisional; may need adjustment after piloting
const delayDuration = 1500; // fixed (no jitter)

// Control-block shapes: the four LEAST-WEIRD shapes from the July 2026
// norming (n=9 raters via rank_shapes.html; Kendall's W = .85; shapes ranked
// most(1) -> least(10) weird): circle 9.33, square 9.22, pentagon 5.56,
// heart 4.33 (mean rank 7.11) — carried over from feature_stop_noplain's
// feature block. They appear here in a single neutral gray, giving a
// shape -> key simple-stop rule on the new cue -> delay -> go timeline.
var shapes = ['circle', 'square', 'pentagon', 'heart'];

// The three disjoint ways to partition the 4-shape set into two response-key
// groups. Index 0 is the PRIMARY grouping (used for group_index 1, and the
// design's intended grouping): circle+heart (mean weirdness rank 6.83) vs
// square+pentagon (7.39) is the most weirdness-balanced partition, so the two
// response keys stay matched. group[0] -> possibleResponses[0] (comma for key
// config 0), group[1] -> possibleResponses[1] (period). Indices 1-2 are the
// remaining partitions, retained only for the pairing counterbalancing.
var shapePairings = [
  [['circle', 'heart'], ['square', 'pentagon']],
  [['circle', 'square'], ['pentagon', 'heart']],
  [['circle', 'pentagon'], ['square', 'heart']],
];

// Dedicated shapes for the two conjunctive conditions (simultaneous and
// temporal), NOT used in control. This isolates the conjunctive AND-binding
// cost from any proactive interference with a previously-learned
// shape -> key mapping. The two conjunctive conditions deliberately SHARE
// shapes, colors, and rule — that holds the binding constant so
// temporal vs simultaneous isolates the maintenance component;
// condition-order counterbalancing absorbs the fact that the XOR mapping is
// only "fresh" in whichever conjunctive condition comes first.
var conjShapes = ['triangle', 'cross'];
// pairOf-style mapping for the conjunctive rule: triangle -> group 0,
// cross -> group 1. Combined with color index via XOR inside
// getKeyMappingForTask, this gives the 2-shape x 2-color -> 2-key
// conjunctive structure.
var conjPairOf = { triangle: 0, cross: 1 };

var possibleResponses;
// keyMap[shape][color] -> key character.
// Rebuilt per block via getKeyMappingForTask(keyConfigIdx, blockCondition).
var keyMap = {};

// The three within-subjects block conditions:
//   - control:      neutral shapes, neutral (uninformative) cue ring;
//                   shape -> key
//   - simultaneous: pink/blue shapes, neutral (uninformative) cue ring;
//                   (shape,color) -> key, color read off the display
//   - temporal:     neutral shapes, pink/blue (informative) cue ring;
//                   (shape,cue color) -> key, color held across the delay
var blockConditions = ['control', 'simultaneous', 'temporal'];

// All 6 permutations of the 3 conditions (full block-order counterbalancing).
var taskOrders = [
  ['control', 'simultaneous', 'temporal'],
  ['control', 'temporal', 'simultaneous'],
  ['simultaneous', 'control', 'temporal'],
  ['simultaneous', 'temporal', 'control'],
  ['temporal', 'control', 'simultaneous'],
  ['temporal', 'simultaneous', 'control'],
];

function getKeyMappingForTask(keyConfigIdx, blockCondition) {
  // keyConfigIdx (0 or 1) counterbalances finger assignment.
  //   keyConfig 0: possibleResponses[0] = index (comma), [1] = middle (period)
  //   keyConfig 1: flipped
  var indexFinger = ['index finger', ',', 'comma key (,)'];
  var middleFinger = ['middle finger', '.', 'period key (.)'];

  if (keyConfigIdx === 0) {
    possibleResponses = [indexFinger, middleFinger];
  } else {
    possibleResponses = [middleFinger, indexFinger];
  }

  // pairing[0] = shapes assigned to possibleResponses[0]'s key in the
  // control block; pairing[1] = shapes assigned to possibleResponses[1]'s.
  var pairing = shapePairings[pairingIdx];
  var pairOf = {};
  for (var p = 0; p < 2; p++) {
    for (var s = 0; s < pairing[p].length; s++) {
      pairOf[pairing[p][s]] = p;
    }
  }

  // Build keyMap for the current block condition. The control condition uses
  // its own dedicated shape set, so its map is fully independent of the
  // conjunctive map.
  // Control:      shapes, shape determines key; single neutral color.
  // Simultaneous / temporal: conjShapes, a SEPARATE shape set; key is
  //               pair-membership XOR color index, where pair-membership is
  //               given by conjPairOf. The two conjunctive conditions share
  //               the SAME map — only where the color comes from differs
  //               (display vs memory), which is the experimental manipulation.
  keyMap = {};
  for (var i = 0; i < shapes.length; i++) keyMap[shapes[i]] = {};
  for (var ic = 0; ic < conjShapes.length; ic++) keyMap[conjShapes[ic]] = {};

  if (blockCondition === 'control') {
    for (var s3 = 0; s3 < shapes.length; s3++) {
      for (var c = 0; c < controlColors.length; c++) {
        keyMap[shapes[s3]][controlColors[c]] =
          possibleResponses[pairOf[shapes[s3]]][1];
      }
    }
  } else {
    // simultaneous / temporal: AND-binding over (shape, color) using the
    // dedicated conjShapes and conjColors sets. pair XOR color.
    for (var s4 = 0; s4 < conjShapes.length; s4++) {
      for (var c2 = 0; c2 < conjColors.length; c2++) {
        var keyIdx = conjPairOf[conjShapes[s4]] ^ c2;
        keyMap[conjShapes[s4]][conjColors[c2]] = possibleResponses[keyIdx][1];
      }
    }
  }
}

var getResponseForStim = function (shape, color) {
  return keyMap[shape][color];
};

var group_index = (function () {
  var gi = typeof window.efVars !== 'undefined' ? window.efVars.group_index : 1;
  return Number.isFinite(gi) ? gi : 1;
})();

// Counterbalance: group_index 1..36 cycles through all 36 unique combos
// (6 block orders x 2 key configs x 3 shape pairings), matching the parent
// feature_stop_task's 36-cell scheme. conjShapes are dedicated to the
// conjunctive conditions (not in shapePairings), so no extra dimension is
// needed to "pick" them. No index shift here (cf. feature_stop_noplain's
// batch-2 +1 rotation) — this task starts from a fresh sample; set the deploy
// server's Study Collection to 36 groups.
var blockOrderIdx = ((group_index - 1) % 6 + 6) % 6;
var keyConfigIdx = Math.floor((group_index - 1) / 6) % 2;
if (keyConfigIdx < 0) keyConfigIdx += 2;
var pairingIdx = Math.floor((group_index - 1) / 12) % 3;
if (pairingIdx < 0) pairingIdx += 3;
var blockOrder = taskOrders[blockOrderIdx];

// Per-block stim set. The control condition uses its own dedicated shape set:
//   control -> shapes (circle/square/pentagon/heart)
//   simultaneous / temporal -> conjShapes (triangle/cross)
// so no shape ever carries a learned shape -> key code from the control rule
// into the conjunctive rule.
function shapesForBlock(blockCondition) {
  return blockCondition === 'control' ? shapes : conjShapes;
}

// Per-block rule colors. Control is single-neutral (shape-only rule);
// simultaneous and temporal share the dedicated pink/blue set. In the
// temporal block these are CUE-RING colors; in the simultaneous block they
// are shape fill colors.
function stimColorsForBlock(blockCondition) {
  return blockCondition === 'control' ? controlColors : conjColors;
}

// Optional: allow URL/efVars to force a single block condition (for piloting).
var forcedBlockCondition =
  typeof window.efVars !== 'undefined' && window.efVars.task_type
    ? window.efVars.task_type
    : null;
if (
  forcedBlockCondition &&
  blockConditions.indexOf(forcedBlockCondition) !== -1
) {
  blockOrder = [forcedBlockCondition];
}

// Control condition renders every shape in the single neutral gray.
var controlColors = ['neutral'];
// Dedicated colors for the conjunctive conditions: the equiluminant pink and
// blue carried over from feature_stop_noplain (see shine_stimuli/README.md:
// each hex converted to CIELAB (D65), L* set to the common target 67.9 with
// the LCh hue angle held fixed and chroma reduced only as needed to stay in
// gamut). Red/yellow/green are avoided everywhere because of their stop/go
// associations. Pink/blue never appear in the control block, so neither the
// shape NOR the color code carries over from control into the conjunctive
// binding. Trade-off of equating luminance (Machado et al., 2009 CVD
// simulations): the pink/blue pair falls to CIELAB deltaE 9 under protanopia,
// so the normal-color-vision inclusion criterion carries the weight the old
// palette's lightness cue used to.
var conjColors = ['pink', 'blue'];
var colorHex = {
  pink: '#FF79AE',
  blue: '#00B7C6',
  // Neutral gray for control/temporal shapes and the uninformative cue ring;
  // close to the equiluminant target (L* ~ 68) so neutral stimuli carry the
  // same luminance as the pink/blue ones.
  neutral: '#A6A6A6',
};
var color = null;
var cueColor = 'neutral';

// currentBlockCondition is mutated by setupBlock() before each block timeline.
// Initialised to the first block so module-level prompt strings have something
// sensible to render against during script load.
var currentBlockCondition = blockOrder[0];

getKeyMappingForTask(keyConfigIdx, currentBlockCondition);

const choices = [
  possibleResponses[0][1],
  possibleResponses[1][1],
];

var endText = `
  <div class="centerbox">
    <p class="center-block-text">Thanks for completing this task!</p>
    <p class="center-block-text">Press <i>enter</i> to continue.</p>
  </div>
`;

var feedbackInstructText = `
  <p class="center-block-text">
    Welcome! This experiment will take around 60 minutes.
  </p>
  <p class="center-block-text">
    To avoid technical issues, please keep the experiment tab (on Chrome or Firefox) active and in fullscreen mode for the whole duration of each task.
  </p>
  <p class="center-block-text"> Press <i>enter</i> to begin.</p>
`;

var expStage = 'practice';
// *: Timing
const stimStimulusDuration = 1000;
const stimTrialDuration = 1500;

// generic task variables
var sumInstructTime = 0; // ms
var instructTimeThresh = 5; // /in seconds
var runAttentionChecks = true;

// Every block practices in two phases of practicePhaseLen trials each:
//   Phase 1 (go only, NO stop signals): learn the rule -> key binding.
//   Then a stop-signal (withhold-your-response) instruction screen.
//   Phase 2 (WITH stop signals, ~1/3 stop): practice stopping.
// Each phase loops (up to practiceThresh times) until its go-accuracy gate
// (practiceAccuracyThresh) is met. 12 divides evenly for all three
// conditions (control 4 combos, simultaneous 4, temporal 4).
var practicePhaseLen = 12;
// 60 test trials per block: createStopRound assigns exactly round(n/3) = 20
// stop trials per block; 60 is a multiple of every condition's 4-combo set,
// so go trials are exactly balanced across stimuli. 3 test blocks per
// condition x 20 stop = 60 stop trials per condition (above the ~48/condition
// floor for stable SSRT estimation), 540 test trials total. At the 4.5 s
// two-event trial (0.5 fixation + 0.5 cue + 1.5 delay + 1.5 response window
// + 0.5 ITI) that is ~40.5 min of test time; the noplain task's 39-min mean
// wall-clock on the same test-trial count implies roughly a ~57 min session.
var numTrialsPerBlock = 60;
// numTestBlocks runs of testNode PER block condition. We loop the block
// condition externally (3 conditions x 3 test blocks each = 9 test blocks
// total). Within a condition, testNode shows "X out of N blocks of trials"
// progress feedback between blocks.
var numTestBlocks = 3;
// Session-level counter tracking how many block conditions have completed.
var sessionBlockIdx = 0;
// numSessionBlocks set to blockOrder.length in feature_stop_temporal_task_init,
// since blockOrder may be a single-element override via efVars.task_type.
var numSessionBlocks = blockConditions.length;

var practiceThresh = 3; // max number of times to repeat practice
var accuracyThresh = 0.8;
var practiceAccuracyThresh = 0.75;

var missedResponseThresh = 0.1;
// Per-condition "responding too slowly" feedback thresholds (ms), following
// the noplain convention of sitting 100 ms below each condition's QC go-RT
// bound. Control inherits the noplain feature bound (800); both conjunctive
// conditions inherit the noplain conjunctive bound (900). PROVISIONAL for the
// temporal condition — no data yet on how the maintenance demand shifts go
// RT; revisit alongside the analysis pipeline's QC thresholds after piloting.
var rtThreshByCondition = { control: 800, simultaneous: 900, temporal: 900 };
// Fallback preserves the pre-July-2026 uniform 750 ms for any unexpected
// condition value.
var rtThreshForBlock = function () {
  return rtThreshByCondition[currentBlockCondition] || 750;
};

var SSD = 250;
var maxSSD = 1000;
var minSSD = 0;

var currentTrial = 0;
var correct_response = null;
var stimData = null;
var condition = null;

var maxStopCorrect = 0.75;
var minStopCorrect = 0.25;
var maxStopCorrectPractice = 1;
var minStopCorrectPractice = 0;

// shapes and shapePairings are declared earlier (near the keyMap logic) so
// they're defined before the initial getKeyMappingForTask() call.

/* Image paths — resolved dynamically from the URL experiment.js was loaded from,
   so this works under any deploy (local file://, /static/experiments/<folder>/,
   /deployment/repo/<repo>/<sha>/<folder>/, etc.) without hardcoding a folder name. */
var pathSource = (function () {
  var script = document.currentScript;
  if (!script) {
    // Fallback for environments where currentScript isn't set during execution.
    var scripts = document.getElementsByTagName('script');
    for (var i = scripts.length - 1; i >= 0; i--) {
      if (scripts[i].src && scripts[i].src.indexOf('experiment.js') !== -1) {
        script = scripts[i];
        break;
      }
    }
  }
  return script && script.src
    ? script.src.replace(/[^/]*$/, '') + 'images/'
    : 'images/';
})();

// Shape stimuli and cue rings are rendered as inline SVG (see
// renderColoredShape / renderCueRing), so only the stop-signal star needs
// preloading.
var images = [pathSource + 'stopSignal.png'];

// Per-block label for a (shape,color) stim.
//   control:      shape name (always neutral)
//   simultaneous: "pink triangle", "blue cross", etc.
//   temporal:     "pink ring then triangle", etc. (ring color + later shape)
var labelFor = function (shape, color) {
  if (currentBlockCondition === 'simultaneous') return color + ' ' + shape;
  if (currentBlockCondition === 'temporal') {
    return color + ' ring then ' + shape;
  }
  return shape;
};

// mappingLines / promptText / promptTextList / ruleParagraphs are rebuilt
// per block via buildPromptsForBlock() so the wording reflects the current
// rule set.
var mappingLines = [];
var promptTextList = '';
var promptText = '';
var ruleParagraphs = '';

// Whether prompts/instructions mention the stop-signal star. False during every
// block's go-only practice phase; flipped back to true (with prompts rebuilt)
// right before the stop-signal instructions and stop phase.
var includeStopRule = true;
// Tags each practice trial by phase for analysis: 'no_stop' (go-only phase) or
// 'with_stop' (stop phase). null during the test.
var practicePhase = null;

function buildPromptsForBlock(blockCondition) {
  currentBlockCondition = blockCondition;
  var stimColors = stimColorsForBlock(blockCondition);

  // Group stim labels (and raw shape/color pairs) by the key they map to.
  var byKey = [
    { resp: possibleResponses[0], stims: [], pairs: [] },
    { resp: possibleResponses[1], stims: [], pairs: [] },
  ];
  var blockShapes = shapesForBlock(blockCondition);
  for (var s = 0; s < blockShapes.length; s++) {
    for (var c = 0; c < stimColors.length; c++) {
      var key = getResponseForStim(blockShapes[s], stimColors[c]);
      var bucket = byKey[0].resp[1] === key ? byKey[0] : byKey[1];
      bucket.stims.push(labelFor(blockShapes[s], stimColors[c]));
      bucket.pairs.push([blockShapes[s], stimColors[c]]);
    }
  }
  // Deduplicate labels (no-op for this task's one-color control block, kept
  // for parity with the parent tasks' multi-color feature block).
  for (var b = 0; b < byKey.length; b++) {
    byKey[b].stims = Array.from(new Set(byKey[b].stims));
  }
  mappingLines = byKey;

  promptTextList =
    '<ul style="text-align:left;">' +
    '<li>' + mappingLines[0].stims.join(' or ') + ': ' +
      mappingLines[0].resp[2] + '</li>' +
    '<li>' + mappingLines[1].stims.join(' or ') + ': ' +
      mappingLines[1].resp[2] + '</li>' +
    (includeStopRule
      ? '<li>Do not respond if a star appears.</li>'
      : '') +
    '</ul>';

  promptText =
    '<div class="prompt_box">' +
    '<p class="center-block-text" style="font-size:16px; line-height:80%;">' +
      mappingLines[0].stims.join(' or ') + ': ' +
      mappingLines[0].resp[2] + '</p>' +
    '<p class="center-block-text" style="font-size:16px; line-height:80%;">' +
      mappingLines[1].stims.join(' or ') + ': ' +
      mappingLines[1].resp[2] + '</p>' +
    (includeStopRule
      ? '<p class="center-block-text" style="font-size:16px; line-height:80%;">Do not respond if a star appears.</p>'
      : '') +
    '</div>';

  if (blockCondition === 'temporal') {
    // Spell the remembered-color AND shape rule out as sentences: labels alone
    // ("pink ring then triangle") undersell that the ring is gone by the time
    // the shape appears.
    var temporalRule = function (bucket) {
      var clauses = bucket.pairs.map(function (p) {
        return (
          'the ring was <b>' + p[1] + '</b> and the shape is a <b>' +
          p[0] + '</b>'
        );
      });
      return (
        '<p class="block-text">If ' + clauses.join(', or ') +
        ', press the <b>' + bucket.resp[2] +
        '</b> with your <b>' + bucket.resp[0] + '</b>.</p>'
      );
    };
    ruleParagraphs = temporalRule(mappingLines[0]) + temporalRule(mappingLines[1]);
  } else {
    var article = blockCondition === 'simultaneous' ? '' : 'a ';
    ruleParagraphs =
      '<p class="block-text">If the shape is ' + article + '<b>' +
        mappingLines[0].stims.join('</b> or <b>') +
        '</b>, press the <b>' + mappingLines[0].resp[2] +
        '</b> with your <b>' + mappingLines[0].resp[0] + '</b>.</p>' +
      '<p class="block-text">If the shape is ' + article + '<b>' +
        mappingLines[1].stims.join('</b> or <b>') +
        '</b>, press the <b>' + mappingLines[1].resp[2] +
        '</b> with your <b>' + mappingLines[1].resp[0] + '</b>.</p>';
  }
}

// Initial build so module-level pageInstruct etc. have non-empty strings.
buildPromptsForBlock(currentBlockCondition);

var speedReminder =
  '<p class = block-text>Try to respond as quickly and accurately as possible.</p>';

// Renders a small visual stimulus -> key mapping panel for use in
// instructions. `size` controls the SVG side length (px). In the temporal
// block each cell shows ring -> shape (cue then stimulus); elsewhere it shows
// the stimulus as displayed.
var renderMappingPanel = function (size) {
  size = size || 90;
  var miniSvg = function (inner) {
    return (
      '<svg width="' +
      size +
      '" height="' +
      size +
      '" viewBox="0 0 160 160">' +
      inner +
      '</svg>'
    );
  };
  var miniCell = function (shape, color) {
    if (currentBlockCondition === 'temporal') {
      return (
        miniSvg(ringInnerSvg(colorHex[color])) +
        '<span style="font-size:' + Math.round(size * 0.3) + 'px;vertical-align:middle;">&rarr;</span>' +
        miniSvg(shapeInnerSvg(shape, colorHex.neutral))
      );
    }
    return miniSvg(shapeInnerSvg(shape, colorHex[color] || colorHex.neutral));
  };

  var rowHtml = function (bucket) {
    var stimCells = bucket.pairs
      .map(function (p) {
        return (
          '<div style="display:inline-block;margin:0 6px;">' +
          miniCell(p[0], p[1]) +
          '</div>'
        );
      })
      .join('');
    return (
      '<div style="display:flex;align-items:center;justify-content:center;gap:18px;margin:10px 0;">' +
      '<div>' +
      stimCells +
      '</div>' +
      '<div style="font-size:32px;">&rarr;</div>' +
      '<div style="font-family:monospace;font-size:24px;padding:6px 14px;border:2px solid white;border-radius:6px;">' +
      bucket.resp[2] +
      '</div>' +
      '</div>'
    );
  };

  return (
    '<div style="margin:18px auto;">' +
    rowHtml(mappingLines[0]) +
    rowHtml(mappingLines[1]) +
    '</div>'
  );
};

// Block-specific instructions. Rebuilt by setupBlock() before each block;
// instructionsBlock holds the same array reference and reads contents at
// trial start, so in-place mutation refreshes the displayed pages.
var pageInstruct = [];

// Per-block intro copy (varies by condition).
function buildPageInstruct(blockCondition, blockIdx, totalBlocks) {
  var blockHeading =
    '<p class="block-text"><b>Block ' + (blockIdx + 1) + ' of ' +
    totalBlocks + '</b></p>';

  var ruleDescription;
  if (blockCondition === 'control') {
    ruleDescription =
      'In this block, gray shapes will appear on the screen. ' +
      '<b>The shape determines the correct response.</b>';
  } else if (blockCondition === 'simultaneous') {
    ruleDescription =
      'In this block, shapes will appear in one of two colors. ' +
      'Both the <b>color</b> and the <b>shape</b> determine the correct response.';
  } else {
    ruleDescription =
      'In this block, a <b>colored ring</b> will appear first, and a gray shape ' +
      'will appear after a short pause. Both the <b>ring\'s color</b> and the ' +
      '<b>shape</b> determine the correct response — <b>remember the ring\'s ' +
      'color</b> until the shape appears.';
  }

  // Every trial (all conditions) has the same cue -> pause -> shape structure;
  // only the temporal block's ring carries information.
  var structureDescription;
  if (blockCondition === 'temporal') {
    structureDescription =
      '<p class="block-text">Each trial begins with a cross, then a <b>pink or ' +
      'blue ring</b> around the cross, then a brief blank pause, and then a ' +
      'gray shape.</p>' +
      '<p class="block-text">The ring is gone by the time the shape appears, ' +
      'so <b>keep its color in mind</b> — you need it to choose the correct key.</p>';
  } else {
    structureDescription =
      '<p class="block-text">Each trial begins with a cross, then a <b>gray ' +
      'ring</b> around the cross, then a brief blank pause, and then the shape.</p>' +
      '<p class="block-text">In this block the ring is always gray and does not ' +
      'carry any information — simply wait for the shape and respond to it.</p>';
  }

  // Instruction content is split across pages so each page fits the deployed
  // expfactory .centerbox (a fixed 50vw x 60vh absolute box with 40px
  // block-text) — content that overflows it spills over the nav buttons.
  // Match the parent tasks' per-page volume (~4 short paragraphs): intro
  // text, then the trial structure, then the verbal rule, then the SVG
  // mapping panel, each on its own page.
  var introPage =
    '<div class="centerbox">' +
    blockHeading +
    '<p class="block-text">Place your <b>index finger</b> on the <b>comma key (,)</b> and your <b>middle finger</b> on the <b>period key (.)</b></p>' +
    '<p class="block-text">' + ruleDescription + '</p>' +
    '</div>';

  var structurePage =
    '<div class="centerbox">' +
    structureDescription +
    '</div>';

  var rulePage =
    '<div class="centerbox">' +
    '<p class="block-text">During this task, on each trial you will respond to the shape with a key press.</p>' +
    ruleParagraphs +
    '</div>';

  var mappingPage =
    '<div class="centerbox">' +
    '<p class="block-text">Here is a visual summary of the rule for this block:</p>' +
    renderMappingPanel(70) +
    '<p class="block-text">You should respond as quickly and accurately as possible.</p>' +
    '</div>';

  // No star page up front: every block starts with a go-only practice phase to
  // learn the rule -> key binding. The withhold-your-response instructions are
  // shown afterwards (stopInstructNode), before the stop phase.
  var pages = [
    introPage,
    structurePage,
    rulePage,
    mappingPage,
    '<div class="centerbox">' +
      '<p class="block-text">We\'ll start with a practice round to learn the rules for this block.</p>' +
      '<p class="block-text">During practice, you will receive feedback and a reminder of the rules. These will be taken out for the test, so make sure you understand the instructions before moving on.</p>' +
      speedReminder +
      '</div>',
  ];

  // Mutate pageInstruct in place so the instructionsBlock's captured
  // reference picks up the new content.
  pageInstruct.length = 0;
  for (var i = 0; i < pages.length; i++) pageInstruct.push(pages[i]);
}

// setupBlock is called once before each block timeline. It updates all
// per-block globals so the existing practice/test nodes render the right
// stimuli, key mappings, and prompts for the current block condition.
function setupBlock(blockCondition, blockIdx, totalBlocks) {
  currentBlockCondition = blockCondition;
  getKeyMappingForTask(keyConfigIdx, blockCondition);
  // Every block starts with a go-only practice phase, so suppress the star line
  // in prompts/instructions until stopPhaseSetup flips it back on.
  includeStopRule = false;
  practicePhase = 'no_stop';
  buildPromptsForBlock(blockCondition);
  buildPageInstruct(blockCondition, blockIdx, totalBlocks);

  // Reset per-block state so the practice phases / testNode start fresh.
  practiceCount = 0;
  testCount = 0;
  currentTrial = 0;
  SSD = 250;
  expStage = 'practice';
  sumInstructTime = 0;

  // Blocks 2+ would otherwise reopen with the stale "Done with instructions"
  // text left over from the previous block's instruction loop.
  if (blockIdx > 0) {
    feedbackInstructText =
      '<p class="center-block-text">Press <i>enter</i> to view the instructions for the next block.</p>';
  }

  // Pre-fill the go-only phase-1 stims; the stop phase reseeds via
  // stopPhaseSetup, and testNode reseeds test stims via its loop_function.
  stims = createGoRound(practicePhaseLen, blockCondition);

  // Reset the feedbackText shown by feedbackBlock at the start of practice.
  feedbackText =
    '<div class="centerbox"><p class="center-block-text">' +
    'Press <i>enter</i> to begin practice for block ' + (blockIdx + 1) +
    ' of ' + totalBlocks + '.</p></div>';
}

/* ************************************ */
/*        Set up jsPsych blocks         */
/* ************************************ */
var attentionCheckBlock = {
  type: jsPsychAttentionCheckRdoc,
  data: {
    trial_id: 'test_attention_check',
    trial_duration: 60000,
    timing_post_trial: 1000,
    exp_stage: 'test',
  },
  question: getCurrAttentionCheckQuestion,
  key_answer: getCurrAttentionCheckAnswer,
  response_ends_trial: true,
  timing_post_trial: 1000,
  trial_duration: 60000,
  on_finish: (data) => (data['block_num'] = testCount),
};

var attentionNode = {
  timeline: [attentionCheckBlock],
  conditional_function: function () {
    return runAttentionChecks;
  },
};

var feedbackInstructBlock = {
  type: jsPsychHtmlKeyboardResponse,
  choices: ['Enter'],
  data: {
    trial_id: 'instruction_feedback',
    trial_duration: 180000,
  },
  stimulus: getInstructFeedback,
  trial_duration: 180000,
};

var instructionsBlock = {
  type: jsPsychInstructions,
  data: {
    trial_id: 'instructions',
    trial_duration: null,
    stimulus: pageInstruct,
  },
  pages: pageInstruct,
  allow_keys: false,
  show_clickable_nav: true,
};

var instructionNode = {
  timeline: [feedbackInstructBlock, instructionsBlock],
  loop_function: function (data) {
    for (i = 0; i < data.trials.length; i++) {
      if (
        data.trials[i].trial_id == 'instructions' &&
        data.trials[i].rt != null
      ) {
        sumInstructTime += data.trials[i].rt;
      }
    }
    if (sumInstructTime <= instructTimeThresh * 1000) {
      feedbackInstructText =
        '<p class=block-text>Read through instructions too quickly. Please take your time and make sure you understand the instructions.</p><p class=block-text>Press <i>enter</i> to continue.</p>';
      return true;
    } else if (sumInstructTime > instructTimeThresh * 1000) {
      feedbackInstructText =
        '<p class=block-text>Done with instructions. Press <i>enter</i> to continue.</p>';
      return false;
    }
  },
};

var fixationBlock = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: '<div class = centerbox><div class = fixation>+</div></div>',
  choices: ['NO_KEYS'],
  data: {
    trial_id: 'test_fixation',
    trial_duration: fixationDuration,
    stimulus_duration: fixationDuration,
    exp_stage: 'test',
  },
  stimulus_duration: fixationDuration, // 500
  trial_duration: fixationDuration, // 500
  on_finish: (data) => (data['block_num'] = testCount),
};

var practiceFixation = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: '<div class = centerbox><div class = fixation>+</div></div>',
  choices: ['NO_KEYS'],
  data: {
    trial_id: 'practice_fixation',
    trial_duration: 500,
    stimulus_duration: 500,
    exp_stage: 'practice',
  },
  stimulus_duration: 500, // 500
  trial_duration: 500, // 500
  prompt: function () { return promptText; },
  on_finish: (data) => (data['block_num'] = practiceCount),
};

// *** Cue (ring around fixation) *** //
// Shown on EVERY trial in every condition; informative (pink/blue) only in
// the temporal block, neutral gray elsewhere. getCueStim peeks the front of
// the stim queue, so the ring always matches the upcoming trial.
var cueBlock = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: getCueStim,
  choices: ['NO_KEYS'],
  data: {
    trial_id: 'test_cue',
    trial_duration: cueDuration,
    stimulus_duration: cueDuration,
    exp_stage: 'test',
  },
  stimulus_duration: cueDuration, // 500
  trial_duration: cueDuration, // 500
  on_finish: function (data) {
    data['block_num'] = testCount;
    data['cue_color'] = cueColor;
    data['block_condition'] = currentBlockCondition;
  },
};

var practiceCue = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: getCueStim,
  choices: ['NO_KEYS'],
  data: {
    trial_id: 'practice_cue',
    trial_duration: cueDuration,
    stimulus_duration: cueDuration,
    exp_stage: 'practice',
  },
  stimulus_duration: cueDuration, // 500
  trial_duration: cueDuration, // 500
  prompt: function () { return promptText; },
  on_finish: function (data) {
    data['block_num'] = practiceCount;
    data['cue_color'] = cueColor;
    data['block_condition'] = currentBlockCondition;
  },
};

// *** Delay (blank retention interval between cue and go stimulus) *** //
var delayBlock = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: '<div class = centerbox></div>',
  choices: ['NO_KEYS'],
  data: {
    trial_id: 'test_delay',
    trial_duration: delayDuration,
    stimulus_duration: delayDuration,
    exp_stage: 'test',
  },
  stimulus_duration: delayDuration, // 1500
  trial_duration: delayDuration, // 1500
  on_finish: (data) => (data['block_num'] = testCount),
};

var practiceDelay = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: '<div class = centerbox></div>',
  choices: ['NO_KEYS'],
  data: {
    trial_id: 'practice_delay',
    trial_duration: delayDuration,
    stimulus_duration: delayDuration,
    exp_stage: 'practice',
  },
  stimulus_duration: delayDuration, // 1500
  trial_duration: delayDuration, // 1500
  prompt: function () { return promptText; },
  on_finish: (data) => (data['block_num'] = practiceCount),
};

var feedbackText =
  '<div class = centerbox><p class = center-block-text>Press <i>enter</i> to begin practice.</p></div>';
var feedbackBlock = {
  type: jsPsychHtmlKeyboardResponse,
  data: function () {
    const stage = getExpStage();
    return {
      trial_id: `${stage}_feedback`,
      exp_stage: stage,
      trial_duration: 60000,
      block_num: stage === 'practice' ? practiceCount : testCount,
    };
  },
  stimulus: getFeedback,
  trial_duration: 60000,
  choices: ['Enter'],
  response_ends_trial: true,
};

// *** ITI *** //
var ITIBlock = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: '<div class = centerbox><div class = fixation>+</div></div>',
  is_html: true,
  choices: ['NO_KEYS'],
  data: function () {
    const stage = getExpStage();
    return {
      trial_id: `${stage}_ITI`,
      block_num: stage === 'practice' ? practiceCount : testCount,
      exp_stage: stage,
    };
  },
  trial_duration: staticITIms,
  prompt: function () {
    return getExpStage() === 'practice' ? promptText : '';
  },
  on_finish: function (data) {
    data['trial_duration'] = staticITIms;
    data['stimulus_duration'] = staticITIms;
  },
};

/** ******************************************/
/*				Set up nodes				*/
/** ******************************************/

// Per-trial practice nodes. Defined once and pushed by reference into each
// practice slot; jsPsych re-executes the same node definition fresh each time it
// appears in a timeline, so a single shared reference is safe.
var practiceTrial = {
  type: jsPoldracklabStopSignal,
  stimulus: getStim,
  SS_stimulus: getStopStim,
  SS_trial_type: getCondition,
  data: {
    trial_id: 'practice_trial',
    exp_stage: 'practice',
    trial_duration: stimTrialDuration,
    stimulus_duration: stimStimulusDuration,
  },
  choices: choices,
  correct_choice: getCorrectResponse,
  stimulus_duration: stimStimulusDuration, // 1000
  trial_duration: stimTrialDuration, // 1500
  response_ends_trial: false,
  SSD: getSSD,
  SS_duration: 500, // 500
  post_trial_gap: 0,
  on_finish: function (data) {
    appendData(data);
  },
  prompt: function () { return promptText; },
};

// The temporal block's incorrect-go feedback carries a cue recap (ring color +
// shape + correct key) that needs more reading time than the parent tasks'
// bare "Incorrect"; every other feedback screen keeps the parent 500 ms.
var practiceFeedbackDuration = function () {
  var last = jsPsych.data.get().last(1).trials[0];
  var showsCueRecap =
    currentBlockCondition === 'temporal' &&
    last.condition == 'go' &&
    last.response !== null &&
    last.response !== last.correct_response;
  return showsCueRecap ? 1500 : 500;
};

var practiceFeedbackBlock = {
  type: jsPsychHtmlKeyboardResponse,
  data: function () {
    return {
      exp_stage: 'practice',
      trial_id: 'practice_feedback',
      trial_duration: practiceFeedbackDuration(),
      stimulus_duration: practiceFeedbackDuration(),
      block_num: practiceCount,
    };
  },
  choices: ['NO_KEYS'],
  stimulus: function () {
    var last = jsPsych.data.get().last(1).trials[0];
    // In the temporal block, restate what the (now-gone) ring showed alongside
    // the shape — binding errors are otherwise opaque to the participant.
    var cueRecap = '';
    if (
      currentBlockCondition === 'temporal' &&
      last.condition == 'go' &&
      last.response !== null &&
      last.response !== last.correct_response
    ) {
      cueRecap =
        '<div class=center-text style="font-size:20px;margin-top:12px;">The ring was <b>' +
        last.color +
        '</b> and the shape was a <b>' +
        last.stim +
        '</b> &rarr; ' +
        last.correct_response +
        ' key</div>';
    }
    if (last.condition == 'stop') {
      if (last.response === null) {
        return (
          '<div class=center-box><div class=center-text><font size = 20>Correct!</font></div></div>' +
          promptText
        );
      } else {
        return (
          '<div class=center-box><div class=center-text><font size = 20>There was a star</font></div></div>' +
          promptText
        );
      }
    } else {
      if (last.response == null) {
        return (
          '<div class=center-box><div class=center-text><font size = 20>Respond Faster!</font></div></div>' +
          promptText
        );
      } else if (last.response === last.correct_response) {
        return (
          '<div class=center-box><div class=center-text><font size = 20>Correct!</font></div></div>' +
          promptText
        );
      } else {
        return (
          '<div class=center-box><div class=center-text><font size = 20>Incorrect</font>' +
          cueRecap +
          '</div></div>' +
          promptText
        );
      }
    }
  },
  post_trial_gap: 0,
  stimulus_duration: practiceFeedbackDuration,
  trial_duration: practiceFeedbackDuration,
  response_ends_trial: false,
  prompt: function () { return promptText; },
};

// Build an n-trial practice timeline:
// fixation -> cue -> delay -> stimulus -> feedback -> ITI.
function buildPracticeTimeline(nTrials) {
  var trials = [];
  for (var i = 0; i < nTrials; i++) {
    trials.push(
      practiceFixation,
      practiceCue,
      practiceDelay,
      practiceTrial,
      practiceFeedbackBlock,
      ITIBlock
    );
  }
  return trials;
}

// One practicePhaseLen-trial timeline, reused for both the go-only and the
// with-stop practice phase of every block.
var practicePhaseTrials = buildPracticeTimeline(practicePhaseLen);

var practiceCount = 0;
// Loop-function factory for the two practice phases. `phase` is 'go' (go-only:
// gates on practiceAccuracyThresh, then falls through to the stop-signal
// instructions) or 'stop' (with stop signals: then seeds the test). Both phases
// gate on practiceAccuracyThresh. On a repeat each phase reseeds its own round type.
// practiceCount is reset to 0 at the start of each phase (setupBlock for go,
// stopPhaseSetup for stop), so each phase gets its own up-to-practiceThresh cap.
var makePracticeLoop = function (phase) {
  return function (data) {
    practiceCount += 1;
    currentTrial = 0;

    // go trials
    var goLength = 0;
    var sumGoRT = 0;
    var numGoResponses = 0;
    var sumGoCorrect = 0;
    // stop trials
    var stopLength = 0;
    var numStopResponses = 0;

    for (i = 0; i < data.trials.length; i++) {
      if (
        data.trials[i].condition == 'go' &&
        data.trials[i].block_num == getCurrBlockNum() - 1
      ) {
        goLength += 1;
        if (data.trials[i].rt != null) {
          numGoResponses += 1;
          sumGoRT += data.trials[i].rt;
          if (data.trials[i].response == data.trials[i].correct_response) {
            sumGoCorrect += 1;
          }
        }
      } else if (
        data.trials[i].condition == 'stop' &&
        data.trials[i].block_num == getCurrBlockNum() - 1
      ) {
        stopLength += 1;
        if (data.trials[i].rt != null) {
          numStopResponses += 1;
        }
      }
    }

    var avgRT = sumGoRT / numGoResponses;
    var missedResponses = (goLength - numGoResponses) / goLength;
    var aveShapeRespondCorrect = sumGoCorrect / goLength;
    var stopSignalRespond = numStopResponses / stopLength;

    // Both phases gate on the same go-accuracy bar (practiceAccuracyThresh).
    var accThresh = practiceAccuracyThresh;

    if (
      practiceCount == practiceThresh ||
      aveShapeRespondCorrect > accThresh
    ) {
      // Go phase passed: fall through (return false) to the stop-signal
      // instructions and stop phase; no test seeding here.
      if (phase === 'stop') {
        feedbackText = `
        <div class="centerbox">
          <p class="block-text">We will now begin the test portion.</p>
          <p class="block-text">Keep your <b>index finger</b> on the <b>comma key (,)</b> and your <b>middle finger</b> on the <b>period key (.)</b></p>
          <p class="block-text">Press <i>enter</i> to continue.</p>
        </div>`;

        expStage = 'test';
        stims = createStopRound(numTrialsPerBlock, currentBlockCondition);
      }
      return false;
    } else {
      feedbackText =
        '<div class = centerbox><p class = block-text>Please take this time to read your feedback! This screen will advance automatically in 1 minute.</p>';

      if (aveShapeRespondCorrect <= accThresh) {
        feedbackText += `
        <p class="block-text">Your accuracy is low. Remember:</p>
        ${promptTextList}` + renderMappingPanel(90);
      }

      if (avgRT > rtThreshForBlock()) {
        feedbackText += `
        <p class="block-text">You have been responding too slowly.</p>
        ${speedReminder}`;
      }

      if (missedResponses > missedResponseThresh) {
        feedbackText += `
          <p class="block-text">We have detected a number of trials that required a response, where no response was made. Please ensure that you are responding quickly and accurately to the shapes.</p>`;
      }

      // Stop-signal reminders only apply to the stop phase.
      if (phase === 'stop' && stopSignalRespond === maxStopCorrectPractice) {
        feedbackText += `
        <p class="block-text">You have not been stopping your response when stars are present.</p>
        <p class="block-text">Please try your best to stop your response if you see a star.</p>`;
      }

      if (phase === 'stop' && stopSignalRespond === minStopCorrectPractice) {
        feedbackText += `
        <p class="block-text">Please do not slow down and wait for the star to appear. Respond as quickly and accurately as possible when a star does not appear.</p>`;
      }

      feedbackText +=
        `<p class="block-text">We are now going to repeat the practice round.</p>` +
        `<p class="block-text">Press <i>enter</i> to begin.</p></div>`;

      stims =
        phase === 'stop'
          ? createStopRound(practicePhaseLen, currentBlockCondition)
          : createGoRound(practicePhaseLen, currentBlockCondition);
      return true;
    }
  };
};

// Phase 1 (every block): go-only practice to learn the rule -> key binding.
// Stims seeded by setupBlock. Loops until accuracy or practiceThresh rounds.
var goPhaseNode = {
  timeline: [feedbackBlock].concat(practicePhaseTrials),
  loop_function: makePracticeLoop('go'),
};

// Between phases: turn the star rule back on, rebuild prompts, reset the loop
// counter, and seed the first stop-phase round.
var stopPhaseSetup = {
  type: jsPsychCallFunction,
  func: function () {
    includeStopRule = true;
    practicePhase = 'with_stop';
    practiceCount = 0;
    buildPromptsForBlock(currentBlockCondition);
    stims = createStopRound(practicePhaseLen, currentBlockCondition);
    feedbackText =
      '<div class="centerbox">' +
      '<p class="center-block-text">Practice will now include star trials.</p>' +
      '<p class="center-block-text">Press <i>enter</i> to begin.</p>' +
      '</div>';
  },
};

// Stop-signal (withhold-your-response) instructions, shown after the go-only
// phase and before the stop phase.
var stopInstructNode = {
  type: jsPsychInstructions,
  data: {
    trial_id: 'instructions',
    trial_duration: null,
  },
  pages: [
    '<div class="centerbox">' +
      '<p class="block-text">From now on, on some trials a star will appear around the shape, with or shortly after the shape appears.</p>' +
      '<p class="block-text">If you see the star, please try your best to <b>withhold your response</b> on that trial.</p>' +
      '<p class="block-text">If the star appears and you try your best to withhold your response, you will find that you will be able to stop sometimes, but not always.</p>' +
      '<p class="block-text">Please <b>do not</b> slow down your responses in order to wait for the star. It is equally important to respond quickly on trials without the star as it is to stop on trials with the star.</p>' +
      '<p class="block-text">The next practice round will include star trials.</p>' +
      '</div>',
  ],
  allow_keys: false,
  show_clickable_nav: true,
};

// Phase 2 (every block): practice WITH stop signals. Repeats until the
// go-accuracy bar (practiceAccuracyThresh) or practiceThresh (3) rounds.
var stopPhaseNode = {
  timeline: [feedbackBlock].concat(practicePhaseTrials),
  loop_function: makePracticeLoop('stop'),
};

var testTrials = [];
testTrials.push(attentionNode);
for (i = 0; i < numTrialsPerBlock; i++) {
  var testTrial = {
    type: jsPoldracklabStopSignal,
    stimulus: getStim,
    SS_stimulus: getStopStim,
    SS_trial_type: getCondition,
    data: {
      trial_id: 'test_trial',
      exp_stage: 'test',
      trial_duration: stimTrialDuration,
      stimulus_duration: stimStimulusDuration,
    },
    choices: choices,
    correct_choice: getCorrectResponse,
    stimulus_duration: stimStimulusDuration, // 1000
    trial_duration: stimTrialDuration, // 1500
    timing_duration: 1500,
    response_ends_trial: false,
    SSD: getSSD,
    SS_duration: 500, // 500
    on_finish: function (data) {
      appendData(data);
    },
    post_trial_gap: 0,
  };
  testTrials.push(fixationBlock, cueBlock, delayBlock, testTrial, ITIBlock);
}

var testCount = 0;
var testNode = {
  timeline: [feedbackBlock].concat(testTrials),
  loop_function: function (data) {
    currentTrial = 0;
    testCount += 1;

    var sumGoRT = 0;
    var sumGoCorrect = 0;
    var numGoResponses = 0;
    var numStopResponses = 0;
    var goLength = 0;
    var stopLength = 0;

    for (i = 0; i < data.trials.length; i++) {
      if (
        data.trials[i].condition == 'go' &&
        data.trials[i].block_num == getCurrBlockNum() - 1
      ) {
        goLength += 1;
        if (data.trials[i].rt != null) {
          numGoResponses += 1;
          sumGoRT += data.trials[i].rt;
          if (data.trials[i].response == data.trials[i].correct_response) {
            sumGoCorrect += 1;
          }
        }
      } else if (
        data.trials[i].condition == 'stop' &&
        data.trials[i].block_num == getCurrBlockNum() - 1
      ) {
        stopLength += 1;
        if (data.trials[i].rt != null) {
          numStopResponses += 1;
        }
      }
    }

    var avgRT = sumGoRT / numGoResponses;
    var missedResponses = (goLength - numGoResponses) / goLength;
    var aveShapeRespondCorrect = sumGoCorrect / goLength;
    var stopSignalRespond = numStopResponses / stopLength;

    currentAttentionCheckData = attentionCheckData.shift(); // Shift the first object from the array

    if (testCount == numTestBlocks) {
      // Each testNode invocation runs one block condition. The session
      // wraps a counter `sessionBlockIdx` (1-indexed within the loop body
      // here, since this fires after block completion).
      var blocksDone = sessionBlockIdx + 1;
      if (blocksDone >= numSessionBlocks) {
        feedbackText = `<div class=centerbox>
          <p class=block-text>Done with this task.</p>
          <p class=centerbox>Press <i>enter</i> to continue.</p>
          </div>`;
      } else {
        // Between-condition feedback (last test block of a condition, more
        // conditions remain): carries the same accuracy/RT/missed/stop warnings
        // as the parent tasks' between-block feedback. renderMappingPanel still
        // reflects the block that just finished (setupBlock for the next
        // condition runs after the trailing feedbackBlock displays this text).
        feedbackText =
          '<div class = centerbox><p class = block-text>Please take this time to read your feedback! This screen will advance automatically in 1 minute.</p>';

        feedbackText += `<p class="block-text">You have completed block ${blocksDone} of ${numSessionBlocks}.</p>`;

        if (aveShapeRespondCorrect < accuracyThresh) {
          feedbackText += `
          <p class="block-text">Your accuracy is low. Remember:</p>
          ${promptTextList}` + renderMappingPanel(90);
        }

        if (avgRT > rtThreshForBlock()) {
          feedbackText += `
          <p class="block-text">You have been responding too slowly.</p>
          ${speedReminder}`;
        }

        if (missedResponses > missedResponseThresh) {
          feedbackText += `
            <p class="block-text">We have detected a number of trials that required a response, where no response was made. Please ensure that you are responding quickly and accurately to the shapes.</p>`;
        }

        if (stopSignalRespond >= maxStopCorrect) {
          feedbackText += `
          <p class="block-text">You have not been stopping your response when stars are present.</p>
          <p class="block-text">Please try your best to stop your response if you see a star.</p>`;
        }

        if (stopSignalRespond <= minStopCorrect) {
          feedbackText += `
          <p class="block-text">Please do not slow down and wait for the star to appear. Respond as quickly and accurately as possible when a star does not appear.</p>`;
        }

        feedbackText +=
          '<p class="block-text">The next block has a <b>different rule</b>; ' +
            'you\'ll see new instructions and a short practice round before it starts.</p>' +
          '<p class="block-text">Press <i>enter</i> to continue.</p>' +
          '</div>';
      }

      return false;
    } else {
      feedbackText =
        '<div class = centerbox><p class = block-text>Please take this time to read your feedback! This screen will advance automatically in 1 minute.</p>';

      feedbackText += `<p class=block-text>You have completed ${testCount} out of ${numTestBlocks} blocks of trials.</p>`;

      if (aveShapeRespondCorrect < accuracyThresh) {
        feedbackText += `
        <p class="block-text">Your accuracy is low. Remember:</p>
        ${promptTextList}` + renderMappingPanel(90);
      }

      if (avgRT > rtThreshForBlock()) {
        feedbackText += `
        <p class="block-text">You have been responding too slowly.</p>
        ${speedReminder}`;
      }

      if (missedResponses > missedResponseThresh) {
        feedbackText += `
          <p class="block-text">We have detected a number of trials that required a response, where no response was made. Please ensure that you are responding quickly and accurately to the shapes.</p>`;
      }

      if (stopSignalRespond >= maxStopCorrect) {
        feedbackText += `
        <p class="block-text">You have not been stopping your response when stars are present.</p>
        <p class="block-text">Please try your best to stop your response if you see a star.</p>`;
      }

      if (stopSignalRespond <= minStopCorrect) {
        feedbackText += `
        <p class="block-text">Please do not slow down and wait for the star to appear. Respond as quickly and accurately as possible when a star does not appear.</p>`;
      }

      feedbackText +=
        '<p class=block-text>Press <i>enter</i> to continue.</p>' + '</div>';

      stims = createStopRound(numTrialsPerBlock, currentBlockCondition);
      return true;
    }
  },
  on_timeline_finish: function () {
    // Refresh the Roundtable session id now that rt.js has certainly
    // initialized; addProperties re-stamps it across all rows (past and
    // future) so the export carries a populated join key before it syncs.
    var rtSid = readRtSessionId();
    if (rtSid) jsPsych.data.addProperties({ rt_session_id: rtSid });
    if (typeof window.dataSync === 'function') window.dataSync();
  },
};

var postTaskQuestion =
  'Do you have any comments, concerns, or issues pertaining to this task?';

var postTaskBlock = {
  type: jsPsychSurveyText,
  questions: [
    {
      prompt: `<h1 class=block-text>${postTaskQuestion}</h1>`,
      name: postTaskQuestion,
      required: false,
      rows: 20,
      columns: 80,
    },
  ],
  response_ends_trial: true,
  data: {
    trial_id: 'post_task_feedback',
  },
  on_finish: function (data) {
    data.question = postTaskQuestion;
    data.response = data.response[postTaskQuestion];
  },
};

var fullscreen = {
  type: jsPsychFullscreen,
  fullscreen_mode: true,
};
var exitFullscreen = {
  type: jsPsychFullscreen,
  fullscreen_mode: false,
};

var expID = 'feature_stop_temporal_task';

var endBlock = {
  type: jsPsychHtmlKeyboardResponse,
  data: {
    trial_id: 'end',
    exp_id: expID,
    trial_duration: 180000,
  },
  trial_duration: 180000,
  stimulus: endText,
  choices: ['Enter'],
};

var feature_stop_temporal_task_experiment = [];
var feature_stop_temporal_task_init = () => {
  jsPsych.pluginAPI.preloadImages(images);

  // blockOrder may be overridden to a single condition by ?task_type=...
  // (useful for piloting). Update numSessionBlocks accordingly.
  numSessionBlocks = blockOrder.length;

  // Initial seed; will be overwritten by setupBlock() before each block.
  stims = createGoRound(practicePhaseLen, blockOrder[0]);

  // Persist counterbalancing info on every saved trial. shape_pairing is
  // kept as an alias of control_shape_pairing for backward compatibility
  // with the parent feature-stop data (where it described the feature block).
  var pairingStr = function (pairing) {
    return pairing.map(function (g) { return g.join('+'); }).join('_vs_');
  };
  jsPsych.data.addProperties({
    group_index: group_index,
    block_order_idx: blockOrderIdx,
    key_config_idx: keyConfigIdx,
    pairing_idx: pairingIdx,
    control_shape_pairing: pairingStr(shapePairings[pairingIdx]),
    shape_pairing: pairingStr(shapePairings[pairingIdx]),
    conj_shapes: conjShapes.join('+'),
    conj_colors: conjColors.join('+'),
    block_order: blockOrder.join('_'),
    cue_duration: cueDuration,
    delay_duration: delayDuration,
    // Prolific identifiers (from URL) + Roundtable session id, stamped onto
    // every trial row so PROLIFIC_ID ↔ Roundtable session can be joined
    // directly from the export. rt_session_id may be '' here if rt.js hasn't
    // opened a session yet; it is refreshed at each dataSync (see testNode
    // on_timeline_finish) once the id is available.
    prolific_id: prolificId,
    prolific_study_id: prolificStudyId,
    prolific_session_id: prolificSessionId,
    rt_session_id: readRtSessionId(),
  });

  feature_stop_temporal_task_experiment.push(fullscreen);

  for (var bi = 0; bi < blockOrder.length; bi++) {
    (function (idx) {
      // Per-block setup: rebuild keyMap, prompts, pageInstruct, and reset
      // counters before the block's instructions/practice/test run.
      feature_stop_temporal_task_experiment.push({
        type: jsPsychCallFunction,
        func: function () {
          sessionBlockIdx = idx;
          setupBlock(blockOrder[idx], idx, numSessionBlocks);
        },
      });
      // Block-specific instructions (mutated pageInstruct content).
      feature_stop_temporal_task_experiment.push(instructionNode);
      // Uniform per-block practice: go-only phase (learn the rule -> key
      // binding), then the stop-signal instructions, then the with-stop phase.
      feature_stop_temporal_task_experiment.push(goPhaseNode);
      feature_stop_temporal_task_experiment.push(stopPhaseSetup);
      feature_stop_temporal_task_experiment.push(stopInstructNode);
      feature_stop_temporal_task_experiment.push(stopPhaseNode);
      // One test block under this block condition.
      feature_stop_temporal_task_experiment.push(testNode);
      // After testNode's loop terminates, its loop_function has set
      // feedbackText to either the "between blocks" or the "done with task"
      // message. Display it before moving to the next block setup.
      feature_stop_temporal_task_experiment.push(feedbackBlock);
    })(bi);
  }

  feature_stop_temporal_task_experiment.push(postTaskBlock);
  feature_stop_temporal_task_experiment.push(endBlock);
  feature_stop_temporal_task_experiment.push(exitFullscreen);
};
