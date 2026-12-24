/**
 * Central switchboard for Batch 1 "Wow Lab" visual effects on `feat/wow-lab`.
 * Flip any flag to `false` to disable that effect cleanly without errors.
 */
export const EXPERIMENTS = {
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
};
