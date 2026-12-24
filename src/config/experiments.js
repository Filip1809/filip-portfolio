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
  /** Hand-drawn rough-notation accents on Hero keyword & #statement phrase */
  roughNotation: true,
  /** Multi-layer 4-layer 3D depth with Atropos on #om-mig portrait */
  atroposDepth: true,

  // Batch 2 & Polish
  /** Minimalist dark-mode 3D WebGL globe with COBE and live Danish clock in #kontakt */
  cobeGlobe: true,
  /** Keyboard-first Ctrl+K / ⌘K command palette modal */
  commandPalette: true,
  /** Cursor-following subtle radial Cobalt sheen on main dark cards (desktop hover only) */
  cardSpotlight: true,
  /** Subtle 5px GSAP quickTo magnetic pull on primary Hero & #kontakt CTAs (desktop hover only) */
  magneticCta: true,

  // Batch 3A
  /** Mechanical odometer rolling digits with NumberFlow on step counters, clock & slider */
  numberFlow: true,
  /** Spring-physics PhotoSwipe v5 lightbox for screenshots inside case modals */
  photoSwipe: true,
  /** Hidden Tweakpane v4 live inspector toggled from Ctrl+K command palette */
  studioLab: true,
  /** Zero-package GSAP DrawSVGPlugin (modal architecture flow) & Flip (tab/step morphs) */
  gsapExtras: true,
  /** Whisper-subtle live GitHub push heartbeat in footer (30 min sessionStorage cache) */
  githubPulse: true,

  // Batch 3B
  /** On-demand 2D Matter.js gravity sandbox inside "Værktøjerne i min hverdag" */
  matterPhysics: true,
  /** Zero-dependency @paper-design/shaders ambient layer on #statement + Hero A/B switcher */
  paperShaders: true,
};
