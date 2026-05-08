# Using DS fonts

This guide describes how application teams integrate typography from the design system package.

## Configuration

The `@epo/epods-react-components` package **ships** `@fontsource` and publishes `@font-face` rules so consuming apps get typography and icon fonts from a single install, without a having to add `@fontsource` themselves.

- **`@fontsource/*`** is a **direct dependency of the design system package**. You do **not** add it to your app’s `package.json` unless you intentionally want your own copy.

- **`base-host-no-icon.min.css`** contains **`@font-face` rules**. Fonts are loaded via **`url(...)`** to WOFF2 files under **`node_modules`**. No need for any additional import.

> **Note**: Fonts should be imported ONLY on the host application level

### Fonts provided

The package includes **@fontsource** npm packages for its typography stack.

| Font            | Fontsource package            | Theme     |
| --------------- | ----------------------------- | --------- |
| Source Sans Pro | `@fontsource/source-sans-pro` | neutral   |
| Open Sans       | `@fontsource/open-sans`       | corporate |

Applications **should not** add these packages to their own `package.json` unless they need a separate, explicit dependency. The published CSS references font files under **`node_modules`** via paths such as `~@fontsource/open-sans/...` and `~@fontsource/source-sans-pro/...`, depending on which faces appear in your theme.

**By default, these fonts load through the design system’s published CSS with no extra steps on the application side**. If fonts do not resolve or load correctly (for example with **Vite** or **pnpm**), see **[Troubleshooting: font resolution](#troubleshooting-font-resolution)**.

> **_NOTE:_** Ensure **`css-loader` / `sass-loader`** (webpack) resolve `url()` inside imported CSS - default setups usually should work without issues.

---

If your **host** application **DOES NOT** import the whole `base-host-no-icon.min.css`, you can separately import fontface file:

**neutral**:

```js
import '@epo/epods-react-components/lib/CSS/fontface-neutral.min.css';
```

For corporate fonts need to be imported separately

**corporate**:

```js
import '@epo/epods-react-components/lib/CSS/fontface-corporate.min.css';
```

Fontface for iconography, see details here: **[Iconography](/?path=/story/documentation-technical-solution--ds-iconography)**

## Troubleshooting: font resolution

Use this guidance when typography falls back to system fonts, the build reports missing files, or the browser returns **404** for `.woff2` assets under **`@fontsource`**.

The design system CSS may use a **webpack-style** `url()` prefix for any bundled family, for example:

```css
src: url(~@fontsource/open-sans/files/open-sans-latin-400-normal.woff2) format('woff2');
/* or */
src: url(~@fontsource/source-sans-pro/files/source-sans-pro-latin-400-normal.woff2) format('woff2');
```

The **`~`** means “resolve from `node_modules`. **Vite does not treat `~` like webpack by default.** **pnpm** often does **not** hoist `@fontsource` to the app root, so paths that assume `node_modules/@fontsource` breaks.

### Vite or pnpm

Add a resolve alias so `~@fontsource` points at the real folder:

```js
// vite.config.js
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  resolve: {
    alias: {
      '~@fontsource': path.resolve(__dirname, 'node_modules/@fontsource'),
    },
  },
};
```

If **`node_modules/@fontsource`** is absent (common with **pnpm**), point `'~@fontsource'` at the folder that **actually contains** the fontsource packages — for example `node_modules/@epo/epods-react-components/node_modules/@fontsource`. Locate it once in your tree, then set the alias accordingly (or a narrower alias if only one family is referenced).
