# Icons V3 generation (developer notes)

This folder contains the generation pipeline for V3 SVG icon React components.

## What `generate:v3` script in `package.json` do

From `packages/lib-epods-svg-icons/package.json`:

- `generate:v3`
  - Runs:
    1. `node src/Icons-v3/__scripts/generate.mjs`
    2. `node src/Icons-v3/__scripts/gen_tsconfig.v3.mjs`
  - Use this when icon source font or barrel ligatures changed.

## Entry point of V3 generation

Main entry point is:

- `src/Icons-v3/__scripts/generate.mjs`

What it does:

1. Reads SVG font file (`constants.mjs -> FONT_FILE`).
2. Parses glyphs (`helpers.mjs -> parseSvgContent`).
3. Generates all components into `src/Icons-v3/generated/*`.
4. Copies shared files (`SvgIcon.tsx`, `types.ts`) into `generated/`.
5. Builds V3 root barrel file:
   - `src/Icons-v3/generated/index.ts`
6. Rewrites Rollup V3 input barrel:
   - `config-files/rollup.barrel.icons.v3.mjs`
7. Rewrites Storybook V3 data:
   - `packages/lib-epods-react-components/src/Components/Icon/storybook/DataV3.tsx`

Then:

- `gen_tsconfig.v3.mjs` generates `tsconfig.build.v3.gen.json` for V3 build declarations.

## Where to add ligatures for exported React components

Use `src/Icons-v3/__scripts/barrel-manifest.json`.
This file is a JSON array of ligature names.

If you want a specific icon to be available from package root export
(`@epo/epods-svg-icons`), add its ligature to this manifest.

Filtering logic:

- `generate.mjs -> filterBarrelIcons(...)`
- `helpers.mjs -> loadBarrelManifest(...)`

Important:

- All glyphs are still generated as component files in `generated/*`.
- `barrel-manifest.json` controls which ones are included in:
  - root V3 barrel `generated/index.ts`
  - Rollup V3 barrel inputs
  - Storybook `DataV3.tsx`

## Typical workflow for adding new V3 icon exports

1. update SVG font file `__scripts/EPO-DS-Icon-Font-V3.svg` with the one from the iconography release (https://git.epo.org/design-system/icon-library/releases).
2. Update `barrel-manifest.json` with new ligatures.
3. Run:
   - `cd packages/lib-epods-svg-icons && npm run generate:v3`
4. Build:
   - `npm run build-prod`
