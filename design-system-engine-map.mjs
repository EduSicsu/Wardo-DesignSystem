// design-system-engine-map.mjs - Copy to your PROJECT ROOT and fill in your DS token mappings.
// Consumed by parity-check.mjs and bound-check.mjs.
// Do not commit to the public scripts repo - project-specific, lives at project root.

// ─── Primitive scale (for resolving alias chains in color tokens) ──────────────
// Two-mode setup (default): export NEUTRAL_LIGHT + NEUTRAL_DARK.
// Three-or-more modes:      export NEUTRAL_MAPS instead (see below).
//
// Keys match the capture group in NEUTRAL_VAR_RE (default: --neutral-NNN).
//
// Example - numeric scale:
//   export const NEUTRAL_LIGHT = { 100: '#0a0a0a', 200: '#2b2b2b', 900: '#f7f7f7' };
//   export const NEUTRAL_DARK  = { 100: '#ededed', 200: '#d4d4d4', 900: '#212121' };
//
// Example - named scale with custom var pattern:
//   export const NEUTRAL_LIGHT  = { primary: '#000000', muted: '#595959' };
//   export const NEUTRAL_DARK   = { primary: '#ffffff', muted: '#808080' };
//   export const NEUTRAL_VAR_RE = /^--color-([a-z]+)$/;
export const NEUTRAL_LIGHT = {};
export const NEUTRAL_DARK  = {};
// Uncomment and customize if your primitive vars don't follow --neutral-NNN:
// export const NEUTRAL_VAR_RE = /^--neutral-(\d+)$/;

// ─── Multi-mode primitive maps (3+ modes) ─────────────────────────────────────
// Used instead of NEUTRAL_LIGHT / NEUTRAL_DARK when ds-config.json defines 3+ modes.
// Can be an array (indexed by mode order) or an object keyed by mode name.
//
// Array form (matches order of figma.modes in ds-config.json):
//   export const NEUTRAL_MAPS = [
//     { 100: '#0a0a0a', 900: '#f7f7f7' },   // mode 0: Light
//     { 100: '#ededed', 900: '#212121' },   // mode 1: Dark
//     { 100: '#000000', 900: '#ffffff' },   // mode 2: High Contrast
//   ];
//
// Object form (keyed by mode name):
//   export const NEUTRAL_MAPS = {
//     Light:          { 100: '#0a0a0a', ... },
//     Dark:           { 100: '#ededed', ... },
//     'High Contrast': { 100: '#000000', ... },
//   };
// export const NEUTRAL_MAPS = {};

// ─── COLOR: Token path → CSS var name ──────────────────────────────────────────
// Convention: token/path/default → --token-path  (drop /default, /color; / → -)
// Only add entries where the naming convention doesn't produce the right var.
// Example: 'button/iconText': '--button-text'
export const EXPLICIT = {
  // Wardo: the CSS drops Figma's "semantic/" segment and keeps "/default" (color/semantic/background/default → --color-background-default).
  // Drafted 2026-12-22 from the captured snapshot and src/styles/tokens.css: each pair agrees in all 10 colour modes unless noted.
  "color/semantic/background/default": "--color-background-default",
  "color/semantic/background/raised": "--color-background-raised",
  "color/semantic/background/brand": "--color-background-brand",
  "color/semantic/text/primary": "--color-text-primary",
  "color/semantic/text/secondary": "--color-text-secondary",
  "color/semantic/text/brand": "--color-text-brand",
  "color/semantic/border/default": "--color-border-default",   // matched by name only: values agree in 8 of 10 colour modes
  "color/semantic/action/primary": "--color-action-primary",
  "color/semantic/action/primary-foreground": "--color-action-primary-foreground",
  "color/semantic/background/sunken": "--color-background-sunken",
  "color/semantic/background/inverse": "--color-background-inverse",
  "color/semantic/background/brand-hover": "--color-background-brand-hover",   // matched by name only: values agree in 9 of 10 colour modes
  "color/semantic/text/tertiary": "--color-text-tertiary",
  "color/semantic/text/inverse": "--color-text-inverse",
  "color/semantic/text/link": "--color-text-link",
  "color/semantic/border/subtle": "--color-border-subtle",
  "color/semantic/border/strong": "--color-border-strong",   // matched by name only: values agree in 7 of 10 colour modes
  "color/semantic/border/focus": "--color-border-focus",   // matched by name only: values agree in 0 of 10 colour modes
  "color/semantic/action/primary-hover": "--color-action-primary-hover",
  "color/semantic/action/secondary": "--color-action-secondary",
  "color/semantic/action/secondary-foreground": "--color-action-secondary-foreground",
  "color/semantic/state/disabled-background": "--color-state-disabled-background",
  "color/semantic/state/disabled-foreground": "--color-state-disabled-foreground",
  "color/semantic/feedback/success-background": "--color-feedback-success-background",
  "color/semantic/feedback/success-foreground": "--color-feedback-success-foreground",
  "color/semantic/feedback/error-background": "--color-feedback-error-background",
  "color/semantic/feedback/error-foreground": "--color-feedback-error-foreground",
  "color/semantic/feedback/warning-background": "--color-feedback-warning-background",
  "color/semantic/feedback/warning-foreground": "--color-feedback-warning-foreground",
  "color/semantic/feedback/info-background": "--color-feedback-info-background",
  "color/semantic/feedback/info-foreground": "--color-feedback-info-foreground",
  "color/semantic/overlay/scrim": "--color-overlay-scrim",
  "color/semantic/overlay/subtle": "--color-overlay-subtle",
  "color/semantic/state/hover": "--color-state-hover",
  "color/semantic/state/pressed": "--color-state-pressed",
  "color/semantic/state/selected": "--color-state-selected",
  "color/semantic/separator/default": "--color-separator-default",
  "color/semantic/background/subtle": "--color-background-subtle",
  "color/semantic/text/on-brand": "--color-text-on-brand",   // matched by name only: values agree in 9 of 10 colour modes
  "color/semantic/background/tertiary": "--color-background-tertiary",
  "color/semantic/text/on-inverse": "--color-text-on-inverse",
  "color/semantic/action/neutral": "--color-action-neutral",
  "color/semantic/action/neutral-foreground": "--color-action-neutral-foreground",
  "color/semantic/background/message-received": "--color-background-message-received",
  "color/semantic/icon/brand": "--color-icon-brand",
  "color/semantic/icon/primary": "--color-icon-primary",
  "color/semantic/text/on-media": "--color-text-on-media",
  "component/button/foreground/secondary/default/hover": "--component-button-foreground-secondary-default-hover",
  "component/button/foreground/secondary/default/pressed": "--component-button-foreground-secondary-default-pressed",
  "component/button/foreground/text/default/hover": "--component-button-foreground-text-default-hover",
  "component/button/foreground/text/default/pressed": "--component-button-foreground-text-default-pressed",
  "color/semantic/state/selected-indicator": "--color-state-selected-indicator",
  "component/input/focus": "--component-input-focus",   // matched by name only: values agree in 0 of 10 colour modes
  "color/semantic/text/visionos/on-selected": "--color-text-visionos-on-selected",   // matched by name only: values agree in 0 of 10 colour modes
  "color/semantic/card/shadow-raised": "--color-card-shadow-raised",
  "color/semantic/card/shadow-floating": "--color-card-shadow-floating",
  "color/semantic/card/state-hover": "--color-card-state-hover",
  "color/semantic/card/state-pressed": "--color-card-state-pressed",
  "color/semantic/card/state-dragged": "--color-card-state-dragged",
  "color/semantic/code/keyword": "--color-code-keyword",
  "color/semantic/code/string": "--color-code-string",
  "color/semantic/code/number": "--color-code-number",
  "color/semantic/code/function": "--color-code-function",
  "color/semantic/code/inverse/keyword": "--color-code-inverse-keyword",
  "color/semantic/code/inverse/string": "--color-code-inverse-string",
  "color/semantic/code/inverse/number": "--color-code-inverse-number",
  "color/semantic/code/inverse/function": "--color-code-inverse-function",
  "color/semantic/skeleton/surface": "--color-skeleton-surface",
  "color/semantic/card/filled-surface": "--color-card-filled-surface",
  "color/semantic/card/filled-border": "--color-card-filled-border",
  // Written by scripts/build-figma-tokens.mjs into src/styles/tokens-figma.css (2026-12-22):
  "color/semantic/transparent": "--color-transparent",
  "color/semantic/action/primary-edge": "--color-action-primary-edge",
};

// ─── Tokens that share a CSS var with another token ───────────────────────────
// Avoids duplicate-check noise when two tokens intentionally map to the same var.
// Example: 'radioButton/background/selected' shares --radioButton-background
export const NULL_TOKENS = new Set([
  // Add tokens that deliberately share a CSS var
]);

// ─── Tokens with no CSS implementation ────────────────────────────────────────
// Figma-native chrome, unbound nodes, rgba-only values, intentionally deferred.
export const SKIP_TOKENS = new Set([
  // Add tokens that are permanently un-implementable or intentionally deferred
]);

// ─── Tokens whose Figma value is legitimately null in the snapshot ────────────
export const KNOWN_NULL = new Set([
  // Add tokens where the Figma value is expected to be null
]);

// ─── SIZING: Token path → CSS var name ────────────────────────────────────────
export const EXPLICIT_SIZING = {
  // Example: 'radii/button': '--radius-full'
};

// ─── Sizing tokens with no CSS consumer - Map<token, reason> ──────────────────
export const SIZING_SKIP = new Map([
  // ['general/frame-radii', 'the frame chrome - not controlled by HTML/CSS'],
]);

// ─── TYPOGRAPHY: CSS var → [style, prop] snapshot path ────────────────────────
// A text style field bound to a variable in Figma needs no entry: it is paired with the code's variable of the same
// name by the naming convention. List here only a field Figma keeps on the style itself, or a var named otherwise.
// An entry wins over the binding. The key is one style ('s/regular'), a scale whose every style it feeds ('s'),
// a list of styles ([['s/regular', 's/bold'], 'size']), or a list of [style, prop] pairs.
// Example: '--m-size': ['m', 'size']
export const TYPO = {
  // '--m-size':   ['m', 'size'],
  // '--m-weight': ['m', 'weight'],
  // '--m-lh':     ['m', 'lh'],
  // '--s-size':   ['s', 'size'],
  // '--s-weight': ['s', 'weight'],
  // '--s-lh':     ['s', 'lh'],
  // '--l-size':   ['l', 'size'],
};

// ─── BOOLEAN TOKENS: document how display/feature vars are implemented ────────
// Figma BOOLEAN vars from any collection (breakpoints, theme, feature flags) that
// control element visibility or theme behaviour. These aren't CSS custom properties
// - implement via @media display rules, data-* attributes, or JS class toggles,
// then list the token path here to suppress the ℹ️ advisory in Gate [2].
export const BOOLEAN_SKIP = new Set([
  // 'components/main-menu/button-donate/display',   // @media hidden below 768px
  // 'base/shadow/anyDisplay',                        // controlled via data-shadow attribute
]);

// ─── ANIMATION TOKENS: tokens not mapped to a CSS var ────────────────────────
// EASING/TIMING vars handled via JS (e.g. Web Animations API) rather than CSS
// custom properties. Listed here to suppress Gate [2] FAIL for missing CSS vars.
export const ANIMATION_SKIP = new Set([
  // 'modal/enter/transitionTimingFunction',  // handled via JS Web Animations API
]);

// ─── EFFECTS: hardcoded CSS effects that must be present per selector ─────────
// Verifies backdrop-filter, box-shadow, filter, etc. that are not Figma token-driven.
// Declare each effect that must exist in the final CSS so regressions are caught.
// format: [{ selector: string, prop: string, expected: string }]
export const EFFECTS = [
  // { selector: '#modal-overlay', prop: 'backdrop-filter', expected: 'blur(4px)' },
  // { selector: '.card', prop: 'box-shadow', expected: '0 2px 8px rgba(0,0,0,0.12)' },
];

// ─── FOCUS CONTRACT: expected focus treatment per interactive component ────────
// Checked by Gate [2]. Declare how each interactive component handles keyboard focus.
// type 'visible'  → :focus-visible selector rule must exist in CSS
// type 'within'   → :focus-within selector rule must exist in CSS
// type 'suppress' → outline: none must be declared in the selector's CSS block
// format: [{ selector: string, type: 'visible' | 'within' | 'suppress' }]
export const FOCUS_CONTRACT = [
  // { selector: '.inputGroup', type: 'within' },   // focus activates on child input
  // { selector: 'button',     type: 'suppress' },  // browser outline explicitly removed
];

// ─── SCOPE RULES: CSS vars that must only appear in specific property types ───
// Prevents color tokens from being used as spacing values or vice versa.
// format: [{ var: '--var-name', allowedProps: ['color', 'background-color', ...] }]
// Each entry causes Gate [2] to fail if the var appears in any other CSS property.
export const SCOPE_RULES = [
  // { var: '--text',   allowedProps: ['color'] },
  // { var: '--bg',     allowedProps: ['background', 'background-color'] },
  // { var: '--border', allowedProps: ['border', 'border-color', 'border-bottom', 'border-top', 'border-left', 'border-right'] },
];

// ─── BOUND-TOKEN COVERAGE: Tokens not given a dedicated CSS var ───────────────
// These are covered by semantic aliases, shared primitives, or are un-implementable.
// Used by bound-check.mjs (Gate [4]).
export const COVERED = new Set([
  // Add token paths that are intentionally deferred or covered by aliases
]);

// ─── STATE WALK COVERAGE: Additional tokens deferred for the state walk ───────
// Superset of COVERED - adds tokens that appear in COMPONENT_SET variant states
// but have no HTML/CSS equivalent (e.g. internal Figma preview layers).
// Used by state-check.mjs (Gate [10]). Falls back to COVERED if absent.
export const COVERED_STATE = new Set([
  ...[], // spread COVERED entries here, then add state-walk-specific tokens
  // 'icon/backgroundpreview',  // internal Figma preview layer
]);

// ─── Token path prefixes that are always deferred ─────────────────────────────
export const COVERED_PREFIX = [
  // 'primitives/',
  // 'Settings/',
];

// ─── SYSTEM VARS: CSS vars with no direct 1:1 Figma token ────────────────────
// Used by naming-check.mjs (Gate [13]).
// Include: primitive scale vars, semantic one-word aliases, sizing scale vars,
// animation/motion vars, browser-chrome vars, any CSS utility not in the DS.
export const SYSTEM_VARS = new Set([
  // '--bg', '--text', '--border', '--surface', '--accent',
  // '--neutral-100', '--neutral-200', ... '--neutral-1000',
  // '--gap-xs', '--gap-s', '--gap-m', '--gap-l', '--gap-xl',
  // '--padding-xs', '--padding-s', '--padding-m', '--padding-l',
  // '--radius-full', '--radius-sm', '--radius-md',
  // '--m-size', '--m-weight', '--s-size', '--s-weight', '--l-size', '--l-weight',
  // '--modal-duration', '--modal-easing',  // CSS-only motion tokens
  // '--overlay-bg', '--scrollbar-thumb',   // browser chrome
]);
