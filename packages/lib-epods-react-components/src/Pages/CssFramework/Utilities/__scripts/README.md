# parse_css_utilities.ts

Parses minified `util-<NAME>.min.css` files from `lib/CSS/` and generates TypeScript files in `utility_db/`.

## Run

```bash
cd packages/lib-epods-react-components
npm run build-prod
npm run build-utility-db
```

## What it does

1. Reads each `lib/CSS/util-<NAME>.min.css`
2. Generates `utility_db/<NAME>.ts` - default-exports an array of `{ label, definition, group }`
3. Generates `utility_db/index.ts` - re-exports all groups + combined `allCssClasses` array

## Config contains

- **`EXCLUDED_GROUPS`** — groups (`lib/CSS/util-<NAME>.min.css` files) excluded from `index.ts` (files are still generated). Currently: `grid`.
