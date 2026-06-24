# EPO Design System: New Icon Font (Experimental) CSS imports guide

> ⚠️ **IMPORTANT!**
>
> This feature is currently in **alpha** (version < 1.0.0) and is considered **unstable**.  
> Breaking changes may occur without notice.  
> Use with caution in production environments.

## Conventions and abbreviations

| Abbreviation | Full name                  | Description                                    |
| ------------ | -------------------------- | ---------------------------------------------- |
| **V2**       | EPO-DS-Custom-Icon-Font-V2 | Legacy stable non-extendable icon font version |
| **V3**       | EPO-DS-Icon-Font-V3        | Experimental new icon font version             |
| **TTF**      | TrueType Font              | Traditional font format                        |
| **WOFF2**    | Web Open Font Format 2     | Compressed web font format                     |

## Host-level configuration

### Host with MFEs running on the mixed DS versions

- For v3: older than 3.4.0, as well as 3.4.0 and newer
- For v4: older than 4.3.0, as well as 4.3.0 and newer

Required imports:

```css
/* Icon Font support for both V2 and V3 versions */

/* V2 */
import "@epo/epods-react-components/lib/CSS/fontface-epoicons.min.css"; /* V2 */

/*
 * V3 is available in formats TTF and WOFF2, add one of them
*/
import "@epo/epods-react-components/lib/CSS/fontface-epoicons-v3-ttf.min.css"; /* TTF */
/* OR */
import "@epo/epods-react-components/lib/CSS/fontface-epoicons-v3-woff2.min.css"; /* WOFF2 */

/* Base Host configuration */
import "@epo/epods-react-components/lib/CSS/base-host-no-icon.min.css";

/* icon CSS rules for V3 for using on the Host level */
import "@epo/epods-react-components/lib/CSS/iconography-v3.min.css";
```

> [!IMPORTANT]
> The stylesheets `fontface-epoicons.min.css` and `fontface-epoicons-full.min.css` are **interchangeable**.  
> The stylesheets `iconography.min.css` and `iconography-full.min.css` are **not interchangeable**. The CSS rules in `iconography.min.css` support only V2 iconography, not V3.


## Microfrontend-level configuration

**MFE import options:**

1. Legacy MFE (DS: for v3, older than 3.4.0 OR for v4, older than 4.3.0)

```css
/* supports V2 only */
import "@epo/epods-react-components/lib/CSS/base-guest.min.css";
```

2. Modern MFE (DS: for v3, 3.4.0 and newer; for v4, 4.3.0 and newer)

```css
import "@epo/epods-react-components/lib/CSS/base-guest-no-icon.min.css";
import "@epo/epods-react-components/lib/CSS/iconography-v3.min.css"; /* V3 only */
```

3. Modern MFE (DS: for v3, 3.4.0 and newer; for v4, 4.3.0 and newer) incorporated in the Host with DS older than 3.4.0 (for v3) OR older than 4.3.0 (for v4)

```css
import "@epo/epods-react-components/lib/CSS/base-guest-no-icon.min.css";
import "@epo/epods-react-components/lib/CSS/iconography-full.min.css"; /* support V2 and V3 icon fonts */
```

## Independent applications

- For v3: 3.4.0 and newer
- For v4: 4.3.0 and newer

Required imports:

```css
/*
 * V3 is available in formats TTF and WOFF2, add one of them
*/
import "@epo/epods-react-components/lib/CSS/fontface-epoicons-v3-ttf.min.css"; /* TTF */
/* OR */
import "@epo/epods-react-components/lib/CSS/fontface-epoicons-v3-woff2.min.css"; /* WOFF2 */

/* Base needed CSS configuration */
import "@epo/epods-react-components/lib/CSS/base-host-no-icon.min.css";

/* icon CSS rules for V3 */
import "@epo/epods-react-components/lib/CSS/iconography-v3.min.css";
```

---

The stylesheets `base-host-no-icon.min.css` and `base-guest-no-icon.min.css` are optimised by excluding icon fonts and icon CSS rules. Now, they offer adaptable configuration based on the desired icon font format solution and backward compatibility with V2/V3 at the MFE level.

For more information about individual CSS stylesheets and Meta files, check the official [design system documentation](https://designsystem.apps.epo.org/resources-and-support/getting-started/developers/css-framework/stylesheet-guide/).
