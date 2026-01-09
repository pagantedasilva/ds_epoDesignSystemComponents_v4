# Carousel

## Design

For the UX design behind the `Carousel` component, please refer to the appropriate Figma file.
([Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=59-17183&p=f&t=qVoyYqXwWwvQSLHQ-0))

## Features

The `Carousel` component is a React wrapper for PrimeReact Carousel with enhanced functionality, including support for inverted themes, responsive breakpoints, and customizable navigation controls. It provides a flexible way to display multiple items in a horizontal scrollable layout.

## Props

Below are the primary props available for the `Carousel` component:

| Property            | Type                             | Default   | Description                                                                                     |
| ------------------- | -------------------------------- | --------- | ----------------------------------------------------------------------------------------------- |
| `value`             | `any[]`                          | required  | Array of items to display in the carousel.                                                      |
| `itemTemplate`      | `(item: any) => React.ReactNode` | required  | Template function to render each carousel item.                                                 |
| `type`              | `default`, `inverted`            | `default` | Sets the visual theme of the carousel. Use `inverted` for dark backgrounds.                     |
| `showNavigators`    | `boolean`                        | `true`    | Controls visibility of navigation arrows.                                                       |
| `showIndicators`    | `boolean`                        | `true`    | Controls visibility of dot indicators at the bottom.                                            |
| `circular`          | `boolean`                        | optional  | Enables infinite loop scrolling through carousel items.                                         |
| `page`              | `number`                         | optional  | Active page index for controlled mode.                                                          |
| `onPageChange`      | `(e: { page: number }) => void`  | optional  | Callback function fired when the active page changes.                                           |
| `numVisible`        | `number`                         | optional  | Number of items currently visible at once. By default 1                                         |
| `numScroll`         | `number`                         | optional  | Number of items to scroll at once. By default 1                                                 |
| `responsiveOptions` | `ResponsiveOption[]`             | optional  | Array of responsive configurations for different breakpoints (see ResponsiveOption type below). |
| `className`         | `string`                         | optional  | Additional CSS class names for custom styling.                                                  |

### ResponsiveOption Type

| Property     | Type     | Description                                   |
| ------------ | -------- | --------------------------------------------- |
| `breakpoint` | `string` | Maximum viewport width (e.g., `"1024px"`).    |
| `numVisible` | `number` | Number of visible items at this breakpoint.   |
| `numScroll`  | `number` | Number of items to scroll at this breakpoint. |

## Usage

```tsx
import { Carousel } from '@epo/epods-react-components-corporate/lib/Components/Carousel';

const items = [1, 2, 3, 4, 5];

const itemTemplate = (item) => {
  return (
    <div className="p-4">
      <h3>Item {item}</h3>
    </div>
  );
};

function App() {
  return (
    <Carousel
      value={items}
      itemTemplate={itemTemplate}
      responsiveOptions={[
        {
          breakpoint: '1024px',
          numVisible: 3,
          numScroll: 3,
        },
        {
          breakpoint: '768px',
          numVisible: 1,
          numScroll: 1,
        },
      ]}
    />
  );
}
```
