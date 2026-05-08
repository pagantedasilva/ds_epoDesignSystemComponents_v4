# PrimeReact - Customization

In DS we use `primereact-sass-theme`- the official SASS theme source for PrimeReact. It provides the theme structure (component selectors and the SCSS variables), so the look can be customized by defining variable values instead of maintaining theme CSS.

Follow this instruction how to override or extend PrimeReact styles, so changes stay in one place and the theme stays maintainable.

---

## How to customize

### 1. First: use variables

**Before adding or changing any CSS for a PrimeReact component, try variables.**

- Go to **theme/\_variables.scss**.
- Check whether the look you want can be achieved by mapping a design token to the variable theme-base already uses (e.g. `$primaryColor`, `$buttonBg`, `$inputBorder`, `$borderRadius`).
- Prefer DS CSS variables: `$primaryColor: var(--epods-primary-bg-color);` and similar.
- If the variable exists and you only need a different value, **do not add new rules** — update the mapping in \_variables.scss. That way all components using that variable stay consistent.

---

### 2. When variables aren’t enough: use extensions

Use **theme/extensions/** only when:

- Theme-base **does not style** the class or selector (e.g. `.p-message-wrapper` on FileUpload), or
- There is **no variable** for that property and you need to override or add a rule.

**Rules for extensions:**

- **Add only the extra or overriding rules** for that class. Do not repeat the full component block (e.g. the whole `.p-button { ... }`).
- **Use DS CSS variables** (`var(--epods-*)`) or **theme variables** from \_variables.scss (e.g. `$primaryColor`) so values stay consistent with the rest of the theme.
- **One file per component** (e.g. `extensions/_fileupload.scss`, `extensions/_carousel.scss`).
- Register new extension files in **theme/\_extensions.scss** with `@import 'extensions/{componentname}';`.

## Folder Structure

```
primereact/                ← PrimeReact theme
├── theme-base/            ← READ-ONLY (structure only)
└── theme/
    ├── _variables.scss    ← EDIT: map DS tokens → PrimeReact vars
    ├── _extensions.scss   ← EDIT: entry that @import extension files
    ├── theme.scss         ← EDIT: build entry (variables → base → extensions)
    └── extensions/        ← EDIT: one file per component override
        ├── _fileupload.scss
        └── ...
```

### 1. Theme-base (READ-ONLY)

This folder contains the PrimeReact theme structure (component styles).
Comes from [primereact-sass-theme](https://github.com/primefaces/primereact-sass-theme).
It is **read-only**.

- **Role:** Component structure (selectors and which variables they use).
- **Do not edit.** No design values, no new selectors, no bug fixes inside these files. Customization belongs in **theme/\_variables.scss** and **theme/extensions/**.
- **Updates:** replace this folder from [primereact-sass-theme](https://github.com/primefaces/primereact-sass-theme/theme-base). Then adjust variables or extensions if variable names changed.

If you need a style that theme-base doesn’t provide, add it in **theme/extensions/** in the proper component file.

### 2. Theme

This folder contains PrimeReact customization layer. It lives next to theme-base and contains:

- Theme variables (`theme/_variables.scss`)

  - **Role:** Maps design tokens to the variable names that theme-base expects (e.g. `$primaryColor`, `$buttonBg`).
  - **Edit:** Add or change mappings, e.g. `$primaryColor: var(--epods--color-bg-primary)`. Only references to tokens/variables.
  - **Do not:** Put raw hex codes, spacing values, or new design decisions here. All values should come from tokens/variables.

- Theme extensions (`theme/extensions/`)

  - **Role:** Overrides and extra styles for things theme-base doesn’t style or doesn’t expose via variables (e.g. `.p-message-wrapper` on FileUpload).
  - **Edit:** One file per component (e.g. `_fileupload.scss`, `_carousel.scss`).
  - **Do not:** Duplicate full component CSS. Only add what’s missing or override specific selectors. Don’t use hardcoded colors or spacing if possible; use variables.

- Theme entry (`theme/theme.scss`)
  - **Role:** Build entry: loads variables, then theme-base, then extensions. Produces one `theme.css`.
  - **Edit:** Only when adding or removing an extension file. Don’t put design values or new rules here.
