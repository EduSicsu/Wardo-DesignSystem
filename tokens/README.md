# Wardo tokens

Figma variables are the design source. The DTCG files in `tokens/dtcg` are the build source. Every platform file in `tokens/build` is generated; never edit it by hand.

```
Figma Wardo DS ──(plugin export)──▶ tokens/figma/variables.json
                                        │ npm run tokens:import
                                        ▼
                                  tokens/dtcg/*.tokens.json   (W3C DTCG 2025.10, one file per collection)
                                        │ npm run tokens:build
                                        ▼
  tokens/build/css      wardo-tokens.css        custom properties, mode selectors
  tokens/build/ts       tokens.ts               values, cssVar names, per-mode values
  tokens/build/swift    WardoTokens.swift       SwiftUI (iOS, iPadOS, macOS, visionOS)
  tokens/build/kotlin   WardoTokens.kt          Jetpack Compose
  tokens/build/android  values/, values-night/  XML resources for View-based apps
  tokens/build/flutter  wardo_tokens.dart       Flutter, with a ThemeExtension for color themes
```

## Update tokens after a Figma change

1. In the Wardo DS file, run the development plugin in `tools/figma-variables-export` (Plugins → Development → Import plugin from manifest, then run **Wardo Variables Export**).
2. Download `variables.json` and replace `tokens/figma/variables.json`.
3. Run `npm run tokens`, review the diff and commit.

The plugin uses the Plugin API, so it works on the Figma Professional plan; the Variables REST API needs Enterprise.

## What is included

All 1,569 published variables in 43 collections: color primitives and the 10 color themes, base scale, spacing, padding, radius, typography, opacity, font weight, line height, letter spacing, stroke width, durations, easing, z-index, aspect ratios, sizes, layout, liquid glass, platform values and the component collections (card, tag, accordion, carousel, data table, list row, section header/footer, control size, shape, edge and content). The hidden Apple Watch device reference is excluded.

## Modes

Collections with more than one Figma mode stay switchable on every platform:

| Platform | Default values | Another mode |
| --- | --- | --- |
| CSS | `:root` | `data-wardo-<collection>="<mode>"`, for example `data-wardo-theme="ocean-dark"`, `data-wardo-size="l"`, `data-wardo-shape="chonky"` |
| TypeScript | `tokens` | `modes.colorTokens['ocean-dark']` |
| Swift | `WardoSpacing.md`, `WardoColorTokens.colorBackgroundDefault` | `WardoColorTokensMode.oceanDark.values` |
| Kotlin | `WardoSpacing.md` | `WardoColorTokensMode.OceanDark.values` |
| Flutter | `WardoSpacing.md` | `WardoColorTokensValues.oceanDark` (a `ThemeExtension`) |

A mode block contains every token whose value changes with that collection, including tokens in other collections that alias it (for example the Size mode also changes control radius and Shape tokens). Combining two modes that affect the same token resolves in source order on the web; native code picks one mode per collection.

## Names and units

- CSS names come from the Figma Web code syntax, so Dev Mode shows the same names developers type.
- Native names drop the prefix every token in a collection shares: `layout/spacing/md` becomes `WardoSpacing.md`.
- CSS dimensions are `rem` (16 px base) except stroke widths in `px`. TypeScript and Flutter use px/logical pixels, Swift points, Kotlin `dp` (`sp` for type sizes), Android XML `dp`/`sp`.
- Figma color aliases with their own opacity (for example borders at 65%) are resolved with that opacity.

## Checks

`npm run tokens:check` fails when any generated file is stale and runs `npm run tokens:contrast`, which checks text and non-text contrast pairs in all ten themes. Known failures would be listed in `contrast-baseline.json`; it is currently empty because every pair passes.

## Where the outputs are used

- Web: `scripts/build-tokens.mjs` copies `css/wardo-tokens.css` into `src/styles/tokens.css` and prepends it to `styles.css`. `components.css` uses the spacing, padding, radius and motion tokens instead of literal values.
- Apple: `native/apple/Sources/WardoDesignSystem/Generated/WardoTokens.swift`, plus the generated `ColorTokens.swift` and `ControlTokens.swift`.
- Android: `native/android/src/main/kotlin/com/wardo/designsystem/tokens/WardoTokens.kt`, plus the generated `ColorTokens.kt` and `ControlTokens.kt`.

## Modes in CSS

- Mode selectors match case-insensitively (`data-wardo-size="M"` and `"m"` both work).
- Older markup keeps working: `data-wardo-size="Chonky"`/`"Hero"` select `3XL`/`4XL`, `data-wardo-condition` selects the Shape modes, and `--control-theme-radius` is a deprecated copy of `--control-shape-radius`.
- When one element sets two related collections (size and shape on a button), a combined selector carries the jointly resolved value.
- Limitation: when the two attributes are on different elements (shape on a parent, size on a child), the inner block resolves the other collection at its default mode.

## Still to do

- Native component code still has some literal spacing and type values; moving them onto `WardoTokens` needs native builds in CI (Phase 3).
- Writing code syntax back into Figma is deferred until Figma editing resumes (see AGENTS.md).
