export const TYPOGRAPHY_VARIANT_OPTIONS = ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'C4', 'C5', 'C6', 'SPAN'] as const;
export const TYPOGRAPHY_SIZE_OPTIONS = ['mini', 'compact', 'default', 'large'] as const;
export const TYPOGRAPHY_COLOR_OPTIONS = [
  'primary',
  'primaryAction',
  'secondary',
  'disabled',
  'inverted',
  'label',
  'caption',
  'inherit',
] as const;
export const TOOLTIP_PLACEMENT_OPTIONS = ['top', 'bottom', 'left', 'right', 'auto'] as const;

export const MARGIN_BOTTOM_DEPRECATION_NOTE =
  'Default non-zero margin-bottom is deprecated and will be removed from default styles in v5';

export const sharedTypographyArgTypes = {
  color: {
    description: 'Semantic text color token override.',
    table: { category: 'Theme and Layout', defaultValue: { summary: 'undefined' } },
    control: { type: 'select', options: TYPOGRAPHY_COLOR_OPTIONS },
  },
  limitWidth: {
    description: 'Applies design-system max-width constraints per typography variant when `true`.',
    table: { category: 'Theme and Layout', defaultValue: { summary: 'false' } },
    control: { type: 'boolean' },
  },
};

export const variantArgType = {
  styles: {
    description: 'Typography variant that maps to the internal `variantStyles` tokens.',
    table: { category: 'Theme and Layout', defaultValue: { summary: 'P' } },
    control: { type: 'select', options: TYPOGRAPHY_VARIANT_OPTIONS },
    defaultValue: 'P',
  },
};

export const sizeArgType = {
  size: {
    description: 'Size scale mapped to the typography token system.',
    table: { category: 'Theme and Layout', defaultValue: { summary: 'default' } },
    control: { type: 'select', options: TYPOGRAPHY_SIZE_OPTIONS },
    defaultValue: 'default',
  },
};

export const truncateArgTypes = {
  truncate: {
    description:
      'Enables text truncation with an ellipsis. `true` clamps to 1 line; a number clamps to that many lines.',
    table: { category: 'Theme and Layout', defaultValue: { summary: '1' } },
    control: { type: 'number' },
    defaultValue: 1,
  },
  letterBreak: {
    description: 'Uses `word-break: break-all` for aggressive character-level line breaks when truncation is enabled.',
    table: { category: 'Theme and Layout', defaultValue: { summary: 'false' } },
    control: { type: 'boolean' },
    defaultValue: false,
  },
};

export const tooltipArgTypes = {
  tooltipIgnoreBoundary: {
    description: 'Disables tooltip boundary constraints so the tooltip is not clipped by overflow containers.',
    table: { category: 'Tooltip', defaultValue: { summary: 'true' } },
    control: { type: 'boolean' },
    defaultValue: true,
  },
  tooltipPlacement: {
    description: 'Preferred placement of the tooltip relative to the truncated text.',
    table: { category: 'Tooltip', defaultValue: { summary: 'auto' } },
    control: { type: 'select', options: TOOLTIP_PLACEMENT_OPTIONS },
    defaultValue: 'auto',
  },
  observeContent: {
    description:
      'Enables MutationObserver re-measure after mount. Keep `false` for lower overhead on static content; set `true` when text changes dynamically.',
    table: { category: 'Tooltip', defaultValue: { summary: 'false' } },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  observeContentSubtree: {
    description:
      'Enables deep MutationObserver tracking for nested descendants. Effective only when `observeContent` is `true`.',
    table: { category: 'Tooltip', defaultValue: { summary: 'false' } },
    control: { type: 'boolean' },
    defaultValue: false,
  },
};

export const paragraphArgTypes = {
  ...sizeArgType,
  // ...truncateArgTypes,
  color: sharedTypographyArgTypes.color,
  columnWidth: {
    table: { category: 'Layout' },
    control: { type: 'number' },
  },
  columnCount: {
    table: { category: 'Layout' },
    control: { type: 'number' },
  },
};

export const headingsArgTypes = {
  // ...variantArgType,
  ...sharedTypographyArgTypes,
};

export const truncatedArgTypes = {
  ...variantArgType,
  ...truncateArgTypes,
  ...tooltipArgTypes,
  ...sharedTypographyArgTypes,
};

export const labelCaptionArgTypes = {
  ...sizeArgType,
  // ...truncateArgTypes,
  ...tooltipArgTypes,
  // ...sharedTypographyArgTypes,
  $as: {
    description: 'HTML tag the Label renders as. Switching to `a` enables `href`/`rel`; `label` enables `htmlFor`.',
    table: { category: 'Label', defaultValue: { summary: 'p' } },
    control: { type: 'select', options: ['a', 'label', 'span', 'p'] },
    defaultValue: 'p',
  },
  href: {
    description: 'URL destination. Only relevant when `$as="a"`.',
    table: { category: 'Label', defaultValue: { summary: '' } },
    control: { type: 'text' },
    defaultValue: '',
  },
};

export const argTypes = {
  ...paragraphArgTypes,
  ...headingsArgTypes,
  ...labelCaptionArgTypes,
  ...truncatedArgTypes,
};
