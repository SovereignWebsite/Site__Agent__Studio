// Film 1, beat 5, "People are pushing back" (9 s). The coastlines of Great Britain and Ireland stroke in, in ink on
// navy, from real data (Natural Earth 1:50m land, public domain, simplified by Douglas-Peucker; no borders). Over
// Scotland three small plain blocks start to rise and stop half-built as a pause mark (two bars in a ring) settles on
// them; the camera leans in. Then it moves to Dublin, the one marked place: three short lines run east towards it and
// a barrier drops across them; past the barrier they fade. The camera pulls back to both, and Dinis Cruz's line comes in.
// Ink only, never coral. render(t) is a pure function of t. WebGL through the THREE passed in: a ground shader, the land
// as a faint fill, the coast as screen-space ribbons that draw on; a 2D canvas laid over carries the marks and the type.
// A lab scene component (see ../harness.js). Apache-2.0. By the studio's scene-smith for c.productions-datacentres.
export const meta = {
  id: 'dc1-map-2',
  title: 'People are pushing back',
  beat: 'Beat 5 of film 1. Coastlines of Great Britain and Ireland: a pause mark settles over Scotland, a barrier drops at Dublin.',
  seconds: 9,
  sources: [
    { title: 'APRS: Scottish Parliament vote of 16 Sep 2026, a pause on hyperscale data-centre decisions until guidance', url: 'https://aprs.scot/chapelcross-data-centre/' },
    { title: 'Dinis Cruz, "Data centres are the wrong conversation" (the numbers on data centres; CRU, Dec 2025; RTÉ, Jan 2022)', url: 'https://newsroom.sgit.ai/articles/data-centres-are-the-wrong-conversation.html' },
    { title: 'Natural Earth, 1:50m land (public domain), simplified for the coastlines', url: 'https://www.naturalearthdata.com/' },
    { title: 'Dinis Cruz\'s brief for the film (his words for the quote)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/data-centres/film1-treatment.md' },
  ],
};

// Natural Earth 1:50m land, the rings inside 11W to 2.2E, 49.8N to 61.2N, largest first. Each ring is flat
// [x, y, x, y, ...] with x = longitude x cos(54.5 deg) x 100 and y = latitude x 100 (so 1 unit = 0.01 deg of latitude).
const COAST = [[-181,5852,-181,5841,-187,5832,-232,5796,-234,5785,-224,5782,-237,5768,-240,5758,-225,5760,-198,5771,-176,5767,-166,5769,-130,5768,-120,5770,-114,5768,-108,5761,-103,5747,-117,5726,-131,5686,-151,5656,-161,5648,-177,5645,-192,5636,-168,5640,-154,5632,-155,5625,-161,5620,-173,5619,-185,5608,-195,5603,-215,5606,-220,5610,-210,5602,-177,5595,-165,5603,-151,5603,-125,5590,-96,5557,-83,5503,-72,5470,-67,5465,-39,5450,-22,5428,-5,5412,-12,5402,7,5361,2,5364,-4,5364,-16,5374,-38,5372,-17,5369,7,5347,16,5334,21,5316,17,5308,3,5291,16,5281,22,5283,32,5297,61,5296,80,5289,96,5275,100,5268,101,5247,92,5212,82,5199,76,5196,72,5197,74,5185,69,5180,64,5179,55,5181,44,5173,52,5169,54,5165,52,5157,46,5154,29,5150,25,5147,31,5148,35,5147,40,5139,52,5136,82,5136,81,5118,61,5105,56,5093,45,5093,40,5089,12,5076,-12,5081,-26,5081,-46,5077,-82,5090,-77,5082,-88,5075,-108,5072,-118,5073,-114,5063,-118,5060,-136,5064,-141,5060,-148,5062,-161,5071,-174,5072,-198,5063,-202,5055,-208,5032,-214,5024,-220,5023,-244,5039,-275,5029,-291,5016,-297,5004,-303,5002,-309,5008,-316,5010,-326,5005,-328,5013,-323,5020,-310,5025,-291,5050,-284,5053,-266,5078,-263,5098,-249,5103,-243,5119,-223,5123,-196,5120,-182,5121,-177,5125,-167,5141,-141,5174,-159,5158,-173,5154,-191,5139,-207,5141,-226,5159,-246,5157,-238,5166,-248,5168,-255,5174,-267,5174,-285,5163,-300,5174,-302,5186,-306,5188,-301,5195,-255,5220,-245,5228,-231,5254,-235,5256,-237,5261,-235,5270,-239,5282,-238,5292,-253,5290,-266,5281,-272,5281,-269,5289,-256,5301,-248,5314,-239,5322,-219,5331,-212,5330,-193,5335,-180,5326,-184,5339,-178,5343,-169,5331,-160,5331,-169,5335,-178,5351,-178,5359,-170,5373,-176,5377,-176,5391,-168,5396,-165,5414,-167,5418,-184,5413,-193,5423,-207,5447,-209,5456,-201,5477,-190,5491,-176,5495,-199,5496,-206,5495,-230,5478,-240,5478,-247,5485,-262,5476,-280,5485,-284,5477,-285,5469,-292,5476,-298,5486,-300,5499,-297,5501,-294,5499,-288,5515,-272,5550,-274,5560,-284,5570,-283,5587,-279,5594,-266,5594,-281,5605,-279,5616,-286,5603,-296,5599,-297,5594,-302,5593,-304,5589,-303,5607,-290,5623,-295,5620,-314,5600,-313,5577,-323,5539,-326,5533,-333,5533,-335,5539,-330,5562,-320,5580,-324,5579,-327,5581,-326,5606,-313,5651,-301,5676,-328,5653,-341,5656,-345,5661,-347,5669,-356,5671,-350,5676,-341,5678,-333,5685,-340,5690,-333,5696,-325,5710,-323,5723,-328,5733,-337,5738,-337,5747,-324,5755,-330,5757,-334,5767,-326,5788,-311,5788,-307,5790,-299,5788,-314,5807,-311,5814,-310,5824,-291,5826,-296,5838,-294,5852,-291,5857,-286,5859,-279,5857,-274,5851,-261,5857,-257,5851,-243,5856,-189,5865,-177,5863,-181,5852],[-417,5506,-412,5505,-408,5508,-403,5518,-389,5519,-376,5524,-356,5522,-351,5514,-348,5503,-341,5492,-332,5482,-332,5476,-341,5468,-341,5464,-333,5467,-324,5466,-318,5450,-318,5444,-323,5451,-329,5455,-328,5438,-323,5437,-326,5427,-338,5424,-345,5409,-350,5405,-361,5409,-358,5402,-366,5401,-368,5399,-367,5388,-357,5358,-357,5337,-351,5309,-350,5293,-358,5274,-361,5254,-368,5240,-375,5235,-367,5225,-374,5220,-381,5219,-394,5221,-400,5216,-405,5225,-407,5217,-411,5214,-419,5214,-437,5210,-443,5199,-457,5194,-462,5187,-468,5183,-473,5181,-481,5189,-488,5189,-485,5185,-485,5174,-499,5165,-507,5164,-512,5158,-540,5150,-550,5153,-565,5147,-571,5148,-564,5160,-553,5168,-575,5165,-588,5160,-585,5166,-566,5182,-557,5187,-586,5177,-593,5178,-595,5181,-601,5180,-603,5187,-594,5197,-578,5208,-575,5212,-603,5213,-601,5221,-588,5228,-577,5224,-567,5225,-571,5229,-572,5238,-575,5240,-559,5255,-526,5262,-510,5268,-518,5271,-522,5276,-533,5263,-546,5262,-555,5265,-567,5258,-576,5257,-550,5282,-545,5290,-549,5295,-540,5310,-522,5316,-519,5321,-531,5325,-552,5324,-559,5333,-571,5332,-573,5334,-569,5339,-586,5341,-584,5348,-587,5355,-564,5360,-575,5366,-575,5373,-566,5378,-556,5381,-556,5388,-566,5389,-576,5386,-572,5410,-577,5408,-579,5419,-586,5416,-586,5422,-580,5428,-571,5427,-555,5431,-541,5430,-531,5421,-523,5429,-496,5424,-501,5435,-492,5444,-478,5451,-472,5464,-491,5461,-509,5468,-506,5473,-496,5478,-486,5489,-487,5502,-483,5506,-481,5515,-465,5520,-450,5519,-451,5525,-445,5526,-439,5512,-443,5505,-441,5503,-445,5497,-434,5505,-437,5525,-433,5528,-424,5530,-428,5536,-424,5537,-404,5524,-417,5514,-419,5509,-417,5506],[-360,5836,-367,5819,-381,5809,-372,5808,-373,5802,-388,5791,-395,5783,-398,5783,-404,5775,-407,5776,-411,5781,-398,5792,-410,5800,-406,5805,-411,5808,-411,5818,-407,5823,-400,5818,-391,5819,-394,5830,-362,5850,-360,5836],[-357,5750,-356,5731,-352,5728,-329,5725,-331,5720,-345,5705,-349,5705,-350,5720,-358,5718,-367,5720,-374,5733,-388,5736,-393,5744,-389,5750,-386,5748,-382,5751,-384,5756,-370,5760,-369,5767,-363,5765,-358,5759,-357,5750],[-76,6054,-75,6047,-72,6049,-67,6042,-61,6044,-70,6001,-75,5988,-79,5991,-75,6015,-77,6019,-86,6017,-87,6022,-95,6024,-97,6028,-87,6029,-80,6033,-84,6047,-91,6049,-79,6061,-76,6061,-76,6054],[-336,5634,-359,5629,-367,5629,-366,5634,-359,5636,-356,5649,-366,5655,-366,5660,-354,5665,-345,5653,-335,5649,-336,5634],[-244,5332,-235,5331,-237,5326,-254,5313,-257,5318,-260,5318,-264,5326,-265,5339,-259,5342,-251,5342,-244,5332],[-256,5419,-268,5406,-273,5408,-278,5407,-273,5422,-262,5438,-257,5441,-254,5439,-252,5427,-256,5419],[-356,5593,-352,5570,-354,5566,-366,5561,-364,5567,-365,5577,-368,5577,-377,5570,-375,5581,-370,5587,-366,5586,-356,5593],[-178,5903,-178,5900,-164,5898,-160,5896,-162,5891,-166,5889,-174,5894,-186,5893,-188,5900,-193,5897,-195,5902,-192,5913,-183,5914,-177,5910,-175,5906,-178,5903],[-296,5545,-304,5545,-310,5548,-313,5562,-309,5571,-305,5572,-300,5567,-296,5557,-296,5545],[-62,5069,-73,5059,-91,5067,-76,5077,-66,5073,-62,5069],[-347,5581,-351,5581,-353,5589,-343,5597,-347,5599,-345,5605,-332,5612,-347,5581],[-418,5768,-412,5763,-417,5753,-425,5753,-436,5760,-434,5765,-422,5766,-418,5768],[-421,5712,-429,5713,-431,5723,-430,5738,-422,5737,-421,5712],[-61,6051,-62,6050,-68,6060,-63,6072,-58,6072,-58,6069,-61,6065,-61,6051],[-158,5919,-163,5916,-166,5925,-175,5929,-177,5933,-173,5935,-163,5924,-159,5923,-158,5919],[-184,5879,-190,5878,-196,5884,-197,5891,-190,5891,-184,5879],[-45,6081,-48,6068,-53,6069,-53,6081,-50,6081,-48,6083,-45,6081],[-578,5391,-578,5388,-584,5396,-596,5398,-591,5402,-580,5400,-578,5399,-578,5391],[-148,5923,-155,5923,-151,5929,-140,5930,-148,5923],[-365,5696,-369,5695,-374,5702,-367,5705,-364,5701,-365,5696],[-170,5874,-176,5882,-168,5883,-170,5874],[-384,5659,-387,5659,-382,5666,-377,5667,-384,5659]];

// ---- Places, in degrees ----
const KX = Math.cos(54.5 * Math.PI / 180), P = (lon, lat) => [lon * KX, lat];
const PAUSE = P(-4.05, 57.55);                       // the pause mark, over the Highlands
const BLOCKS = [P(-4.75, 56.62), P(-4.05, 56.62), P(-3.35, 56.62)];   // three small plain blocks under it (generic, not sites)
const DUBLIN = P(-6.26, 53.35);
// around Dublin, in px at 40 px/deg from the mark: three small plain blocks close by on the coast (generic, not sites),
// the grid coming in from inland to a node, and the barrier across the three branches from the node to the blocks
const DBLOCKS = [[-14, -14], [-17, 0], [-14, 14]], GRID0 = -74, NODE = -42, BAR = -30;
const SCOT_NOTE = P(-1.55, 57.95), DUB_NOTE = P(-10.7, 53.35);

// ---- Words (exactly as given) ----
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const SCOT = 'Scotland', SCOT_TXT = 'decisions paused until guidance (vote, 16 Sep 2026)';
const DUB_TXT = 'Dublin: limits on new data-centre grid connections (2022 to 2025)';
const QUOTE = '“When the population complains this much, they usually have a point.”', WHO = 'Dinis Cruz';
const SOURCE = 'Scottish Parliament vote, 16 Sep 2026 (APRS) · CRU (Dec 2025), RTÉ (Jan 2022)';

const NAVY0 = '#0b1420', NAVY1 = '#12263a', INK = '#f4f1e8', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';

// ---- Layouts. Camera: map point (cx, cy) in degrees lands at the anchor (ax, ay), s px per degree of latitude. ----
const LAY = {
  L: { W: 1280, H: 720, a: [500, 296], cams: { full: [-3.6, 55.3, 42], scot: [-2.2, 56.75, 80], dub: [-3.95, 53.5, 86] },
    label: { y: 22, size: 24 }, source: { y: 676, x: 40, size: 24, min: 24, maxW: 960 },   // left, clear of the player's brand mark (bottom right)
    scot: { dx: 10, dy: -24, size: 28, name: 34, lines: ['decisions paused until guidance', '(vote, 16 Sep 2026)'] },
    dub: { dx: -14, dy: -60, size: 28, lines: ['Dublin: limits on new', 'data-centre grid', 'connections', '(2022 to 2025)'] },
    quote: { x: 732, y: 318, size: 36, maxW: 500, who: 28 } },
  // portrait (v0.4): the label line, the sources, then Scotland's words in a band above the map and Dublin's in a band
  // under it, each with a short leader to its mark (creative director: the narrow frame had pushed them onto the land);
  // the whole map smaller between them; the quote under Dublin, 40 px clear of the words band (y 880 on), left of x 630
  P: { W: 720, H: 1280, a: [360, 456], shade: [252, 264], low: [648], cams: { full: [-2.6, 55.3, 35], scot: [-2.35, 56.75, 92], dub: [-3.75, 53.25, 104] },
    label: { y: 20, size: 26 }, source: { y: 54, size: 28, min: 28, maxW: 672 },
    scot: { fixed: [36, 164], size: 30, name: 36, lines: ['decisions paused until guidance', '(vote, 16 Sep 2026)'] },
    dub: { fixed: [36, 676], size: 30, lines: ['Dublin: limits on new data-centre', 'grid connections (2022 to 2025)'] },
    quote: { x: 36, y: 728, size: 28, maxW: 594, who: 26 } },
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = (v) => { v = clamp(v, 0, 1); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const back = (v) => { v = clamp(v, 0, 1); const c = 1.9; return 1 + (c + 1) * Math.pow(v - 1, 3) + c * Math.pow(v - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;

// the camera by time: whole map, lean in on Scotland, move to Dublin, pull back to both
function camAt(t, L) {
  const c = L.cams, mix = (A, B, k) => A.map((v, i) => lerp(v, B[i], k));
  let v = c.full;
  v = mix(v, c.scot, ease((t - 2.2) / 2.4));
  v = mix(v, c.dub, ease((t - 4.85) / 1.05));
  v = mix(v, c.full, ease((t - 6.5) / 1.0));
  return v;
}

export async function create({ canvas, THREE, reduced }) {
  for (const L of Object.values(LAY)) if (L.scot.lines.join(' ') !== SCOT_TXT || L.dub.lines.join(' ') !== DUB_TXT) throw new Error('label lines do not match the words');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene();
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
  const rings = COAST.map((r) => { const a = []; for (let i = 0; i < r.length; i += 2) a.push([r[i] / 100, r[i + 1] / 100]); return a; });
  const NR = rings.length;
  // when each ring draws: the two big islands first and slowly, the small ones after, quickly, north to south
  const START = rings.map((r, i) => i === 0 ? 0.05 : i === 1 ? 0.25 : 0.9 + 0.7 * clamp((61 - r[0][1]) / 11, 0, 1));
  const DUR = rings.map((r, i) => i === 0 ? 1.85 : i === 1 ? 1.5 : 0.45);

  const camU = { uBand: { value: new THREE.Vector2(530, 660) }, uCam: { value: new THREE.Vector3() }, uA: { value: new THREE.Vector2() }, uRes: { value: new THREE.Vector2(1280, 720) } };
  const PROJ = `uniform vec3 uCam; uniform vec2 uA, uRes;
vec2 toPx(vec2 m) { return vec2(uA.x + (m.x - uCam.x) * uCam.z, uA.y - (m.y - uCam.y) * uCam.z); }
vec4 toClip(vec2 s) { return vec4(s.x / uRes.x * 2.0 - 1.0, 1.0 - s.y / uRes.y * 2.0, 0.0, 1.0); }`;
  // the caption band stays quiet: the map is dimmed there
  const QUIET = `uniform vec2 uRes, uBand;
float quiet() { float y = uRes.y - gl_FragCoord.y; return 1.0 - 0.72 * smoothstep(uBand.x - 24.0, uBand.x, y) * (1.0 - smoothstep(uBand.y, uBand.y + 24.0, y)); }`;

  // the ground: navy, a soft vignette, faint halos where the marks are, the pen tips while the coast draws
  const gU = { ...camU, uTips: { value: [new THREE.Vector3(), new THREE.Vector3()] }, uHalo: { value: new THREE.Vector4() },
    uMarks: { value: new THREE.Vector4() }, uN0: { value: v3(NAVY0) }, uN1: { value: v3(NAVY1) }, uInk: { value: v3(INK) } };
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: gU, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; ${PROJ}
uniform vec3 uTips[2]; uniform vec4 uHalo, uMarks; uniform vec3 uN0, uN1, uInk;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col = mix(uN0, uN1, smoothstep(0.0, 1.0, fp.y / uRes.y));
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.85)); col *= 1.0 - 0.3 * smoothstep(0.3, 0.85, vig);
  for (int i = 0; i < 2; i++) { float d = length(fp - uTips[i].xy); col += uInk * uTips[i].z * (0.5 * exp(-d / 5.0) + 0.10 * exp(-d / 30.0)); }
  float ds = length(fp - toPx(uHalo.xy)), dd = length(fp - toPx(uHalo.zw));
  col += uInk * (uMarks.x * 0.06 * exp(-ds / (2.2 * uCam.z)) + uMarks.y * 0.06 * exp(-dd / (1.4 * uCam.z)));
  col += (hash(fp) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}` }));
  ground.frustumCulled = false; ground.renderOrder = 0; scene.add(ground);

  // the land: a faint slate fill, in once the coast has closed
  const shapes = rings.map((r) => new THREE.Shape(r.map(([x, y]) => new THREE.Vector2(x, y))));
  const fillGeo = new THREE.ShapeGeometry(shapes);
  const fU = { ...camU, uA2: { value: 0 }, uSlate: { value: v3(SLATE) } };
  const fill = new THREE.Mesh(fillGeo, new THREE.ShaderMaterial({ uniforms: fU, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `${PROJ} void main() { gl_Position = toClip(toPx(position.xy)); }`,
    fragmentShader: `precision highp float; ${QUIET}\nuniform float uA2; uniform vec3 uSlate; void main() { gl_FragColor = vec4(uSlate * 0.75, uA2 * mix(0.45, 1.0, quiet())); }` }));
  fill.frustumCulled = false; fill.renderOrder = 1; scene.add(fill);

  // the coast: one ribbon per ring, offset in screen space so it keeps its width while the camera moves
  const pos = [], prv = [], nxt = [], side = [], arc = [], ring = [], idx = [], ARC = [];
  rings.forEach((r, ri) => {
    const n = r.length, pts = [...r, r[0]], len = [0];
    for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const tot = len[len.length - 1]; ARC.push({ pts, f: len.map((l) => l / tot) });
    const base = pos.length / 3;
    pts.forEach((p, i) => {
      const a = i === 0 ? pts[n - 1] : pts[i - 1], b = i === pts.length - 1 ? pts[1] : pts[i + 1];
      for (const s of [-1, 1]) { pos.push(p[0], p[1], 0); prv.push(...a); nxt.push(...b); side.push(s); arc.push(len[i] / tot); ring.push(ri); }
      if (i > 0) { const k = base + 2 * i; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); }
    });
  });
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); lg.setAttribute('aPrev', new THREE.Float32BufferAttribute(prv, 2));
  lg.setAttribute('aNext', new THREE.Float32BufferAttribute(nxt, 2)); lg.setAttribute('aSide', new THREE.Float32BufferAttribute(side, 1));
  lg.setAttribute('aArc', new THREE.Float32BufferAttribute(arc, 1)); lg.setAttribute('aRing', new THREE.Float32BufferAttribute(ring, 1)); lg.setIndex(idx);
  const lU = { ...camU, uProg: { value: new Array(NR).fill(0) }, uW: { value: 2.2 }, uInk: { value: v3(INK) } };
  const coast = new THREE.Mesh(lg, new THREE.ShaderMaterial({ uniforms: lU, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `${PROJ}
uniform float uProg[${NR}]; uniform float uW;
attribute vec2 aPrev, aNext; attribute float aSide, aArc, aRing;
varying float vSide, vArc, vProg;
void main() {
  vec2 p = toPx(position.xy), a = toPx(aPrev), b = toPx(aNext);
  vec2 t0 = normalize(p - a + 1e-5), t1 = normalize(b - p + 1e-5), n0 = vec2(-t0.y, t0.x), mt = normalize(n0 + vec2(-t1.y, t1.x) + 1e-5);
  float h = (uW * 0.5 + 1.0) / max(dot(mt, n0), 0.5);
  vSide = aSide; vArc = aArc;
  float pr = 0.0; for (int i = 0; i < ${NR}; i++) if (abs(float(i) - aRing) < 0.5) pr = uProg[i];
  vProg = pr;
  gl_Position = toClip(p + mt * aSide * h);
}`,
    fragmentShader: `precision highp float; ${QUIET}
uniform float uW; uniform vec3 uInk; varying float vSide, vArc, vProg;
void main() {
  if (vProg <= 0.0 || vArc > vProg + 0.0005) discard;
  float d = abs(vSide) * (uW * 0.5 + 1.0);
  gl_FragColor = vec4(uInk, 0.92 * quiet() * clamp(uW * 0.5 + 0.5 - d, 0.0, 1.0));
}` }));
  coast.frustumCulled = false; coast.renderOrder = 2; scene.add(coast);

  // the overlay: marks and type on a 2D canvas, redrawn each frame
  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const hudMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { vec4 c = texture2D(map, vUv); gl_FragColor = c; }' }));
  hudMesh.frustumCulled = false; hudMesh.renderOrder = 3; scene.add(hudMesh);
  try { await Promise.all([document.fonts.load('700 36px Inter'), document.fonts.load('400 28px Inter')]); } catch (e) { /* the fallback sans */ }

  const ink = (a) => `rgba(244,241,232,${a.toFixed(3)})`;
  // wrap words into lines no wider than maxW at the current font
  const wrap = (s, maxW) => { const out = []; let cur = ''; for (const w of s.split(' ')) { const tr = cur ? cur + ' ' + w : w; if (cur && g.measureText(tr).width > maxW) { out.push(cur); cur = w; } else cur = tr; } out.push(cur); return out; };
  const text = (s, x, y, a, rise = 0) => { if (a <= 0) return; g.fillStyle = ink(a); g.fillText(s, x, y + (1 - a) * rise); };
  let size = '', boxes = {};

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds), L = h > w ? LAY.P : LAY.L;
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; renderer.setSize(w, h, false); hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the switch of orientation would stretch the old picture */ }
    const [cx, cy, s] = camAt(t, L), k = Math.max(1.25, s / 40), [ax, ay] = L.a;
    const px = (m) => [ax + (m[0] - cx) * s, ay - (m[1] - cy) * s];
    camU.uBand.value.set(...(h > w ? [880, 1100] : [530, 660])); camU.uCam.value.set(cx, cy, s); camU.uA.value.set(ax, ay); camU.uRes.value.set(w, h);
    for (const U of [gU, fU, lU]) { U.uCam = camU.uCam; U.uA = camU.uA; U.uRes = camU.uRes; }

    // the coast draws on; a bright pen tip rides the two big rings
    const tips = [];
    for (let i = 0; i < NR; i++) {
      const e = ease((t - START[i]) / DUR[i]); lU.uProg.value[i] = e;
      if (i < 2) { const A = ARC[i]; let j = A.f.findIndex((f) => f >= e); if (j < 1) j = 1;
        const q = (e - A.f[j - 1]) / Math.max(1e-6, A.f[j] - A.f[j - 1]), m = [lerp(A.pts[j - 1][0], A.pts[j][0], q), lerp(A.pts[j - 1][1], A.pts[j][1], q)];
        const [x, y] = px(m); tips.push([x, y, e > 0 && e < 1 ? Math.sin(Math.PI * e) ** 0.3 : 0]); }
    }
    tips.forEach((tp, i) => gU.uTips.value[i].set(...tp));
    fU.uA2.value = 0.7 * smooth((t - 1.6) / 0.8);
    gU.uHalo.value.set(PAUSE[0], PAUSE[1] - 0.5, DUBLIN[0] - 0.3, DUBLIN[1]);
    gU.uMarks.value.set(smooth((t - 2.4) / 0.6), smooth((t - 5.9) / 0.6), 0, 0);

    g.clearRect(0, 0, w, h); g.lineCap = 'round'; g.lineJoin = 'round';
    // --- Scotland: three plain blocks rise and stop half-built; the pause mark settles on them ---
    const rise = 0.5 * ease((t - 1.9) / 0.65), paused = smooth((t - 2.55) / 0.4);
    BLOCKS.forEach((b, i) => { const [x, y] = px(b), bw = 10 * k, bh = 26 * k * (rise + 0.04 * Math.sin(i)), a = smooth((t - 1.9) / 0.2);
      if (a <= 0) return;
      g.fillStyle = `rgba(51,73,106,${(0.95 * a).toFixed(3)})`; g.fillRect(x - bw / 2, y - bh, bw, bh);
      g.strokeStyle = ink(a * (0.9 - 0.35 * paused)); g.lineWidth = 2; g.strokeRect(x - bw / 2, y - bh, bw, bh);
      // the part not built: a dashed outline of the full height, once paused
      if (paused > 0) { g.setLineDash([3, 3]); g.strokeStyle = ink(0.5 * paused); g.strokeRect(x - bw / 2, y - 26 * k, bw, 26 * k - bh); g.setLineDash([]); } });
    { const drop = back((t - 2.25) / 0.5), a = smooth((t - 2.25) / 0.15), [x, y0] = px(PAUSE), y = y0 - (1 - drop) * 40 * k, R = 21 * k;
      if (a > 0) {
        g.fillStyle = `rgba(11,20,32,${(0.75 * a).toFixed(3)})`; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill();
        g.strokeStyle = ink(a); g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, R, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * ease((t - 2.5) / 0.45)); g.stroke();
        g.fillStyle = ink(a); const bw = 6 * k, bh = 20 * k, gap = 5 * k;
        g.fillRect(x - gap / 2 - bw, y - bh / 2, bw, bh); g.fillRect(x + gap / 2, y - bh / 2, bw, bh);
        // one quiet ring that spreads out as it lands
        const r2 = (t - 2.62) / 0.7; if (r2 > 0 && r2 < 1) { g.strokeStyle = ink(0.5 * (1 - r2)); g.lineWidth = 1.5; g.beginPath(); g.arc(x, y0, R + 26 * k * ease(r2), 0, 7); g.stroke(); }
      } }
    // --- Dublin: the grid comes in from inland, branches to three blocks close around Dublin; a barrier drops across the branches ---
    const [dx, dy] = px(DUBLIN), kd = s / 40, back2 = 1 - 0.65 * smooth((t - 6.7) / 0.9);
    { const a0 = smooth((t - 4.9) / 0.25) * back2, run0 = ease((t - 4.95) / 0.5), run1 = ease((t - 5.35) / 0.55), cut = smooth((t - 6.15) / 0.5);
      const X = (v) => dx + v * kd, Y = (v) => dy + v * kd, gx = X(BAR);
      if (a0 > 0) {
        g.lineWidth = 2.2; g.strokeStyle = ink(0.85 * a0);
        // the grid line from inland to the node, and the node
        g.beginPath(); g.moveTo(X(GRID0), Y(0)); g.lineTo(lerp(X(GRID0), X(NODE), run0), Y(0)); g.stroke();
        if (run0 >= 1) { g.fillStyle = ink(a0); g.beginPath(); g.arc(X(NODE), Y(0), 3.2, 0, 7); g.fill(); }
        DBLOCKS.forEach(([bx, by]) => {
          // the block, waiting for its connection
          const bw = 9 * kd, bh = 12 * kd; g.fillStyle = `rgba(51,73,106,${(0.95 * a0).toFixed(3)})`; g.fillRect(X(bx) - bw / 2, Y(by) - bh / 2, bw, bh);
          g.strokeStyle = ink(0.85 * a0); g.lineWidth = 1.6; g.strokeRect(X(bx) - bw / 2, Y(by) - bh / 2, bw, bh);
          if (run1 <= 0) return;
          // the branch from the node towards the block: solid up to the barrier, dashed past it, fading once the barrier is down
          const ex = lerp(X(NODE), X(bx) - bw / 2, run1), ey = lerp(Y(0), Y(by), run1), kx = clamp((gx - X(NODE)) / Math.max(1e-3, ex - X(NODE)), 0, 1);
          const mx = lerp(X(NODE), ex, kx), my = lerp(Y(0), ey, kx);
          g.lineWidth = 2; g.strokeStyle = ink(0.8 * a0); g.beginPath(); g.moveTo(X(NODE), Y(0)); g.lineTo(mx, my); g.stroke();
          if (ex > gx) { g.setLineDash([4, 4]); g.strokeStyle = ink(0.8 * a0 * (1 - 0.85 * cut)); g.beginPath(); g.moveTo(mx, my); g.lineTo(ex, ey); g.stroke(); g.setLineDash([]); } });
      }
      // the one Dublin mark
      const am = smooth((t - 4.8) / 0.3);
      if (am > 0) { g.fillStyle = ink(am); g.beginPath(); g.arc(dx, dy, 4.5, 0, 7); g.fill(); g.strokeStyle = ink(0.6 * am); g.lineWidth = 1.5; g.beginPath(); g.arc(dx, dy, 9, 0, 7); g.stroke(); }
      // the barrier: a post and a bar that swings down across the three branches
      const gt = back((t - 5.75) / 0.45), ag = smooth((t - 5.6) / 0.15);
      if (ag > 0) { const top = Y(-25), len = 50 * kd, ang = (1 - gt) * Math.PI / 2;
        g.strokeStyle = ink(ag); g.lineWidth = 3; g.beginPath(); g.moveTo(gx - 6 * kd, top); g.lineTo(gx + 6 * kd, top); g.stroke();
        g.fillStyle = ink(ag); g.beginPath(); g.arc(gx, top, 3.5, 0, 7); g.fill();
        g.save(); g.translate(gx, top); g.rotate(-ang); g.fillStyle = ink(ag); const bw2 = Math.max(3, 2.4 * kd); g.fillRect(-bw2, 0, 2 * bw2, len);
        g.fillStyle = 'rgba(11,20,32,0.9)'; for (let j = 1; j < 5; j += 2) g.fillRect(-bw2 + 1.2, len * j / 5, 2 * bw2 - 2.4, len / 5); g.restore(); } }

    // --- type ---
    // a quiet navy band under the top lines (and the landscape source line), so the moving map never runs under words
    const band = (y0, y1, up) => { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(up ? 1 : 0, 'rgba(11,20,32,0.95)'); gr.addColorStop(up ? 0.3 : 0.7, 'rgba(11,20,32,0.88)'); gr.addColorStop(up ? 0 : 1, 'rgba(11,20,32,0)'); g.fillStyle = gr; g.fillRect(0, y0, w, y1 - y0); };
    if (h > w) { // portrait: navy over the two bands of words, deeper while the camera is in close so the land never runs under them
      // (the lower one only while the camera is in: in the whole view no land reaches below the map)
      const zk = smooth((s - L.cams.full[2]) / 25), nv = (o) => `rgba(11,20,32,${o.toFixed(3)})`;
      const fade = (y0, y1, o0, o1) => { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, nv(o0)); gr.addColorStop(1, nv(o1)); g.fillStyle = gr; g.fillRect(0, y0, w, y1 - y0); };
      const ty = lerp(L.shade[0], L.shade[1], zk); g.fillStyle = nv(0.94); g.fillRect(0, 0, w, ty); fade(ty, ty + lerp(10, 64, zk), 0.94, 0);
      if (zk > 0) { const o = 0.94 * zk, by = L.low[0]; fade(by - 64, by, 0, o); g.fillStyle = nv(o); g.fillRect(0, by, w, 880 - by); fade(880, 920, o, 0); }
    } else { band(0, 78, false); band(632, h, true); }
    g.textBaseline = 'alphabetic';
    // the label line, as the cover, top
    g.font = `400 ${L.label.size}px ${FONT}`; g.textAlign = 'center'; g.fillStyle = ink(0.7); g.fillText(LABEL, w / 2, L.label.y + L.label.size * 0.8);
    // Scotland: the name and its line, beside the coast, following the camera
    { const S = L.scot, [nx, ny] = px(SCOT_NOTE), away = smooth((t - 4.9) / 0.35) * (1 - smooth((t - 6.6) / 0.45)), a = smooth((t - 2.75) / 0.5) * (1 - away),
      y = S.fixed ? S.fixed[1] : Math.max(ny + S.dy, (L.top || L.label.y + L.label.size + 18) + S.name);   // never above the label line, inside the frame (creative director, v0.2)
      const full = 0.92 + 0.08 * smooth((t - 7.1) / 0.4);   // the lines settle to full ink with the name (v0.2)
      g.font = `400 ${S.size}px ${FONT}`; const nw = Math.max(...S.lines.map((l) => g.measureText(l).width)), x = S.fixed ? S.fixed[0] : Math.min(nx + S.dx, w - 20 - nw);
      g.textAlign = 'left'; g.font = `700 ${S.name}px ${FONT}`; text(SCOT, x, y, a, 10);
      g.font = `400 ${S.size}px ${FONT}`; const ls = S.lines; ls.forEach((ln, i) => text(ln, x, y + S.size * 1.25 * (i + 1) + 4, smooth((t - 2.95 - 0.08 * i) / 0.5) * full * (1 - away), 10));
      if (S.fixed) { // portrait: a short leader from under the words down to the top of the pause mark
        const [qx, qy] = px(PAUSE), lx = clamp(qx, x + 20, x + nw - 20), y0 = y + S.size * 1.25 * ls.length + 14, y1 = qy - 21 * k - 8, al = a * smooth((t - 3.1) / 0.5);
        if (al > 0 && y1 > y0) { g.strokeStyle = ink(0.45 * al); g.lineWidth = 1.5; g.beginPath(); g.moveTo(lx, y0); g.lineTo(lerp(lx, qx, al), lerp(y0, y1, al)); g.stroke(); } }
      boxes.scot = { x0: x, y0: y - S.name, x1: x + Math.max(...ls.map((l) => g.measureText(l).width)), y1: y + S.size * 1.25 * ls.length + 8 }; }
    // Dublin: its one line, beside it (landscape, right-aligned to the west of Ireland) or under the map (portrait), with a leader
    { const D = L.dub, a = smooth((t - 6.1) / 0.5); g.font = `400 ${D.size}px ${FONT}`;
      const ls = D.lines, lh = D.size * 1.25, [nx, ny] = px(DUB_NOTE);
      let x, y; if (D.fixed) { [x, y] = D.fixed; g.textAlign = 'left'; } else { x = nx + D.dx; y = ny + D.dy; g.textAlign = 'right'; }
      ls.forEach((ln, i) => { const ai = smooth((t - 6.1 - 0.08 * i) / 0.5);
        if (i === 0 && ln.startsWith('Dublin:')) { // "Dublin:" bold, the rest regular
          g.font = `700 ${D.size}px ${FONT}`; const bwid = g.measureText('Dublin:').width; g.font = `400 ${D.size}px ${FONT}`; const rest = ln.slice(7), rw = g.measureText(rest).width;
          const x0 = g.textAlign === 'right' ? x - bwid - rw : x; const al = g.textAlign; g.textAlign = 'left';
          g.font = `700 ${D.size}px ${FONT}`; text('Dublin:', x0, y + i * lh, ai, 8); g.font = `400 ${D.size}px ${FONT}`; text(rest, x0 + bwid, y + i * lh, ai * 0.92, 8); g.textAlign = al;
        } else text(ln, x, y + i * lh, ai * 0.92, 8); });
      const wmax = Math.max(...ls.map((l) => g.measureText(l).width)) + 10;
      // the leader from the text to the Dublin mark
      if (a > 0) { const lx = D.fixed ? clamp(dx, x + 20, x + wmax - 30) : x + 8, lyy = D.fixed ? y - D.size - 4 : y - D.size * 0.35;
        g.strokeStyle = ink(0.45 * a); g.lineWidth = 1.5; g.beginPath(); g.moveTo(lx, lyy); g.lineTo(lerp(lx, dx - (D.fixed ? 0 : 12), a), lerp(lyy, dy + (D.fixed ? 12 : 0), a)); g.stroke(); }
      boxes.dub = D.fixed ? { x0: x, y0: y - D.size, x1: x + wmax, y1: y + lh * (ls.length - 1) + 8 } : { x0: x - wmax, y0: y - D.size, x1: x, y1: y + lh * (ls.length - 1) + 8 }; }
    // the quote, in from 6.8 s, and his name
    { const Q = L.quote; g.textAlign = 'left'; let fs = Q.size; g.font = `700 ${fs}px ${FONT}`; const ls = wrap(QUOTE, Q.maxW), lh = fs * 1.22;
      ls.forEach((ln, i) => text(ln, Q.x, Q.y + fs + i * lh, smooth((t - 7.1 - 0.12 * i) / 0.6), 14));
      g.font = `400 ${Q.who}px ${FONT}`; text(WHO, Q.x, Q.y + fs + ls.length * lh + 8, 0.8 * smooth((t - 7.6) / 0.5), 8);
      boxes.quote = { x0: Q.x, y0: Q.y, x1: Q.x + Q.maxW, y1: Q.y + fs + ls.length * lh + 8 + Q.who * 0.3 }; }
    // the source line
    { const S = L.source; let fs = S.size; g.font = `400 ${fs}px ${FONT}`; const m = g.measureText(SOURCE).width; if (m > S.maxW) { fs = Math.max(S.min, Math.floor(fs * S.maxW / m)); g.font = `400 ${fs}px ${FONT}`; }
      const sx = S.x != null ? S.x : w / 2; g.textAlign = S.x != null ? 'left' : 'center'; const a = 0.7 * smooth((t - 2.6) / 0.6);
      if (g.measureText(SOURCE).width > S.maxW) { const [p1, p2] = SOURCE.split(' · '); const y0 = S.x != null ? S.y - fs * 1.2 : S.y; text(p1 + ' ·', sx, y0 + fs * 0.8, a); text(p2, sx, y0 + fs * 2.0, a); }
      else text(SOURCE, sx, S.y + fs * 0.8, a);
      boxes.sourceRight = S.x != null ? sx + Math.min(S.maxW, g.measureText(SOURCE).width) : null;
      boxes.source = { size: fs }; }
    tex.needsUpdate = true;
    renderer.render(scene, camera);
  }
  return { render, get boxes() { return boxes; }, dispose() { renderer.dispose(); tex.dispose(); fillGeo.dispose(); lg.dispose(); } };
}
