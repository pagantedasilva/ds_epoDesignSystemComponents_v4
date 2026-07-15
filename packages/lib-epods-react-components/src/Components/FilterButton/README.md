# FilterButton

The `FilterButton` is a composition pattern that combines existing  
Design System components to build a button that opens a popover, lets the user pick one or more  
options, and reflects the active selection in its label. A trailing **clear** button is shown while  
a filter is applied.

## Composition

The pattern is assembled from existing components:

- `ButtonGroup` - wraps the trigger and the optional clear button.
- `DropdownButton` / `Popover` – the trigger that opens the floating content.
- `Button` – the clear (`close` icon) action and the popover `Cancel` / `Apply` actions.
- `Checkbox` – the option list for multi-select variants (with a `Select all` row).
- `Input` – optional search/free-text field inside the popover.
- `Badge` – shows the `+N` count when more than one option is applied.
- `FocusManager` / `ReactFocusLock` – keyboard navigation and focus trapping inside the popover.

The `useDropdownItems` hook centralizes the selection state (single select, toggle, select all,
reset, derived `selectedItems`, `areAllSelected`, and `isIndeterminate`).

## Examples

Each example is exported as a Storybook story under the `ButtonGroup` patterns.

| Story                      | Description                                                                                           |
| -------------------------- | ----------------------------------------------------------------------------------------------------- |
| `SingleSelection`          | A `DropdownButton` where picking an item replaces the current selection and updates the label.        |
| `SingleSelectionWithInput` | A popover with a single `Input` plus `Cancel` / `Apply`, for free-text filters.                       |
| `MultiSelection`           | A checkbox list with `Select all`, `Clear all`, and `Cancel` / `Apply`; the label shows a `+N` badge. |
| `MultiSelectionWithSearch` | The multi-select popover with an extra search `Input` to filter the available options.                |

In every example the clear (`close`) `Button` only renders while there is an active selection, and
clicking it resets the filter.

## Usage notes

- **Single vs. multi select:** use `selectSingleItem` from `useDropdownItems` for single select, and
  `toggleItem` + `selectAllItems` / `resetItems` for multi select.
- **Applied vs. live state:** the multi-select popover edits a local copy of the selection and only
  commits it to the parent via `onApply` when the user presses `Apply`, so `Cancel` discards changes.
- **Selection order:** `selectedItems` is sorted by the timestamp set on each toggle, so the label
  and badge reflect the order in which options were chosen.
- **Keyboard support:** the popover content is wrapped in `ReactFocusLock` and uses `FocusManager`
  (`Up`/`Down` through the list, `Left`/`Right` across the footer actions).
