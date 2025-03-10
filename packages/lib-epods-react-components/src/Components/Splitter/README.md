# Splitter

The `Splitter` component allows dynamic resizing of content within panels using a mouse or keyboard shortcuts.

## Functionality

The primary function of the `Splitter` component is to enable users to resize multiple panels by dragging the handler (gutter) between them.
To add a panel, include a `SplitterPanel` component as a child of the `Splitter` — each `SplitterPanel` represents one resizable panel.

## Accessibility

### Screen Reader

The splitter bar is defined with the role "separator" and the appropriate `aria-orientation` attribute (horizontal or vertical).

### Keyboard Support

- **Tab:** Moves focus through the splitter bar.
- **Arrow keys:** Adjust splitter position (up/down for vertical, left/right for horizontal).
- **Home:** Maximizes the primary panel.
- **End:** Minimizes the primary panel.
- **Enter:** Toggles the primary panel between minimum and maximum sizes.

## Additional Functionality

The `Splitter` component offers enhanced customization with the following features:

- **`onGutterDoubleClick` Prop** – Allows you to define a custom function that executes when the gutter is double-clicked. For a practical demonstration, check out the **"Splitter Gutter"** story in Storybook.

- **`allowResize` Prop** – Enables control over the resizing behavior of the `Splitter`. To see this in action, refer to the **"Patterns/Control Resizing"** story in Storybook.

**For detailed documentation and usage examples, please refer to the official PrimeReact's Splitter documentation:** https://primereact.org/splitter/

## API (Splitter)

| **Name**            | **Description**                                                                            | **Default** |
| ------------------- | ------------------------------------------------------------------------------------------ | ----------- |
| children            | Used to get the child elements of the component.                                           | -           |
| gutterSize          | Size of the divider in pixels.                                                             | 1           |
| allowResize         | Enable resizing functionality in the Splitter.                                             | true        |
| layout              | Orientation of the panels, valid values are "horizontal" and "vertical".                   | horizontal  |
| stateKey            | Storage identifier of a stateful Splitter.                                                 | null        |
| stateStorage        | Defines where a stateful splitter keeps its state, valid values are "session" and "local". | session     |
| step                | Step factor to increment/decrement the size of the panels while pressing the arrow keys.   | 5           |
| unstyled            | When enabled, it removes component-related styles in the core.                             | false       |
| pt                  | Uses to pass attributes to DOM elements inside the component.                              | -           |
| ptOptions           | Used to configure passthrough (pt) options of the component.                               | -           |
| onGutterDoubleClick | A callback function triggered on a gutter double-click event.                              | -           |
