# Splitter

The `Splitter` component allows dynamic resizing of content within panels using a mouse or keyboard shortcuts.

## Functionality

The primary function of the `Splitter` component is to enable users to resize multiple panels by dragging the handler (gutter) between them.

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

The `Splitter` component provides the `onGutterDoubleClick` prop to trigger a custom function on double-clicking the gutter. For an example implementation, refer to the `Splitter Gutter` story in Storybook.

**For detailed documentation and usage examples, please refer to the official PrimeReact's Splitter documentation:** https://primereact.org/splitter/
