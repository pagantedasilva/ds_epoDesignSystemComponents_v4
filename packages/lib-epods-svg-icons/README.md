# @epo/epods-svg-icons

React SVG icon components for the EPO Design System. Contains two icon sets built from different font sources.

See the available icons in the [Storybook](https://designsystem.apps.epo.org/storybook/neutral/4/?path=/story/basics-iconography-icons--example).

## 1. Icon Font V3 (EPO-DS-Icon-Font-V3)

Available only new icons starting from [v0.1.0](https://git.epo.org/design-system/icon-library/releases?page=1)

> ⚠️ **IMPORTANT!**
>
> This feature is currently in **alpha** (version < 1.0.0) and is considered **unstable**.  
> Breaking changes may occur without notice.  
> Use with caution in production environments.

V3 icons are exported from the package root as ESM. Tree-shaking is fully supported.

```tsx
import { AiStars, Stamp } from '@epo/epods-svg-icons';
import type { IconComponentProps } from '@epo/epods-svg-icons';
```

```tsx
<AiStars size="medium" color="success" />
```

### Main props

| Prop          | Type                       | Default          |
| ------------- | -------------------------- | ---------------- |
| `size`        | `SvgIconSize \| string`    | `'small'`        |
| `color`       | `'currentColor' \| string` | `'currentColor'` |
| `viewBox`     | `string`                   | `'0 0 512 512'`  |
| `titleAccess` | `string`                   | --               |
| `className`   | `string`                   | --               |

Preset color tokens: `'success'`, `'error'`, `'warning'`, `'info'`.

---

## 2. Legacy Icon Font V2 (EPO-DS-Custom-Icon-Font-V2)

V2 icons are available via deep imports only:

```tsx
import { Abstract } from '@epo/epods-svg-icons/lib/Icons/Abstract';
import { Home } from '@epo/epods-svg-icons/lib/Icons/Home';
```

```tsx
<Abstract fontSize="medium" />
```
