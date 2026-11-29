// The versions behind beat 4 of not-an-ai-video: one entry per version, read on 2026-11-29 from every
// site/productions/*/v*/scenes.json (seconds = the sum of that version's scene "seconds"). Left out: higgsfield-showreel
// (generated media) and, for now, newsreel. The latest version of each production is "kept" (agile-history: v0.6-vertical;
// build-not-run: v0.4, with v0.4-horizontal counted as made, not kept). The count is redone on approval day, with the
// mock-ups included. Order: the productions' order in productions.json, then version. Apache-2.0. By c.productions-notai.
export const READ_ON = '2026-11-29';
export const VERSIONS = [
  { production: 'session-refresh', short: 'Refresh', version: 'v0.1', seconds: 96.77 },
  { production: 'session-refresh', short: 'Refresh', version: 'v0.2', seconds: 76.49 },
  { production: 'session-refresh', short: 'Refresh', version: 'v0.3', seconds: 84.71 },
  { production: 'session-refresh', short: 'Refresh', version: 'v0.4', seconds: 89.38 },
  { production: 'session-refresh', short: 'Refresh', version: 'v0.5', seconds: 106.78 },
  { production: 'session-refresh', short: 'Refresh', version: 'v0.6', seconds: 106.78 },
  { production: 'session-refresh', short: 'Refresh', version: 'v0.7', seconds: 115.77 },
  { production: 'session-refresh', short: 'Refresh', version: 'v0.8', seconds: 125.44, kept: true },
  { production: 'agile-history', short: 'Agile story', version: 'v0.1', seconds: 193.71 },
  { production: 'agile-history', short: 'Agile story', version: 'v0.2', seconds: 193.71 },
  { production: 'agile-history', short: 'Agile story', version: 'v0.3', seconds: 193.71 },
  { production: 'agile-history', short: 'Agile story', version: 'v0.4', seconds: 193.71 },
  { production: 'agile-history', short: 'Agile story', version: 'v0.5', seconds: 193.71 },
  { production: 'agile-history', short: 'Agile story', version: 'v0.5-vertical', seconds: 193.71 },
  { production: 'agile-history', short: 'Agile story', version: 'v0.6-vertical', seconds: 193.71, kept: true },
  { production: 'web-summit-galaxy', short: 'Galaxy', version: 'v0.1', seconds: 48.79, kept: true },
  { production: 'agile-cells', short: 'Agile Cells', version: 'v0.1', seconds: 78.47 },
  { production: 'agile-cells', short: 'Agile Cells', version: 'v0.2', seconds: 56.67 },
  { production: 'agile-cells', short: 'Agile Cells', version: 'v0.3', seconds: 60.98 },
  { production: 'agile-cells', short: 'Agile Cells', version: 'v0.4', seconds: 53.18 },
  { production: 'agile-cells', short: 'Agile Cells', version: 'v0.5', seconds: 76.33 },
  { production: 'agile-cells', short: 'Agile Cells', version: 'v0.6', seconds: 81.98, kept: true },
  { production: 'build-not-run', short: 'Write the film', version: 'v0.1', seconds: 121.19 },
  { production: 'build-not-run', short: 'Write the film', version: 'v0.2', seconds: 117.45 },
  { production: 'build-not-run', short: 'Write the film', version: 'v0.2-horizontal', seconds: 117.45 },
  { production: 'build-not-run', short: 'Write the film', version: 'v0.3', seconds: 111.98 },
  { production: 'build-not-run', short: 'Write the film', version: 'v0.3-horizontal', seconds: 111.98 },
  { production: 'build-not-run', short: 'Write the film', version: 'v0.4', seconds: 111.98, kept: true },
  { production: 'build-not-run', short: 'Write the film', version: 'v0.4-horizontal', seconds: 111.98 },
  { production: 'social-posting', short: 'Publish', version: 'v0.1', seconds: 88.29 },
  { production: 'social-posting', short: 'Publish', version: 'v0.2', seconds: 90.61 },
  { production: 'social-posting', short: 'Publish', version: 'v0.3', seconds: 90.61 },
  { production: 'social-posting', short: 'Publish', version: 'v0.4', seconds: 90.68, kept: true },
];
// "production" and "short" are kept for the record; the scene draws only "version". The energy below is no longer drawn in
// beat 4 (v0.3: it moved to beat 5, notai-batteries, which computes its own); kept here for the record.
// Energy per second of generated video: Hugging Face measured about 109 Wh for one 5.4-second clip with the largest open
// model it tested (https://huggingface.co/blog/jdelavande/text-to-video-energy-cost). An estimate, not a measurement of ours.
export const WH_PER_CLIP = 109, CLIP_SECONDS = 5.4;
