How to include to the lib build only the exported components (without the component folders with only d.ts files) and synchronize rollup barrel with `include` field in the tsconfig.
The command

# Corporate Components Build with Rollup and Barrel Generation

## Purpose

Build only specific components from `src/Components`, as listed in `index.ts`, and exclude all others from the final build and `.d.ts` output.

---

## Step 1. Create the `rollup.barrel` File

### `src/Components/index.ts`

List exported components:

```ts
export { Textarea } from './Textarea';
export { Tooltip } from './Tooltip';
// etc.
```

### Script: `populateRollupBarrel.mjs`

This script:

1. Reads `src/Components/index.ts`
2. Extracts paths of exported components
3. Adds them to `rollup.barrel.mjs` as an array of paths to each component's `index.tsx`
4. Prevents duplication of paths

```bash
node generateRollupBarrel.mjs
```

---

## 💠 Step 2. Generate TypeScript Configuration

Based on the `rollup.barrel.input`, a separate script `scripts/generateTsconfig.mjs` generates a minimal and scoped `tsconfig.build.json`:

```js
import { barrel } from './rollup.barrel.mjs';

export default {
  extends: '../../tsconfig.json',
  // ...
  include: barrel.input,
  exclude: ['src/**/storybook', 'src/**/__test__', 'src/Pages', 'node_modules'],
};
```

> `include` only lists desired components — this prevents generation of `d.ts` files and folders for unwanted files.

---

## Step 3. Configure `rollup.config.js`

In `rollup.config.js`, use the generated barrel input and TypeScript config:

```js
import { barrel } from './rollup.barrel.mjs';

typescript({
  tsconfig: './tsconfig.build.json',
}),

export default [
  {
    input: barrel.input,
    // ... other options
  },
  // ... other configs
];
```

---

## Result

- Only listed components will be included in the `lib/` folder
- Unlisted components will **not be built** and will **not have `.d.ts` files** generated
- Centralized build control via `Components/index.tsx`

---

## Automation

Add to `package.json`:

```json
{
  "scripts": {
    "prepare:barrel": "node scripts/generateRollupBarrel.mjs",
    "build-prod": "npm run prepare:barrel && node scripts/generateTsconfig.mjs && rollup -c config-files/rollup.config.js"
  }
}
```

Now `npm run build-prod` is automatically generate the barrel and build only the selected components.

---
