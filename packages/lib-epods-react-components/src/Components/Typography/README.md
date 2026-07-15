# Typography Module

This module provides token-driven text primitives and helpers for headings, body text, labels, captions, and truncation-aware tooltip behavior.

## Public exports

From `Typography/index.ts`:

- Components:
  - `H1`, `H2`, `H3`, `H4`, `H5`, `H6`
  - `BaseParagraph`, `Paragraph`, `P`, `C4`, `C5`, `C5s`, `C6`
  - `Truncated`, `SPAN` (deprecated)
  - `Label`
  - `Caption`
  - `EllipsisTooltip`
  - `TParagraph` (deprecated)
- Types:
  - `SizeType`
  - `TypographyVariant`
  - `TypographyColor`
  - `IParagraph`
  - `TruncatedProps`
  - `ParagraphProps`
  - `LabelProps`
  - `CaptionProps`
  - `EllipsisTooltipProps`

## Which Component to Use

- `H1`..`H6`: semantic heading levels with DS token mapping.
- `Paragraph`: regular text block with optional truncation and multi-column support.
- `P`, `C4`, `C5`, `C6`: fixed DS-compliant paragraph variants for explicit token-level typography.
- `C5s`: not DS-complient, custom paragraph variant
- `Label`: text label with polymorphic tag support (`$as: 'p' | 'a' | 'label' | 'span'`).
- `Caption`: secondary/supporting text style.
- `Truncated`: generic truncation-aware text with tooltip-on-overflow.
- `EllipsisTooltip`: low-level render-prop wrapper for truncation detection + tooltip orchestration.

## Truncation and Tooltip Behavior

`Truncated`, `Label`, and `Caption` use `EllipsisTooltip` + `useEllipsisTooltip`.

- `observeContent` (default `false`):
  - Enables `MutationObserver` re-measure for dynamic content updates after mount.
- `observeContentSubtree` (default `false`):
  - Effective only when `observeContent=true`.
  - Enables deep descendant observation via `MutationObserver` `subtree: true`.

Guideline:

- keep both `false` for static text (best performance),
- enable `observeContent` for content that can change after render,
- add `observeContentSubtree` only when nested descendants mutate.

## Focus and Accessibility Notes

- Truncation anchor becomes focusable only when truncation is detected (`tabIndex=0`).
- For `Label` rendered as anchor (`$as='a'`), native focusability is preserved (no duplicate tab stop).
- `EllipsisTooltip` keeps an intermediate wrapper span for BaseWeb popover anchor compatibility.

## Deprecation Notes

- `SPAN` export is deprecated. Prefer `Truncated` with `styles='SPAN'`.
- `TParagraph` is deprecated. Prefer `Paragraph` + `Tooltip` composition.
- Default non-zero `margin-bottom` from legacy variant styles is preserved for backward compatibility and planned for removal in v5 defaults.

## Minimal Examples

```tsx
<Paragraph size="default">Body text</Paragraph>
<Caption truncate observeContent>Dynamic caption</Caption>
<Label $as="a" href="/docs" truncate>
  Read docs
</Label>
<Truncated truncate={2} observeContent observeContentSubtree>
  Deeply nested dynamic content
</Truncated>
```
