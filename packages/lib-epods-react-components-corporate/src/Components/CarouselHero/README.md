# CarouselHero

> [!WARNING]

**Peer dependency**: install `motion` (`pnpm add motion@^12`) in your app for this component to work correctly. Supported version range: `^11 || ^12`.

## Design

For the UX design behind the `CarouselHero` component, please refer to the appropriate Figma file.
([Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=13682-18641&m=dev))

## Overview

The `CarouselHero` component is a feature-rich carousel implementation. It's specifically designed for hero sections and includes advanced features such as automatic cardshow playback, custom navigation controls, and an integrated navigator with pause/play functionality.

## Features

- **Autoplay Functionality**: Automatic card progression with configurable intervals
- **Pause/Play Control**: Users can pause and resume autoplay
- **Custom Navigation**: Previous/Next buttons for navigation
- **Navigator Tabs**: Visual indicator showing all cards with click-to-navigate
- **Circular Scrolling**: Infinite loop through carousel cards
- **Responsive Design**: Navigation buttons hide on smaller screens (< 991px)
- **Controlled State**: Fully controlled component with internal state management

## Architecture

The `CarouselHero` component consists of three main subcomponents:

1. **CarouselHeroBase**: The base active card representation managed with animation (cross-fade) by frame motion
2. **CarouselHeroNavigator**: Displays clickable tabs for each card and pause/play controls
3. **CarouselHeroNavButton**: Previous/Next navigation buttons positioned on the sides (hidden in narrowed resolutions)

Additionally: manages the autoplay feature within `useAutoplay` hook

## Props

Below are the primary props available for the `CarouselHero` component:

| Property            | Type             | Default    | Required | Description                                                                              |
| ------------------- | ---------------- | ---------- | -------- | ---------------------------------------------------------------------------------------- |
| `cards`             | `CarouselCard[]` | `[]`       | Yes      | Array of carousel cards with id, label, and render function.                             |
| `type`              | `string`         | `inverted` | No       | Visual style for the carousel. Can be `default` or `inverted`.                           |
| `autoplayInterval`  | `number`         | `5000`     | No       | Time in `milliseconds` between automatic card transitions. Set to 0 to disable autoplay. |
| `animationDuration` | `number`         | `1`        | No       | Time in `seconds` for crossfade transitions                                              |

### CarouselCard Type

Each item in the `cards` array must conform to the following structure:

| Property | Type                    | Description                                                |
| -------- | ----------------------- | ---------------------------------------------------------- |
| `id`     | `number`, `string`      | Unique identifier for the carousel item.                   |
| `label`  | `string`                | Text label displayed in the CarouselHeroNavigator.         |
| `src`    | `() => React.ReactNode` | Function that returns the React component (JSX) to render. |

Note: The `id` property is very important for the motion animation to be done successfully.

## Usage

### HeroCard pattern

`CarouselHero` card content is typically built with **`HeroCardPattern`** — a Storybook pattern composed from `Card`, media, overlay copy, and CTA links. It is not published in the package barrel. Copy into your application from:

`src/Components/Card/storybook/patterns/HeroCard`

(`HeroCardPattern.tsx`, `types.ts`, and `index.ts`)

See Storybook **Information/Card/Variants** → **HeroCard** for the standalone pattern. Use a small `renderHeroCard` helper so each carousel `src` callback stays data-driven.

### Basic Example

```tsx
import { CarouselHero } from '@epods-react-components-corporate/lib/Components/CarouselHero';
// HeroCardPattern and HeroCardProps — copy from:
// src/Components/Card/storybook/patterns/HeroCard

type HeroCardMockDataItem = HeroCardProps & { id: number; label: string };

const renderHeroCard = (props: HeroCardProps) => <HeroCardPattern {...props} />;

const heroCardData: HeroCardMockDataItem[] = [
  {
    id: 1,
    label: 'We have only just begun',
    imageSrc: 'https://picsum.photos/1376/551/',
    imageAlt: 'Image 1',
    headline: 'We have only just begun',
    description:
      'Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Curabitur blandit tempus porttitor.',
    ctas: [
      { label: 'Read more', link: 'https://example.com/article-1', theme: 'primary' },
      { label: 'Learn more', link: 'https://example.com/article-1#more', theme: 'tertiary' },
    ],
  },
  {
    id: 2,
    label: 'Committed to excellence',
    imageSrc: 'https://picsum.photos/1376/552/',
    imageAlt: 'Image 2',
    headline: 'Committed to excellence',
    description: 'Curabitur blandit tempus porttitor. Integer posuere erat a ante venenatis.',
    ctas: [
      { label: 'Read more', link: 'https://example.com/article-2', theme: 'primary' },
      { label: 'Learn more', link: 'https://example.com/article-2#more', theme: 'tertiary' },
    ],
  },
];

const cards = heroCardData.map((card) => ({
  id: card.id,
  label: card.label,
  src: () => renderHeroCard(card),
}));

function HeroSection() {
  return <CarouselHero cards={cards} type="inverted" autoplayInterval={6000} />;
}
```

## Behavior

### Autoplay

- Autoplay starts automatically when the component mounts
- Cards advance every `autoplayInterval` milliseconds (default: 5000 ms)
- User interactions (clicking navigation buttons or navigator tabs) pause autoplay
- Users can manually resume autoplay using the pause/play button in the navigator

### Navigation

The component provides multiple navigation methods:

1. **Previous/Next Buttons**: Large circular buttons on the left and right (hidden in narrowed resolutions)
2. **Navigator Tabs**: Clickable labels at the bottom showing all cards
3. **Autoplay**: Automatic progression when not paused

All navigation methods update the `isPaused` state to prevent conflicting with autoplay.

### Responsive Behavior

- **Desktop (> 991px)**: Shows previous/next navigation buttons on the sides
- **Mobile (≤ 991px)**: Hides navigation buttons, only navigator tabs remain visible
- Navigator tabs adapt their width responsively (see the `<CarouselHeroNavigator/>` component for details)

## State Management

The component maintains two primary state values:

- `activeCard`: Current card index (0-based). Key sync value between `<CarouselHeroBase/>` and `<CarouselHeroNavigator/>`
- `isPaused`: Whether autoplay is paused **manually** by the user

State updates are handled through callbacks that ensure:

- Circular index calculation for looping
- Autoplay pause on user interaction hover interaction with all elements but not autoplay button
- Synchronized updates between navigation methods

There are 2 kinds of interaction within component:

1. Keyboard focus / mouse hover - does not affect autoplay state.
2. User manual interaction (clicking buttons, tabs, autoplay button).

Functional ([diagram](https://epocloud-my.sharepoint.com/:u:/g/personal/hkosolap_external_epo_org/IQBAMW6mj5kiS46KbceDXHjvAXILDAJhXG6L1eFyUPbRCMg?e=bB50rb)) overview

## Accessibility

The component is accessible, following the WAI-ARIA design pattern.
(see [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/))

Tab focus order: Nav buttons -> CarouselHeroBase card button -> CarouselHeroNavigator active tab -> Autoplay button

## Notes

- The component is fully controlled internally - (no need to manage `activeCard` state)
- The `src` function in `CarouselCard` allows for lazy rendering of card content
- Navigation button positioning uses absolute positioning within a relative container
- The navigator is positioned absolutely at the bottom center of the carousel
