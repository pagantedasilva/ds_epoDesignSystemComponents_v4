# CategoryLabel

## Design

For the UX design behind the `CategoryLabel` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=11788-782&t=9DrbnHtbsUDc3SI2-0).

## Features

The `CategoryLabel` component is a versatile promotional labeling element that supports three distinct types: regular promotional labels, special promotion labels, and social media platform indicators.

## Props

The `CategoryLabel` component extends all standard HTML span element props. Below are the primary props available for the `CategoryLabel` component:

| Property   | Type                                                          | Default   | Description                                                                                   |
| ---------- | ------------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------- |
| `type`     | `regular`, `special-promo`, `social-media`                    | `regular` | Sets the visual style and behavior of the label.                                              |
| `platform` | `Facebook`, `Instagram`, `LinkedIn`, `TikTok`, `Youtube`, `X` | optional  | Required when `type` is `social-media`. Specifies which social media platform icon to render. |
| `children` | `React.ReactNode`                                             | optional  | Content to display inside the label. Not used when `type` is `social-media`.                  |
| `position` | `left`, `right`                                               | `left`    | Specifies the position of the label. This property is ignored for the `social-media` type.    |

## Usage Examples

### Regular Promotional Label

```tsx
<CategoryLabel type="regular">Label Text</CategoryLabel>
```

### Special Promotion Label

```tsx
<CategoryLabel type="special-promo">Special Promo</CategoryLabel>
```

### Social Media Label

```tsx
<CategoryLabel type="social-media" platform="Instagram" />
```
