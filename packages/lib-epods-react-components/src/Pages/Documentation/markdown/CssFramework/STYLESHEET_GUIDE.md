# CSS framework documentation

Welcome to the CSS framework documentation for the `@epo/epods-react-components` library. This guide provides an overview of the various CSS stylesheets available, explains how to import them into your project, and details the purpose of each file. By selectively importing only the necessary stylesheets, you can optimize your project's performance and maintain a consistent design system.

---

## How to import

Use the following syntax in your project to import any of the CSS files:

```jsx
import '@epo/epods-react-components/lib/CSS/FILE_NAME';
```

---

## Individual stylesheet descriptions

Below are detailed descriptions for the primary stylesheets in the library.

---

### reset.min.css
- Description: Sets the default size for rems and normalizes browser styling to ensure a consistent look across all browsers.
- Usage: Import first to clear browser defaults.
- Host: ✔
- Guest: ✔
- Import:

  ```jsx
  import '@epo/epods-react-components/lib/CSS/reset.min.css';
  ```

---

### color-palette.min.css
- Description: Creates CSS variables for the color palette, essential for theming.
- Usage: Import to define and use consistent color variables.
- Host: ✔
- Guest: (Not applicable)
- Defines CSS variables: ✔
- Import: 

  ```jsx
  import '@epo/epods-react-components/lib/CSS/color-palette.min.css';
  ```

---

### sizing.min.css
- Description: Generates CSS variables for margins, padding, font definitions, and more.
- Usage: Use to standardize spacing and sizing across components.
- Host: ✔
- Guest: (Not applicable)
- Defines CSS variables: ✔
- Import: 

  ```jsx
  import '@epo/epods-react-components/lib/CSS/sizing.min.css';
  ```

---

### theme-light.min.css
- Description: Sets up CSS variables used for styling components in a light theme.
- Usage: Import along with `color-palette` and `sizing` for the default look.
- Host: ✔
- Guest: (See Special Stylesheets)
- Dependency: • Colour palette, • Sizing
- Necessary: ✔
- Defines CSS variables: ✔
- Import: 

  ```jsx
  import '@epo/epods-react-components/lib/CSS/theme-light.min.css';
  ```

---

### theme-dark.min.css
- Description: Redefines CSS variables for a dark theme by wrapping the layout with the `.dark` class.
- Usage: Use when a dark mode is required.
- Host: ✔
- Guest: (See Special Stylesheets)
- Dependency: • Colour palette, • Sizing
- Necessary: ✔
- Defines CSS variables: ✔
- Import: 

  ```jsx
  import '@epo/epods-react-components/lib/CSS/theme-dark.min.css';
  ```

---

### fontface-neutral.min.css
- Description: Defines the `@font-face` rule for Source Sans Pro. For corporate or external projects, you can alternatively use `fontface-corporate.min.css` to include Open Sans.
- Usage: Import for consistent typography across the project.
- Host: ✔
- Guest: (Not applicable)
- Necessary: ✔
- Defines CSS variables: ✔
- Import: 

  ```jsx
  import '@epo/epods-react-components/lib/CSS/fontface-neutral.min.css';
  ```

---

### fontface-epoicons.min.css
- Description: Defines the `@font-face` rule for the essential icons used internally by components.
- Usage: Required for correct icon font rendering.
- Host: ✔
- Guest: (Not applicable)
- Necessary: ✔
- Import: 

  ```jsx
  import '@epo/epods-react-components/lib/CSS/fontface-epoicons.min.css';
  ```

---

### typography.min.css
- Description: Sets the `font-family` CSS rule for the selected `@font-face`. (Swap in different fontfaces using the corresponding `fontface-x.min.css` file.)
- Usage: Ensures typography consistency.
- Host: ✔
- Guest: ✔
- Dependency: • Fontface-neutral
- Necessary: ✔
- Import: 

  ```jsx
  import '@epo/epods-react-components/lib/CSS/typography.min.css';
  ```

---

### iconography.min.css
- Description: Defines the essential icons used internally by components. (For additional icons, see the components icon set.)
- Usage: Import to include icon assets.
- Host: ✔
- Guest: ✔
- Dependency: • Fontface for icons
- Necessary: ✔
- Import: 

  ```jsx
  import '@epo/epods-react-components/lib/CSS/iconography.min.css';
  ```

---

### components.min.css
- Description: Creates CSS variables for BaseUI components and defines CSS rules for both BaseUI and PrimeReact-based components. You can also import individual parts as `components-baseui.min.css` or `components-primereact.min.css`.
- Usage: Import to style components consistently.
- Host: ✔
- Guest: ✔
- Dependency: • Colour palette, • Sizing, • Iconography, • Typography
- Necessary: ✔
- Import: 

  ```jsx
  import '@epo/epods-react-components/lib/CSS/components.min.css';
  ```

---

### grid.min.css
- Description: Provides rules for the CSS-flex system, enabling the creation of responsive grids and layouts.
- Usage: Ideal for building robust page structures.
- Host: ✔
- Guest: ✔
- Import: 

  ```jsx
  import '@epo/epods-react-components/lib/CSS/grid.min.css';
  ```

---

### utilities.min.css
- Description: Offers a set of utility classes for color, border, spacing, sizing, flex, and typography.
- Usage: Use these helper classes for quick, ad-hoc styling adjustments.
- Host: ✔
- Guest: ✔
- Import: 

  ```jsx
  import '@epo/epods-react-components/lib/CSS/utilities.min.css';
  ```

---

## Special stylesheets

### Micro front end

> One of the most important aspects of web components is encapsulation. This comes with technical problems that are minimized by the design system. We present examples of how to properly use the library inside a host project with multiple guest MFEs that contain web components.

In some projects, not all guest applications use the same version of the design system library as the host. To remain consistent, stylesheets are generated under a different scope. Instead of being scoped to the `:root`, they are scoped to a specific CSS class that matches the major version of the design system library (e.g. `.epods-3x`).

Wrap the micro front end root app with a `<div>` element and add the className with the version that those CSS stylesheets use (e.g. `.epods-3x` and `.epods-4x`).

| Stylesheet              | Description                                                                                                          | Host | Guest | Dependency                         | Necessary | Defines CSS variables |
|-------------------------|----------------------------------------------------------------------------------------------------------------------|:----:|:-----:|-------------------------------------|:---------:|-----------------------|
| theme-light-mfe.min.css | Creates CSS variables used for styling components.                                                                   |      | ✔     | • Colour palette<br>• Sizing        | ✔         | ✔                     |
| theme-dark-mfe.min.css  | Redefines CSS variables used for styling components. Wraps the layout with the `.dark` class.                        |      | ✔     | • Colour palette<br>• Sizing        | ✔         | ✔                     |

---

### Meta stylesheets

To simplify the inclusion of mandatory CSS imports, the design library provides meta stylesheets. These files aggregate all required styles so you don’t need to import each one individually. Depending on your application’s context, choose one of the following:

#### For host applications: `base-host.min.css`

This meta stylesheet is intended for host applications. It imports core styles needed for consistent theming and foundational UI elements, including color palettes, fonts, resets, and typography.

Import example:

```jsx
import '@epo/epods-react-components/lib/CSS/base-host.min.css';
```

The following stylesheets are included:

```jsx
import '@epo/epods-react-components/lib/CSS/color-palette.min.css';
import '@epo/epods-react-components/lib/CSS/fontface-neutral.min.css';
import '@epo/epods-react-components/lib/CSS/fontface-epoicons.min.css';
import '@epo/epods-react-components/lib/CSS/reset.min.css';
import '@epo/epods-react-components/lib/CSS/sizing.min.css';
import '@epo/epods-react-components/lib/CSS/theme-light.min.css';
import '@epo/epods-react-components/lib/CSS/typography.min.css';
import '@epo/epods-react-components/lib/CSS/components.min.css';
import '@epo/epods-react-components/lib/CSS/iconography.min.css';
import '@epo/epods-react-components/lib/CSS/grid.min.css';
import '@epo/epods-react-components/lib/CSS/utilities.min.css';
```

---

#### For guest applications: `base-guest.min.css`

This meta stylesheet is optimized for guest or microfrontend applications. It includes essential resets, theming, typography, and additional utilities such as grid layouts and component-specific styles.

Import example:

```jsx
import '@epo/epods-react-components/lib/CSS/base-guest.min.css';
```

The following stylesheets are included:

```jsx
import '@epo/epods-react-components/lib/CSS/reset.min.css';
import '@epo/epods-react-components/lib/CSS/theme-light-mfe.min.css';
import '@epo/epods-react-components/lib/CSS/typography.min.css';
import '@epo/epods-react-components/lib/CSS/components.min.css';
import '@epo/epods-react-components/lib/CSS/iconography.min.css';
import '@epo/epods-react-components/lib/CSS/grid.min.css';
import '@epo/epods-react-components/lib/CSS/utilities.min.css';
```

---

For most use cases, following the standard setup above will be enough to get started. However, if you need finer control over your imports or are looking for advanced customizations, expand the section below for a more detailed breakdown of available styles, dependencies, and usage notes.

<details>
  <summary><strong>Click to expand: Advanced Section</strong></summary>

  ## Advanced section

  Below are two comprehensive tables. The first covers all primary and additional stylesheets; the second covers all utility stylesheets. Each table includes an **Import** column for quick reference.

  ### Primary & additional stylesheets table

  | Stylesheet                        | Description                                                                                                                                                                      | Host | Guest | Dependency                                                         | Necessary | Defines CSS variables | Import                                                                    |
  |----------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:----:|:-----:|---------------------------------------------------------------------|:---------:|:----------------------:|----------------------------------------------------------------------------|
  | **reset.min.css**                | Sets the default size for rems and makes sure all browsers look as similar as possible.                                                                                          | ✔    | ✔     |                                                                     | ✔         |                      | `import '@epo/epods-react-components/lib/CSS/reset.min.css';`            |
  | **color-palette.min.css**        | Creates CSS variables for the colour palette. Used for theming.                                                                                                                   | ✔    |       |                                                                     | ✔         | ✔                    | `import '@epo/epods-react-components/lib/CSS/color-palette.min.css';`    |
  | **sizing.min.css**               | Creates CSS variables for margins, padding, font definitions and more.                                                                                                            | ✔    |       |                                                                     | ✔         | ✔                    | `import '@epo/epods-react-components/lib/CSS/sizing.min.css';`          |
  | **theme-light.min.css**          | Creates CSS variables used for styling components.                                                                                                                               | ✔    |       | • Colour palette<br>• Sizing                                        | ✔         | ✔                    | `import '@epo/epods-react-components/lib/CSS/theme-light.min.css';`      |
  | **theme-dark.min.css**           | Redefines CSS variables used for styling components. Wraps the layout with the `.dark` class.                                                                                    | ✔    |       | • Colour palette<br>• Sizing                                        | ✔         | ✔                    | `import '@epo/epods-react-components/lib/CSS/theme-dark.min.css';`       |
  | **fontface-epoicons.min.css**    | Defines the `font-face` CSS rule for EPO icons.                                                                                                                                   | ✔    |       |                                                                     | ✔         |                      | `import '@epo/epods-react-components/lib/CSS/fontface-epoicons.min.css';`|
  | **typography.min.css**           | Defines the font-family CSS rule for the selected `font-face`. These can be selected in **fontface-x.min.css** files.                                                            | ✔    | ✔     | • Fontface-nautral                                                  | ✔         |                      | `import '@epo/epods-react-components/lib/CSS/typography.min.css';`       |
  | **iconography.min.css**          | Defines the essential icons used internally by components. The rest of the icons are defined as components.                                                                       | ✔    | ✔     | • Fontface for icons                                                | ✔         |                      | `import '@epo/epods-react-components/lib/CSS/iconography.min.css';`      |
  | **components.min.css**           | Defines CSS variables for BaseUI/PrimeReact-based components. They can also be imported separately as **components-baseui.min.css** or **components-primereact.min.css**.         | ✔    | ✔     | • Colour palette<br>• Sizing<br>• Iconography<br>• Typography       | ✔         |                      | `import '@epo/epods-react-components/lib/CSS/components.min.css';`       |
  | **grid.min.css**                 | Defines rules for the CSS-flex system (creates grids and layouts).                                                                                                               | ✔    | ✔     |                                                                     |           |                      | `import '@epo/epods-react-components/lib/CSS/grid.min.css';`             |
  | **utilities.min.css**            | Defines CSS rules for color, border, spacing, size, flex, and typography.                                                                                                         | ✔    | ✔     |                                                                     |           |                      | `import '@epo/epods-react-components/lib/CSS/utilities.min.css';`        |
  | **reboot.min.css**               | Provides an alternative reset with additional normalization features.                                                                                                            | ✔    | ✔     |                                                                     | ✔         |                      | `import '@epo/epods-react-components/lib/CSS/reboot.min.css';`           |
  | **components-baseui.min.css**    | Styles specific to BaseUI-based components.                                                                                                                                       | ✔    | ✔     |                                                                     |           |                      | `import '@epo/epods-react-components/lib/CSS/components-baseui.min.css';`|
  | **components-primereact.min.css**| Styles specific to PrimeReact-based components.                                                                                                                                   | ✔    | ✔     |                                                                     |           |                      | `import '@epo/epods-react-components/lib/CSS/components-primereact.min.css';`|
  | **fontface-neutral.min.css**     | Defines the `font-face` CSS rule for Source Sans Pro. For corporate or external projects, you can alternatively use, **fontface-corporate.min.css** to include Open Sans.                                               | ✔    |       |                                                                     | ✔         | ✔                    | `import '@epo/epods-react-components/lib/CSS/fontface-neutral.min.css';` |
  | **fontface-neutral-b64.min.css** | Defines the `font-face` CSS rule for Source Sans Pro in base64 format.                                                                                                            | ✔    |       |                                                                     |           | ✔                    | `import '@epo/epods-react-components/lib/CSS/fontface-neutral-b64.min.css';`|
  | **fontface-corporate.min.css**   | Defines the `font-face` CSS rule for Open Sans.                                                                                                                                   | ✔    |       |                                                                     |           | ✔                    | `import '@epo/epods-react-components/lib/CSS/fontface-corporate.min.css';`|
  | **drupal-doc.min.css**           | Provides styling adjustments for Drupal-based projects.                                                                                                                           | ✔    | ✔     |                                                                     |           |                      | `import '@epo/epods-react-components/lib/CSS/drupal-doc.min.css';`        |

  ### Utility stylesheets table

  All of these are subsets of `utilities.min.css`, allowing you to import only what you need. The table below provides a quick overview; **import paths** are included in the last column.

  | Stylesheet                   | Description                                              | Host | Guest | Import                                                                                 |
  |-----------------------------|----------------------------------------------------------|:----:|:-----:|----------------------------------------------------------------------------------------|
  | **utilities-responsive.min.css** | Provides utility classes for responsive breakpoints     | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/utilities-responsive.min.css';`           |
  | **util-text.min.css**       | Defines text-related utility classes                     | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-text.min.css';`                      |
  | **util-spacing.min.css**    | Provides margin, padding, and gap utilities             | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-spacing.min.css';`                   |
  | **util-sizing.min.css**     | Defines width and height utilities                      | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-sizing.min.css';`                    |
  | **util-display.min.css**    | Display utilities for visibility and rendering control  | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-display.min.css';`                   |
  | **util-position.min.css**   | Defines positioning utilities                           | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-position.min.css';`                  |
  | **util-align.min.css**      | Alignment utilities for layouts                         | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-align.min.css';`                     |
  | **util-border.min.css**     | Defines utilities for border styles                     | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-border.min.css';`                    |
  | **util-background.min.css** | Provides background styling utilities                   | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-background.min.css';`                |
  | **util-shadow.min.css**     | Defines shadow effects and depth utilities              | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-shadow.min.css';`                    |
  | **util-margin.min.css**     | Provides margin spacing utilities                       | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-margin.min.css';`                    |
  | **util-padding.min.css**    | Provides padding spacing utilities                      | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-padding.min.css';`                   |
  | **util-flex.min.css**       | Defines flexbox utilities                               | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-flex.min.css';`                      |
  | **util-overflow.min.css**   | Provides overflow handling utilities                    | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-overflow.min.css';`                  |
  | **util-other.min.css**      | Miscellaneous utility classes                           | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-other.min.css';`                     |
  | **util-grid.min.css**       | Provides CSS grid utilities                             | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-grid.min.css';`                      |
  | **util-print.min.css**      | Provides print-specific styles                          | ✔    | ✔     | `import '@epo/epods-react-components/lib/CSS/util-print.min.css';`                     |

  Note:
  All these utility stylesheets are subsets of the main `utilities.min.css`, offering a more granular approach to importing only what is necessary.

</details>

## Conclusion

By selectively importing the stylesheets that suit your project’s needs—whether you need just a reset or want full theming and comprehensive utility classes—you’ll keep your bundle size lean while maintaining a consistent design system across your application.
