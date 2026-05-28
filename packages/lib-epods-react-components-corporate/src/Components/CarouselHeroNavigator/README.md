# Navigator

## Design

For the UX design behind the `Navigator` component, please refer to the CarouselHero Figma file.
([Figma](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=13767-4730&m=dev))

## Features

The `Navigator` component is used to render a tabbed navigation bar for the `CarouselHero`. It maps a list of cards as clickable tabs and optionally displays an autoplay toggle button. Each tab can display text or rich React node content. The component is designed for use as a child of `CarouselHero` but can be used standalone when full control over the active state is needed.

## Props

| Property        | Type                        | Default | Description                                                                                                 |
| --------------- | --------------------------- | ------- | ----------------------------------------------------------------------------------------------------------- |
| `navigatorTabs` | `NavigatorTab[]`            | —       | Array of tab cards to render in the navigator. Each item requires a unique `id` and a `content` to display. |
| `activeTab`     | `number`                    | —       | Zero-based index of the currently active tab.                                                               |
| `onTabClick`    | `(index: number) => void`   | —       | Callback fired when a tab is clicked. Receives the zero-based index of the clicked tab.                     |
| `togglePause`   | `() => void`                | —       | Callback to toggle the autoplay pause state. If not provided, the autoplay button is not rendered.          |
| `pauseActive`   | `boolean`                   | `false` | Whether autoplay is currently paused. Controls the icon shown in the autoplay button.                       |
| `...rest`       | `HTMLDivElement` attributes | —       | All standard div attributes are forwarded to the root element.                                              |

### NavigatorTab props

| Property  | Type               | Description                              |
| --------- | ------------------ | ---------------------------------------- |
| `id`      | `string \| number` | Unique identifier for the tab.           |
| `content` | `React.ReactNode`  | Content to display inside the tab label. |

---

## Accessibility (A11y) Guidelines

The `Navigator` component supports various accessibility features. To ensure a11y compliance, follow these best practices when using it.

Keyboard Navigation:

- Use arrow keys to navigate between tabs.
- `Home` redirects user to the 1 (0 index) tab.
- `End` redirects user to the last tab (index).

Focus Management:

- The first tab is initially focused.
- Tab order follows the order of tabs in the navigator.
- Tab focus is maintained when moving between tabs using arrow keys.

Screen Reader Compatibility:

- Tabs should have descriptive text or aria labels for screen readers to understand their content.

**NOTE**: <Autoplay/> button is NOT a part of <nav> and is not included in the tab order.
It treats as a separate element and when focused: it not affects timer state.

## Usage

**NOTE**: When used inside `CarouselHero`, tab content is automatically derived from each card's `label` field. The usage example below demonstrates standalone usage only.

````tsx
      <CarouselHeroNavigator
        navigatorTabs={[
          { id: 1, content: 'Slide 1' },
          { id: 2, content: 'Slide 2' },
          { id: 3, content: 'Slide 3' },
          { id: 4, content: 'Slide 4' },
          { id: 5, content: 'Slide 5' },
          { id: 6, content: 'Slide 6' },
          { id: 7, content: 'Slide 7' },
        ]}
        activeTab={activeTab}
        onTabClick={(index) => setActiveTab(index)}
        togglePause={togglePause}
        pauseActive={isPaused}
      />
```
````
