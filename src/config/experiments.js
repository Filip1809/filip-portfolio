/**
 * Central switchboard for "Wow Lab" visual effects (Batch 1 & 2) on `feat/wow-lab`.
 * Flip any flag to `false` to disable that effect cleanly without errors.
 */
export const EXPERIMENTS = {
  // Batch 1
  /** Ultra-subtle inline-SVG film grain overlay across dark surfaces */
  filmGrain: true,
  /** Reactive OGL WebGL Hero shader (falls back to CSS heroAurora when false/unavailable/reduced motion) */
  webglHero: true,
  /** GSAP SplitText masked upward reveal on the Hero headline */
  splitTextHero: true,
  /** Hand-drawn rough-notation Cobalt accents on Hero keyword & #statement phrase */
  roughNotation: true,
  /** Multi-layer 3D depth with Atropos on #om-mig portrait & Skovbryn preview stage */
  atroposDepth: true,

  // Batch 2
  /** Minimalist dark-mode 3D WebGL globe with COBE in #kontakt */
  cobeGlobe: true,
  /** Keyboard-first Ctrl+K / ⌘K command palette modal */
  commandPalette: true,
  /** Fast numeric ScrambleTextPlugin decode on #ydelser and #tilgang step counters */
  scrambleText: true,
};
