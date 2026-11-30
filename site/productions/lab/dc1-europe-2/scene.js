const LINE = 'power for everyone, not mainly for data centres';   // Dinis may change "power" to "electricity"; both fit
// Film 1, beat 6, "Europe: change the rules" (13 s). A two-lane race track draws in and two calm bars run from the start
// line at the same speed: Europe stops at 15%, the US runs on to 45%, three Europe lengths (a true 3:1, asserted below);
// what they are a share of is said under them. Then the race is dropped: the track and the US bar fade, Europe's bar
// shrinks to one point, which turns teal and lands on a coastline map of Europe (real data: Natural Earth 1:50m land,
// public domain, simplified; no borders, no cities). It is the first of many small devices already on the land, shown
// as faint specks, that wake one after another as teal lights in one front spreading from it: generic dots, not
// places, spread evenly over the land (a jittered grid, not population; tagged "illustrative" on screen). v0.2: timed
// to the voice. The bars run from 3.2 s and END at a true 3:1 with both labels, held from 6.7 s to 8.15 s; then one
// held map: Dinis Cruz's line comes in at 8.6 s, and at 11.6 s homes light amber among the teal lights, everywhere,
// and the closing line takes the quote's place. The map grows out from the first light as it lands.
// render(t) is a pure function of t; randomness is a fixed-seed PRNG run once in create(). WebGL through the THREE passed
// in: a ground shader, the land as a fill, the coast as screen-space ribbons that draw on, the devices as one points
// draw; a 2D canvas laid over carries the track, the bars and the type. A lab scene component (see ../harness.js).
// Apache-2.0. By the studio's scene-smith for c.productions-datacentres.
export const meta = {
  id: 'dc1-europe-2',
  title: 'Europe: change the rules',
  beat: 'Beat 6 of film 1. Racing the US on data centres is a race Europe is not in (45% against 15% of data-centre electricity); the frame turns to many small lights waking on the devices Europe already has.',
  seconds: 13,
  sources: [
    { title: 'IEA, Energy and AI (2025): shares of data-centre electricity in 2024, US 45%, Europe 15%, as reported in the article', url: 'https://www.iea.org/reports/energy-and-ai' },
    { title: 'Dinis Cruz, "Data centres are the wrong conversation"', url: 'https://newsroom.sgit.ai/articles/data-centres-are-the-wrong-conversation.html' },
    { title: 'Natural Earth, 1:50m land (public domain), simplified for the coastline', url: 'https://www.naturalearthdata.com/' },
    { title: 'Dinis Cruz\'s brief and his words: site/productions/data-centres/dinis-words.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/data-centres/dinis-words.md' },
  ],
};

// Natural Earth 1:50m land, clipped to 32W to 52E, 30N to 74N, largest ring first. Each ring is flat [x, y, ...] with
// x = longitude x cos(52 deg) x 10 and y = latitude x 10.
const COAST = [[111,593,114,594,113,591,105,587,100,586,104,585,103,584,103,582,102,571,98,562,97,561,91,561,91,560,88,558,88,555,87,554,79,554,80,557,77,563,79,563,78,564,79,565,79,566,76,569,70,583,69,584,69,590,70,591,67,592,65,598,63,590,61,590,59,591,59,590,50,581,46,580,43,580,42,582,41,581,40,581,41,583,34,586,35,590,38,589,39,590,38,590,36,591,37,593,39,595,32,592,32,596,34,597,36,597,38,598,35,599,38,602,40,604,40,602,43,605,38,603,32,596,32,601,35,601,33,602,32,604,35,607,31,606,31,610,42,611,43,610,43,611,47,612,45,613,46,614,45,612,41,613,39,611,33,611,31,614,33,615,30,618,31,619,37,618,41,619,32,619,32,622,36,624,41,624,38,624,39,626,47,625,46,627,50,627,41,627,43,629,47,631,50,631,53,628,50,632,53,633,51,635,53,636,56,636,56,635,60,636,62,634,66,635,66,636,70,638,69,639,70,640,68,640,67,638,62,635,59,637,59,638,65,644,71,647,70,648,71,650,75,652,77,651,80,653,76,652,75,653,78,659,80,660,79,661,86,663,81,662,81,666,86,668,84,669,87,671,95,672,89,673,92,676,96,673,97,675,94,676,94,678,91,677,91,678,93,680,96,679,94,681,99,682,100,679,101,681,100,683,108,684,102,685,102,686,105,687,109,691,111,692,112,695,116,693,115,695,118,697,121,698,121,694,123,698,125,699,125,696,123,693,126,695,128,695,126,697,127,699,130,699,132,700,135,698,134,701,131,702,140,704,144,700,144,702,148,705,150,707,149,708,152,710,159,708,156,706,154,701,163,709,165,709,164,704,166,705,167,707,170,708,168,709,171,711,175,710,172,707,174,707,174,702,178,709,183,706,185,707,186,705,190,704,191,703,186,701,177,701,182,700,183,697,185,697,186,699,187,697,194,697,197,698,197,700,203,697,203,696,198,697,199,695,203,695,203,694,206,694,204,691,207,693,217,693,232,687,237,684,244,681,245,681,245,682,249,678,252,677,255,671,254,668,249,664,242,661,233,661,219,664,214,666,212,666,212,667,204,668,203,671,196,672,207,664,205,663,210,662,214,660,214,658,212,654,216,644,219,644,224,640,231,638,234,639,234,641,234,643,229,644,225,648,225,649,226,650,227,652,245,646,247,648,249,648,245,653,245,656,255,661,260,665,266,664,269,663,268,661,272,660,271,662,274,667,274,669,270,673,272,683,267,687,283,685,287,678,280,678,276,674,281,672,282,669,286,668,293,670,295,676,301,677,300,679,303,679,320,685,320,300,309,300,308,302,305,300,302,303,303,304,302,305,301,304,301,301,299,300,-60,300,-60,314,-58,321,-57,326,-52,333,-42,340,-36,358,-32,359,-32,356,-28,352,-21,352,-18,354,-17,351,-12,351,-6,357,-3,359,0,358,2,362,8,365,16,366,18,368,23,369,29,369,33,366,40,371,43,369,45,370,44,371,46,371,49,369,54,370,60,373,61,371,61,373,63,372,64,367,67,371,69,369,65,363,68,352,62,342,63,337,66,337,66,335,67,336,69,332,76,329,79,328,82,329,93,324,97,314,110,309,117,303,121,304,123,308,124,312,123,318,124,322,127,326,133,329,137,329,142,326,143,322,149,320,153,320,155,315,159,316,165,315,179,308,186,313,187,315,190,316,188,314,191,315,191,316,194,315,196,315,198,313,196,315,196,313,198,311,199,313,201,311,209,312,212,315,219,342,222,345,220,363,223,368,222,369,218,366,214,368,207,362,202,360,199,362,197,365,192,368,189,369,187,363,183,362,180,363,178,367,174,368,173,366,173,368,170,367,174,370,168,370,168,371,170,372,167,377,168,380,162,383,163,386,164,383,167,385,166,385,165,387,166,389,164,393,166,395,161,395,161,400,165,404,168,405,171,403,172,405,172,404,179,404,177,405,178,406,184,408,179,409,179,412,192,411,199,417,206,420,214,420,216,421,217,417,222,417,224,413,226,414,228,412,236,409,243,411,248,410,255,414,257,420,255,427,245,435,238,443,235,444,233,447,231,447,229,450,226,452,227,453,226,454,227,454,229,453,232,454,234,460,234,459,235,461,237,461,233,466,237,467,237,468,242,470,241,473,231,471,227,467,221,466,216,461,217,464,215,462,216,457,218,453,223,455,225,454,224,451,218,451,216,448,212,447,209,444,206,446,207,451,200,454,207,459,207,461,204,462,200,461,196,463,197,464,194,466,199,465,201,466,197,466,196,472,196,466,194,467,194,468,193,466,190,466,186,459,182,457,182,448,179,448,179,450,178,450,176,435,175,434,173,434,172,427,169,425,172,420,174,416,179,412,178,410,173,411,169,410,161,401,162,403,165,406,161,406,159,408,155,410,146,407,147,404,150,401,146,403,147,400,144,403,146,400,144,400,144,402,141,404,141,406,139,405,139,400,144,392,143,391,143,393,141,393,142,390,139,389,143,387,148,381,148,377,145,380,142,379,145,374,143,373,140,375,143,364,140,368,138,365,136,370,135,367,133,371,133,374,130,379,132,382,133,382,134,383,141,380,143,382,138,384,132,383,131,385,130,383,128,389,130,389,130,390,128,390,125,393,122,400,119,403,121,418,115,424,105,430,109,429,104,434,98,435,93,442,93,443,95,443,92,446,91,451,90,453,88,453,85,448,83,455,85,456,84,458,81,458,76,454,75,452,77,450,75,447,76,442,84,436,86,427,90,422,93,419,100,419,98,415,111,407,114,402,113,398,110,403,107,403,106,405,104,405,102,397,105,394,106,390,102,388,102,384,99,379,96,380,100,389,97,400,92,402,91,407,88,406,89,407,86,408,85,412,81,412,72,423,69,424,69,425,65,430,63,439,54,444,49,439,45,437,40,432,38,431,33,432,31,434,29,434,25,436,20,432,19,428,20,423,19,422,20,419,13,413,6,411,4,408,5,407,4,406,-2,395,-1,391,1,388,-3,383,-5,378,-4,376,-8,376,-10,374,-13,368,-27,367,-29,365,-32,364,-35,360,-37,362,-39,366,-38,369,-39,368,-42,373,-48,370,-53,371,-55,370,-54,374,-55,384,-53,384,-54,385,-57,384,-57,387,-54,391,-56,387,-58,388,-53,408,-55,418,-54,423,-54,426,-56,426,-55,428,-57,430,-57,432,-51,434,-51,436,-47,438,-43,436,-36,436,-28,434,-22,435,-19,434,-18,435,-12,433,-9,436,-7,447,-7,448,-8,447,-7,455,-3,450,-5,455,-7,457,-6,457,-7,463,-11,465,-13,469,-13,472,-11,472,-15,473,-15,475,-17,475,-17,476,-27,478,-29,480,-27,482,-28,483,-26,483,-29,484,-29,485,-20,488,-17,485,-15,486,-12,486,-12,487,-8,487,-11,497,-8,497,-7,494,-1,493,3,494,1,495,1,497,9,501,11,509,21,514,26,514,21,515,26,515,25,516,26,516,24,518,25,519,28,523,29,529,31,530,34,533,42,534,44,533,43,534,44,537,47,537,49,537,50,534,51,536,52,534,53,539,57,539,60,536,55,539,55,543,53,543,55,545,53,548,53,554,50,556,50,566,53,565,55,567,57,567,57,570,56,570,54,567,51,568,53,571,58,572,61,576,65,577,63,566,67,564,66,562,64,562,63,559,61,558,62,558,59,555,60,553,58,550,62,547,61,545,66,543,68,544,67,540,70,539,77,545,80,544,83,541,84,542,86,538,90,536,90,538,86,539,85,541,89,539,100,543,102,546,106,547,111,548,115,547,114,547,116,544,119,544,122,546,123,549,127,551,130,556,127,550,130,549,129,566,134,576,139,577,143,571,146,570,150,573,150,578,151,584,148,583,146,584,145,587,146,588,144,589,145,592,150,595,157,595,157,596,172,594,173,598,174,597,176,598,178,598,179,600,185,599,183,602,179,602,176,604,176,607,163,604,164,606,162,604,160,605,160,603,159,603,158,603,151,600,144,600,142,598,143,600,141,602,138,600,139,604,132,606,132,610,133,616,131,620,131,623,130,626,132,630,133,630,133,632,137,633,137,634,139,636,145,640,151,648,156,649,156,650,156,655,152,657,152,659,142,657,138,659,137,656,133,654,133,653,132,653,133,651,130,648,132,645,128,639,115,632,113,630,114,630,114,629,112,628,110,629,111,626,107,625,109,622,107,619,108,617,106,617,105,616,106,607,109,605,111,606,117,598,111,594],[-136,740,-125,738,-127,735,-138,733,-143,734,-149,738,-152,736,-157,739,-153,735,-160,733,-168,734,-163,732,-170,731,-168,731,-154,734,-149,734,-136,729,-137,721,-148,725,-152,730,-164,727,-153,729,-152,726,-155,723,-151,724,-135,717,-139,715,-138,714,-138,712,-137,714,-134,715,-133,705,-138,705,-138,709,-140,704,-144,705,-148,706,-151,712,-159,716,-166,716,-167,715,-159,715,-158,712,-164,710,-175,710,-172,709,-173,707,-179,704,-164,705,-164,704,-170,701,-170,700,-169,700,-166,702,-157,704,-146,701,-137,701,-137,700,-142,699,-142,698,-147,697,-146,696,-150,696,-150,694,-155,693,-154,692,-158,689,-163,687,-186,682,-189,683,-188,681,-191,681,-197,683,-197,740],[-19,585,-20,583,-25,580,-24,578,-25,576,-21,577,-13,577,-11,575,-16,566,-20,564,-18,564,-16,563,-21,560,-23,561,-19,560,-16,560,-10,556,-8,547,-1,541,-1,540,1,536,-4,537,-2,537,2,533,2,532,0,529,2,528,3,530,6,530,10,528,10,521,8,520,7,518,5,517,5,516,3,515,9,514,9,512,6,509,1,508,-9,509,-9,507,-13,507,-13,506,-18,507,-21,506,-23,502,-26,504,-29,503,-32,500,-35,501,-26,512,-19,512,-15,517,-20,514,-24,516,-26,516,-25,517,-27,517,-30,516,-32,517,-32,519,-26,523,-25,525,-25,529,-29,528,-26,531,-23,533,-19,533,-19,534,-17,533,-19,535,-18,541,-19,541,-22,546,-19,550,-22,549,-24,548,-30,548,-30,547,-31,548,-32,550,-29,555,-30,559,-28,559,-30,562,-32,559,-31,562,-33,560,-34,554,-35,553,-34,558,-35,561,-32,568,-35,565,-38,567,-35,569,-36,569,-34,572,-36,574,-34,575,-35,577,-35,579,-32,579,-33,581,-33,582,-31,583,-31,586,-19,586],[-96,662,-90,664,-93,661,-90,660,-91,658,-89,658,-89,656,-87,656,-84,655,-85,654,-84,650,-85,650,-86,647,-89,647,-90,644,-97,642,-102,639,-110,637,-110,635,-115,634,-124,636,-126,637,-126,638,-127,637,-130,639,-139,638,-140,641,-137,640,-132,644,-136,643,-135,645,-133,646,-136,645,-138,648,-147,647,-148,649,-135,650,-134,652,-139,652,-134,654,-141,656,-147,654,-151,655,-149,656,-147,655,-148,658,-145,657,-143,658,-147,658,-145,659,-146,660,-144,660,-145,661,-144,662,-142,660,-140,660,-139,659,-138,659,-138,661,-141,662,-138,663,-142,663,-141,664,-138,664,-132,660,-132,657,-133,657,-130,653,-128,656,-126,656,-124,661,-120,658,-119,661,-116,662,-112,657,-113,662,-108,660,-106,662,-101,662,-102,664,-100,665,-98,665,-96,663],[-44,551,-43,552,-38,552,-35,548,-36,546,-34,547,-34,545,-35,545,-35,543,-39,540,-37,529,-40,523,-39,522,-42,522,-43,522,-50,518,-52,519,-51,517,-54,516,-61,515,-59,517,-62,516,-59,519,-64,518,-61,521,-64,522,-60,523,-61,524,-59,525,-54,527,-55,528,-61,526,-57,531,-55,532,-62,534,-62,535,-60,536,-61,537,-59,538,-61,539,-61,541,-62,542,-59,543,-53,542,-53,543,-50,546,-54,547,-52,549,-51,551,-47,553,-47,550,-45,554,-43,552],[96,382,93,375,94,371,93,367,89,368,88,370,78,376,77,378,78,382,79,380,82,382,85,380,96,383],[59,409,60,405,59,392,56,392,55,390,53,389,52,392,53,398,51,409,54,409,57,413],[77,558,75,555,76,553,74,552,74,548,73,548,72,552,69,552,68,557,70,558,72,560,73,557,73,560,75,561,77,561,77,559],[309,692,309,690,308,691,306,689,301,687,298,688,297,690,298,693,301,695,309,693],[-157,709,-156,707,-161,705,-164,706,-173,705,-170,709,-164,709,-159,710],[58,428,59,421,57,414,54,416,53,424,54,426,57,427,58,430,58,429],[212,356,209,353,210,350,207,350,203,346,200,347,199,351,202,352,203,354,207,354,213,357],[147,355,149,356,150,354,158,353,159,351,162,353,162,350,153,349,151,352,145,353,145,355,146,357,146,356],[97,686,99,688,101,688,102,686,98,684,88,682,95,686,95,690,98,693,99,692,97,690,98,687],[117,578,116,577,116,574,112,569,113,571,112,576,114,578,117,579],[139,586,144,585,138,582,135,579,137,582,135,583,135,585],[66,556,66,551,64,550,61,552,61,555,65,556],[19,398,21,397,19,393,17,395,15,395,18,399,20,400],[144,390,149,386,149,382,151,381,151,380,148,384,146,384,142,388,141,388],[108,696,111,695,111,692,108,692,105,690,103,691,105,694,107,694,106,695],[119,701,121,700,116,696,111,696,115,698,118,702,119,702],[320,715,318,716,317,718,318,721,319,722,320,721],[-38,584,-40,581,-40,580,-43,578,-42,579,-44,582,-41,582,-42,583],[-38,575,-38,573,-35,573,-37,570,-37,572,-39,572,-42,574,-39,577,-38,576],[94,689,95,688,94,686,89,687,93,690],[144,708,141,705,138,705,135,707],[102,563,101,566,105,573,103,568],[163,393,164,390,163,390,161,391,162,392,161,391,159,392,162,394],[141,588,139,587,138,589,136,589,139,591,142,588],[-8,605,-6,604,-8,599,-8,602,-10,603,-8,603,-10,605,-8,606],[84,544,84,543,81,543,82,547,84,546],[70,549,72,548,72,547,71,546,68,548,68,549,69,550],[171,359,171,362,174,364,172,360],[145,705,143,703,141,704,145,706],[-36,563,-39,563,-38,565,-39,566,-38,566,-35,565],[85,683,87,682,86,682,81,680,82,682],[-55,708,-49,712,-49,710,-53,709],[123,604,125,603,122,601,121,603,122,602,122,604],[-41,622,-41,621,-42,621,-41,620,-44,623,-42,623],[158,711,161,710,157,710,156,710,157,711],[161,382,159,382,159,386,161,385],[-26,533,-25,533,-27,531,-28,534,-27,534],[93,550,90,551,91,553,93,551],[-38,559,-37,557,-39,556,-39,558,-40,557],[-19,590,-17,589,-21,590,-20,591,-19,591],[127,384,128,381,125,382,127,385],[-158,378,-155,378,-158,378,-159,379],[-106,329,-103,328,-105,327,-106,328],[26,398,24,401,26,400,27,399]];
const KX = Math.cos(52 * Math.PI / 180), BOX = [-32, 52, 30, 74];

// ---- Words (exactly as given) ----
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const US = 'US 45%', EU = 'Europe 15%', SHARE = 'share of data-centre electricity, 2024 · IEA, as reported';
const QUOTE = '“You don\'t compete playing the same game. You change the rules of the game.”', WHO = 'Dinis Cruz';
const ALT = LINE.replace(/^power/, 'electricity');
const TAG = 'illustrative';

// ---- The race: shares (IEA 2024, as reported) and their bars, which must stand in a true 3:1 ----
const SHARES = { us: 45, eu: 15 };
const barLen = (share, L) => share * L.track.unit;

// ---- Timing (s) ----
const T = { go: 3.2, speed: 30, copy: 6.0, cap: 3.9, drop: 8.15, fly: [8.2, 8.7], land: 8.75, reveal: 1.1, quote: 8.6, wakeEnd: 11.4, line: 11.6 };

const NAVY0 = '#0b1420', NAVY1 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';

// ---- Layouts (px). track: start line x0, px per percentage point, lane tops; cam: map point (lon, lat) at (ax, ay), s px per unit ----
const LAY = {
  L: { label: { y: 16, size: 24 },
    track: { x0: 372, unit: 12, lanes: [92, 260, 428], bar: 84, lab: 44, cap: { y: 482, size: 26, maxW: 600 } },
    cam: { lon: 12.5, lat: 53.2, ax: 505, ay: 300, s: 15.5, grow: 0.06 },
    quote: { x: 790, y: 150, size: 36, who: 32, maxW: 440 }, line: { size: 42 }, tag: { x: 790, y: 500, size: 26 } },
  P: { label: { y: 18, size: 26 },
    track: { x0: 50, unit: 13, lanes: [290, 470, 650], bar: 90, lab: 44, cap: { y: 790, size: 26, maxW: 640 } },
    // v0.4: the quote and the closing line below the top 120 px (the label line's); the map a touch smaller and lower to make room
    cam: { lon: 12.5, lat: 53.0, ax: 360, ay: 620, s: 15.6, grow: 0.05 },
    quote: { x: 40, y: 132, size: 34, who: 32, maxW: 640 }, line: { size: 40 }, tag: { x: 40, y: 524, size: 28 } },   // the tag in the open sea between Iceland and Ireland, touching no light (audience panel, v0.4)
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const ease = (v) => { v = clamp(v, 0, 1); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;
function prng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let z = s; z = Math.imul(z ^ (z >>> 15), z | 1); z ^= z + Math.imul(z ^ (z >>> 7), z | 61); return ((z ^ (z >>> 14)) >>> 0) / 4294967296; }; }

// how far a bar has run at time t: all bars at the same speed from the start, each stopping at its own share
const run = (share, t) => { const d = Math.max(0, t - T.go); return Math.min(share, T.speed * (d < 0.2 ? d * d / 0.4 : d - 0.1)); };

export async function create({ canvas, THREE, reduced }) {
  for (const L of Object.values(LAY)) if (Math.abs(barLen(SHARES.us, L) / barLen(SHARES.eu, L) - 3) > 1e-9) throw new Error('the bars must stand 3:1');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene();
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
  const rings = COAST.map((r) => { const a = []; for (let i = 0; i < r.length; i += 2) a.push([r[i] / 10, r[i + 1] / 10]); return a; });
  const rnd = prng(20261130);

  // ---- the devices: generic points on European land, seeded once (not cities; Africa, Anatolia and the east left dark) ----
  const inside = (x, y) => { let c = false; for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const europe = (lon, lat) => !(lat < 36.2 && lon < -5) && !(lat < 36.4 && lon < -2) && !(lat < 37.4 && lon >= -2 && lon < 12) && !(lat < 34.6)
    && !(lat < 42 && lon > 28.5) && !(lat < 40.5 && lon > 26.3) && !(lat < 45 && lon > 36) && lon < 37 && lat < 70.5;
  // spread evenly over the land: a staggered grid of step d (map units), each point nudged a little; no population data
  const grid = (d, oy) => { const out = []; let row = 0; for (let lat = 35 + oy; lat < 70.5; lat += d * 0.87, row++) for (let x = -24 * KX + (row % 2) * d / 2; x < 40 * KX; x += d) {
    const xx = x + (rnd() - 0.5) * d * 0.5, yy = lat + (rnd() - 0.5) * d * 0.4, lon = xx / KX;
    if (europe(lon, yy) && lon < 27 + 11 * (1 - Math.abs(Math.sin(row * 12.9898 + x * 78.233)) ) && inside(xx, yy)) out.push([xx, yy]); } return out; };
  const DEV = grid(0.62, 0), HOME = grid(0.82, 0.31);
  // the first light: a point in the middle of the land (picked at random, not a place), where Europe's bar lands
  const mid = DEV.map((p, i) => [i, Math.hypot(p[0] - 10 * KX, p[1] - 49.5)]).filter(([, d]) => d < 2.2);
  const first = mid[Math.floor(rnd() * mid.length)][0];
  // waves: from the first light, then from more seeds, each spreading; scaled so the last wakes by T.wakeEnd
  // one front from the first light (no seeded clusters, which read as cities)
  const wake = DEV.map((p, i) => i === first ? 0 : 0.1 + Math.hypot(p[0] - DEV[first][0], p[1] - DEV[first][1]) / 5.5 + 0.6 * rnd());
  const wmax = Math.max(...wake); const WAKE = wake.map((w) => T.land + w / wmax * (T.wakeEnd - T.land));
  // at the end, homes light amber among them, everywhere at once: power for everyone
  const HWAKE = HOME.map(() => T.line + 0.1 + 1.15 * Math.pow(rnd(), 0.8));

  const camU = { uBand: { value: new THREE.Vector2(530, 660) }, uCam: { value: new THREE.Vector3() }, uA: { value: new THREE.Vector2() }, uRes: { value: new THREE.Vector2(1280, 720) }, uT: { value: 0 }, uRev: { value: new THREE.Vector3() } };
  const PROJ = `uniform vec3 uCam, uRev; uniform vec2 uA, uRes; uniform float uT;
vec2 toPx(vec2 m) { return vec2(uA.x + (m.x - uCam.x) * uCam.z, uA.y - (m.y - uCam.y) * uCam.z); }
vec4 toClip(vec2 s) { return vec4(s.x / uRes.x * 2.0 - 1.0, 1.0 - s.y / uRes.y * 2.0, 0.0, 1.0); }
// the map grows out from where the first light lands; it fades out towards the clip box and dims over Africa, so its edges never show
float front(vec2 m) { return length(m - uRev.xy) - uRev.z; }
float mask(vec2 m) { float lon = m.x / ${KX.toFixed(5)}, lat = m.y;
  return smoothstep(0.0, -2.5, front(m)) * smoothstep(${BOX[0].toFixed(1)}, ${(BOX[0] + 9).toFixed(1)}, lon) * smoothstep(44.0, 33.0, lon)
    * smoothstep(${BOX[2].toFixed(1)}, ${(BOX[2] + 5).toFixed(1)}, lat) * smoothstep(${BOX[3].toFixed(1)}, ${(BOX[3] - 3).toFixed(1)}, lat) * mix(0.45, 1.0, smoothstep(32.0, 36.0, lat)); }`;
  const QUIET = `uniform vec2 uBand;
float quiet() { float y = uRes.y - gl_FragCoord.y; return 1.0 - 0.7 * smoothstep(uBand.x - 24.0, uBand.x, y) * (1.0 - smoothstep(uBand.y, uBand.y + 24.0, y)); }`;
  const mat = (U, vs, fs, extra = {}) => new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthTest: false, depthWrite: false, vertexShader: vs, fragmentShader: fs, ...extra });
  const add = (m, o) => { m.frustumCulled = false; m.renderOrder = o; scene.add(m); return m; };

  // the ground: navy, a soft vignette, a fixed dither
  const gU = { ...camU, uN0: { value: v3(NAVY0) }, uN1: { value: v3(NAVY1) } };
  add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat(gU, 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', `precision highp float; ${PROJ}
uniform vec3 uN0, uN1; float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() { vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y); vec3 col = mix(uN0, uN1, smoothstep(0.0, 1.0, fp.y / uRes.y));
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.85)); col *= 1.0 - 0.3 * smoothstep(0.3, 0.85, vig); col += (hash(fp) - 0.5) / 255.0; gl_FragColor = vec4(col, 1.0); }`, { transparent: false })), 0);

  // the land: a slate fill, a faint teal front as it grows
  const fillGeo = new THREE.ShapeGeometry(rings.map((r) => new THREE.Shape(r.map(([x, y]) => new THREE.Vector2(x, y)))));
  const fU = { ...camU, uFill: { value: 0 }, uSlate: { value: v3(SLATE) }, uTeal: { value: v3(TEAL) } };
  add(new THREE.Mesh(fillGeo, mat(fU, `${PROJ} varying vec2 vM; void main() { vM = position.xy; gl_Position = toClip(toPx(position.xy)); }`,
    `precision highp float; ${PROJ} ${QUIET} uniform float uFill; uniform vec3 uSlate, uTeal; varying vec2 vM;
void main() { float f = front(vM), e = exp(-abs(f + 1.0) / 1.2) * step(f, 0.0) * step(uRev.z, 35.0);
  gl_FragColor = vec4(uSlate * 0.72 + uTeal * 0.5 * e, uFill * mask(vM) * mix(0.5, 1.0, quiet()) * (1.0 + 0.6 * e)); }`)), 1);

  // the coast: one ribbon per ring, kept a constant width on screen; it shows where the land has grown
  const pos = [], prv = [], nxt = [], side = [], idx = [];
  rings.forEach((r) => {
    const n = r.length, pts = [...r, r[0]], base = pos.length / 3;
    pts.forEach((p, i) => {
      const a = i === 0 ? pts[n - 1] : pts[i - 1], b = i === pts.length - 1 ? pts[1] : pts[i + 1];
      for (const s of [-1, 1]) { pos.push(p[0], p[1], 0); prv.push(...a); nxt.push(...b); side.push(s); }
      if (i > 0) { const k = base + 2 * i; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); }
    });
  });
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); lg.setAttribute('aPrev', new THREE.Float32BufferAttribute(prv, 2));
  lg.setAttribute('aNext', new THREE.Float32BufferAttribute(nxt, 2)); lg.setAttribute('aSide', new THREE.Float32BufferAttribute(side, 1)); lg.setIndex(idx);
  const lU = { ...camU, uW: { value: 1.6 }, uInk: { value: v3(INK) } };
  add(new THREE.Mesh(lg, mat(lU, `${PROJ}
uniform float uW; attribute vec2 aPrev, aNext; attribute float aSide; varying float vSide; varying vec2 vM;
void main() {
  vec2 p = toPx(position.xy), a = toPx(aPrev), b = toPx(aNext);
  vec2 t0 = normalize(p - a + 1e-5), t1 = normalize(b - p + 1e-5), n0 = vec2(-t0.y, t0.x), mt = normalize(n0 + vec2(-t1.y, t1.x) + 1e-5);
  vSide = aSide; vM = position.xy; gl_Position = toClip(p + mt * aSide * (uW * 0.5 + 1.0) / max(dot(mt, n0), 0.5));
}`, `precision highp float; ${PROJ} ${QUIET}
uniform float uW; uniform vec3 uInk; varying float vSide; varying vec2 vM;
void main() { float d = abs(vSide) * (uW * 0.5 + 1.0), f = front(vM), e = exp(-abs(f + 0.6) / 0.8) * step(uRev.z, 35.0);
  gl_FragColor = vec4(uInk, (0.8 + 0.2 * e) * mask(vM) * quiet() * clamp(uW * 0.5 + 0.5 + 1.5 * e - d, 0.0, 1.0)); }`)), 2);

  // the devices: a faint ink speck each, already there; each wakes with a flash and stays a small teal light
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.Float32BufferAttribute([...DEV, ...HOME].flatMap((p) => [p[0], p[1], 0]), 3));
  dg.setAttribute('aWake', new THREE.Float32BufferAttribute([...WAKE, ...HWAKE], 1));
  dg.setAttribute('aKind', new THREE.Float32BufferAttribute([...DEV.map(() => 0), ...HOME.map(() => 1)], 1));
  const dU = { ...camU, uSpeck: { value: 0 }, uTeal: { value: v3(TEAL) }, uInk: { value: v3(INK) }, uAmber: { value: v3(AMBER) } };
  add(new THREE.Points(dg, mat(dU, `${PROJ} attribute float aWake, aKind; varying float vAge, vKind; varying vec2 vM;
void main() { vAge = uT - aWake; vKind = aKind; vM = position.xy; gl_Position = toClip(toPx(position.xy)); gl_PointSize = 26.0; }`,
  `precision highp float; ${PROJ} ${QUIET} uniform float uSpeck; uniform vec3 uTeal, uInk, uAmber; varying float vAge, vKind; varying vec2 vM;
void main() {
  float d = length(gl_PointCoord - 0.5) * 26.0, q = quiet() * mask(vM);
  vec3 c = uInk * uSpeck * 0.30 * clamp(1.4 - d, 0.0, 1.0) * (1.0 - vKind);
  if (vKind > 0.5) { if (vAge > 0.0) { float on = smoothstep(0.0, 0.2, vAge), fl = exp(-vAge / 0.3);
    c = on * uAmber * (clamp(1.5 + 1.2 * fl - d, 0.0, 1.0) + exp(-d / (2.0 + 2.5 * fl)) * (0.28 + 0.7 * fl)); } }
  else if (vAge > 0.0) {
    float on = smoothstep(0.0, 0.12, vAge), fl = exp(-vAge / 0.35);
    float core = clamp(1.6 + 1.6 * fl - d, 0.0, 1.0), halo = exp(-d / (2.0 + 3.5 * fl)) * (0.24 + 0.9 * fl) + 0.03 * exp(-d / 7.0);
    c = mix(c, vec3(0.0), on) + on * (mix(uTeal, vec3(0.9, 1.0, 0.97), 0.35 * fl) * core + uTeal * halo);
  }
  gl_FragColor = vec4(c * q, 1.0);
}`, { blending: THREE.AdditiveBlending })), 3);

  // the overlay: the track, the bars and the type on a 2D canvas, redrawn each frame
  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat({ map: { value: tex } }, 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }')), 4);
  try { await Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('400 26px Inter')]); } catch (e) { /* the fallback sans */ }

  const ink = (a) => `rgba(244,241,232,${clamp(a, 0, 1).toFixed(3)})`;
  const wrap = (s, maxW) => { const out = []; let cur = ''; for (const w of s.split(' ')) { const tr = cur ? cur + ' ' + w : w; if (cur && g.measureText(tr).width > maxW) { out.push(cur); cur = w; } else cur = tr; } out.push(cur); return out; };
  const bwrap = (s, maxW) => { const n = wrap(s, maxW).length; let wd = maxW; while (wd > maxW * 0.5 && wrap(s, wd - 4).length === n) wd -= 4; return wrap(s, wd); };
  // the closing line breaks after its comma where it can, each half balanced; otherwise as one balanced block
  const lineWrap = (s, maxW) => { const ls = s.split(', ').flatMap((p, i, all) => bwrap(i < all.length - 1 ? p + ',' : p, maxW)); return ls.length <= 3 ? ls : bwrap(s, maxW); };
  const text = (s, x, y, a, rise = 0, col = null) => { if (a <= 0) return; g.fillStyle = col ? col(a) : ink(a); g.fillText(s, x, y + (1 - a) * rise); };
  // the closing line must fit in both wordings: three lines at most in the quote's place
  hud.width = 1280; hud.height = 720;
  for (const L of Object.values(LAY)) { g.font = `700 ${L.line.size}px ${FONT}`; for (const s of [LINE, ALT]) if (lineWrap(s, L.quote.maxW).length > 3) throw new Error('the closing line does not fit'); }
  let size = '', boxes = {};

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds), L = h > w ? LAY.P : LAY.L, P = h > w;
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; renderer.setSize(w, h, false); hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the switch of orientation would stretch the old picture */ }
    const C = L.cam, s = C.s * (1 + C.grow * smooth((t - T.drop) / (meta.seconds - T.drop))), cx = C.lon * KX, cy = C.lat;
    const px = (m) => [C.ax + (m[0] - cx) * s, C.ay - (m[1] - cy) * s];
    camU.uBand.value.set(...(P ? [880, 1100] : [530, 660])); camU.uCam.value.set(cx, cy, s); camU.uA.value.set(C.ax, C.ay); camU.uRes.value.set(w, h); camU.uT.value = t;
    for (const U of [gU, fU, lU, dU]) { U.uCam = camU.uCam; U.uA = camU.uA; U.uRes = camU.uRes; U.uT = camU.uT; U.uBand = camU.uBand; U.uRev = camU.uRev; }
    fU.uFill.value = 0.75;
    { const k = ease((t - T.land + 0.05) / T.reveal); camU.uRev.value.set(DEV[first][0], DEV[first][1], k <= 0 ? -5 : 2 + 40 * k); }
    dU.uSpeck.value = 1;

    g.clearRect(0, 0, w, h); g.lineCap = 'butt'; g.textBaseline = 'alphabetic';
    // ---- the race ----
    const K = L.track, fade = 1 - smooth((t - T.drop) / 0.4), x0 = K.x0, rows = [[US, SHARES.us], [EU, SHARES.eu]];
    if (fade > 0) {
      // the track: lane lines drawing in from the left, the start line, faint lane arrows running ahead until the off
      const draw = ease((t + 0.45) / 0.9), stub = smooth((t + 0.2) / 0.5);
      g.lineWidth = 1.5; K.lanes.forEach((y, i) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, ink(0)); gr.addColorStop(0.12, ink(0.22 * fade)); gr.addColorStop(0.88, ink(0.22 * fade)); gr.addColorStop(1, ink(0));
        g.strokeStyle = gr; g.beginPath(); g.moveTo(0, y); g.lineTo(w * draw, y); g.stroke(); });
      const sa = smooth((t + 0.2) / 0.5) * fade; g.strokeStyle = ink(0.6 * sa); g.lineWidth = 3; g.setLineDash([8, 7]);
      g.beginPath(); g.moveTo(x0, K.lanes[0]); g.lineTo(x0, K.lanes[0] + (K.lanes[2] - K.lanes[0]) * smooth((t + 0.3) / 0.6)); g.stroke(); g.setLineDash([]);
      const aa = smooth((t + 0.2) / 0.5) * (1 - smooth((t - T.go + 0.2) / 0.4)) * fade;
      if (aa > 0) for (let r = 0; r < 2; r++) { const yc = K.lanes[r + 1] - K.bar / 2 - 18; for (let j = 0; j < 9; j++) {
        const xx = x0 + 30 + ((j * 90 + (t + 1) * 260) % 810); if (xx > w - 40) continue; const a = aa * 0.5 * Math.sin(Math.PI * (xx - x0) / 830);
        g.strokeStyle = ink(a); g.lineWidth = 3; g.beginPath(); g.moveTo(xx, yc - 14); g.lineTo(xx + 14, yc); g.lineTo(xx, yc + 14); g.stroke(); } }
      // the bars, run from zero; the label once each stops
      rows.forEach(([lab, share], r) => {
        const ly = K.lanes[r], by = ly + 150 * (K.lanes[1] - K.lanes[0]) / 150 - K.bar - 18, len = barLen(run(share, t), L), done = run(share, t) >= share;
        const isEu = r === 1, shrink = isEu ? ease((t - T.drop) / 0.45) : 0, a = isEu ? 1 : fade;
        if (len <= 0) { g.fillStyle = `rgba(60,85,124,${(0.95 * stub).toFixed(3)})`; g.fillRect(x0, by, 8, K.bar); g.strokeStyle = ink(0.85 * stub); g.lineWidth = 2; g.strokeRect(x0 + 1, by + 1, 6, K.bar - 2); }
        if (len > 0 && shrink < 1) {
          const bl = len * (1 - shrink), bh = K.bar * (1 - 0.86 * shrink), yy = by + (K.bar - bh) / 2;
          g.fillStyle = `rgba(60,85,124,${(0.95 * a).toFixed(3)})`; g.fillRect(x0, yy, bl, bh);
          g.strokeStyle = ink(0.85 * a); g.lineWidth = 2; g.strokeRect(x0 + 1, yy + 1, Math.max(0, bl - 2), bh - 2);
          // once the US stops, Europe's bar is copied up into the US lane, three times end to end: a true 3:1
          if (!isEu && done) { const el = barLen(SHARES.eu, L), dy = K.lanes[1] - K.lanes[0];
            for (let j = 0; j < 3; j++) { const k = ease((t - T.copy - 0.2 * j) / 0.34); if (k <= 0) continue;
              const gx = x0 + el * j * k, gy = yy + dy * (1 - k);
              g.strokeStyle = ink(0.9 * fade * Math.min(1, k * 3)); g.lineWidth = 2.5; g.setLineDash([7, 5]); g.strokeRect(gx + 5, gy + 5, el - 10, bh - 10); g.setLineDash([]); } }
        }
        const stopAt = T.go + 0.1 + share / T.speed, la = smooth((t - stopAt) / 0.35) * fade;
        g.font = `700 ${K.lab}px ${FONT}`; g.textAlign = 'left'; text(lab, x0, by - 14, la, 10);
      });
      // what both are a share of
      const ca = smooth((t - T.cap) / 0.6) * fade; g.font = `400 ${K.cap.size}px ${FONT}`;
      const cl = g.measureText(SHARE).width > K.cap.maxW ? SHARE.split(' · ').map((x, i) => i === 0 ? x + ' ·' : x) : [SHARE];
      cl.forEach((ln, i) => text(ln, x0, K.cap.y + i * K.cap.size * 1.3, 0.85 * ca));
      boxes.cap = { size: K.cap.size, lines: cl.length };
    }
    // ---- Europe's bar becomes one point, turns teal, and lands on the map as the first light ----
    { const k = ease((t - T.fly[0]) / (T.fly[1] - T.fly[0])), a = smooth((t - T.fly[0] + 0.05) / 0.1) * (1 - smooth((t - T.land) / 0.08));
      const eu = K.lanes[1] + 150 * (K.lanes[1] - K.lanes[0]) / 150 - K.bar - 18 + K.bar / 2;
      const [fx, fy] = px(DEV[first]), x = lerp(x0 + 6, fx, k), y = lerp(eu, fy, k) - Math.sin(Math.PI * k) * 60;
      if (a > 0) { const gr = g.createRadialGradient(x, y, 0, x, y, 22); gr.addColorStop(0, 'rgba(95,208,197,0.55)'); gr.addColorStop(1, 'rgba(95,208,197,0)');
        g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x - 22, y - 22, 44, 44); g.fillStyle = TEAL; g.beginPath(); g.arc(x, y, 5 - 2 * k, 0, 7); g.fill(); g.globalAlpha = 1; } }

    // ---- type ----
    const band = (y0, y1) => { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, 'rgba(11,20,32,0.92)'); gr.addColorStop(0.6, 'rgba(11,20,32,0.8)'); gr.addColorStop(1, 'rgba(11,20,32,0)'); g.fillStyle = gr; g.fillRect(0, y0, w, y1 - y0); };
    band(0, P ? 120 : 70);
    g.font = `400 ${L.label.size}px ${FONT}`; g.textAlign = 'center'; g.fillStyle = ink(0.7); g.fillText(LABEL, w / 2, L.label.y + L.label.size * 0.8);
    const Q = L.quote, qa = smooth((t - T.quote) / 0.6) * (1 - smooth((t - T.line + 0.4) / 0.4)), na = smooth((t - T.line) / 0.6);
    g.textAlign = 'left';
    { g.font = `700 ${Q.size}px ${FONT}`; const ls = bwrap(QUOTE, Q.maxW), lh = Q.size * 1.24;
      ls.forEach((ln, i) => text(ln, Q.x, Q.y + Q.size + i * lh, qa * smooth((t - T.quote - 0.12 * i) / 0.6), 14));
      g.font = `400 ${Q.who}px ${FONT}`; text(WHO, Q.x, Q.y + Q.size + ls.length * lh + 12, 0.85 * qa * smooth((t - T.quote - 0.5) / 0.5), 8);
      boxes.quote = { x0: Q.x, y0: Q.y, x1: Q.x + Math.max(...ls.map((l) => (g.font = `700 ${Q.size}px ${FONT}`, g.measureText(l).width))), y1: Q.y + Q.size + ls.length * lh + 12, lines: ls.length }; }
    // the lights are an illustration, said so on screen from the moment they land
    { const ia = smooth((t - T.land - 0.3) / 0.5); g.font = `600 ${L.tag.size}px ${FONT}`; g.textAlign = 'left'; text(TAG, L.tag.x, L.tag.y, 0.9 * ia, 6); g.textAlign = 'left'; }
    // the closing line, in the quote's place; its first word ("power" or "electricity") in amber
    { const S = L.line.size; g.font = `700 ${S}px ${FONT}`; const ls = lineWrap(LINE, Q.maxW), lh = S * 1.22, first = LINE.split(' ')[0];
      ls.forEach((ln, i) => { const a = smooth((t - T.line - 0.12 * i) / 0.6), y = Q.y + S + i * lh;
        if (i === 0 && ln.startsWith(first)) { text(first, Q.x, y, a, 12, (al) => `rgba(255,200,87,${al.toFixed(3)})`); text(ln.slice(first.length), Q.x + g.measureText(first).width, y, a, 12); }
        else text(ln, Q.x, y, a, 12); });
      boxes.line = { y0: Q.y, y1: Q.y + S + (ls.length - 1) * lh + S * 0.3, lines: ls.length }; }
    tex.needsUpdate = true;
    renderer.render(scene, camera);
  }
  return { render, get boxes() { return boxes; }, dispose() { renderer.dispose(); tex.dispose(); fillGeo.dispose(); lg.dispose(); dg.dispose(); } };
}
