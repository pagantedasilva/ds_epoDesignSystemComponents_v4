import { StyleObject } from 'styletron-react';
import { SizeType, TypographyVariant, TypographyColor, ParagraphProps } from './types';

const basePositionStyles: StyleObject = {
  marginTop: '0',
  marginBottom: 'var(--epods--space-inset-m)',
};

const baseColorStyles: StyleObject = {
  color: 'var(--epods--color-text-primary)',
};

const baseRegularStyles: StyleObject = {
  ...basePositionStyles,
  ...baseColorStyles,
  fontWeight: 'var(--epods--text-regular-font-weight)',
  fontFamily: 'var(--epods--font-base)',
};

/**
 * Base typography variant styles.
 *
 * Deprecated notice: default `marginBottom` values in these variants are kept for backward
 * compatibility and will be removed from default styles in v5.
 */
export const variantStyles: Readonly<Record<TypographyVariant | 'SPAN', Readonly<StyleObject>>> = {
  SPAN: {
    marginTop: '0',
    marginBottom: '0',
  },
  P: {
    ...baseRegularStyles,
    fontSize: 'var(--epods--font-size-p)',
    lineHeight: 'var(--epods--line-height-p)',
  },
  H1: {
    ...basePositionStyles,
    ...baseColorStyles,
    fontWeight: 'var(--epods--text-h1-font-weight)',
    fontFamily: 'var(--epods--font-base-bold)',
    fontSize: 'var(--epods--font-size-h1)',
    lineHeight: 'var(--epods--line-height-h1)',
  },
  H2: {
    ...basePositionStyles,
    ...baseColorStyles,
    fontWeight: 'var(--epods--text-h2-font-weight)',
    fontFamily: 'var(--epods--font-base-bold)',
    fontSize: 'var(--epods--font-size-h2)',
    lineHeight: 'var(--epods--line-height-h2)',
  },
  H3: {
    ...basePositionStyles,
    ...baseColorStyles,
    fontWeight: 'var(--epods--text-h3-font-weight)',
    fontFamily: 'var(--epods--font-base-bold)',
    fontSize: 'var(--epods--font-size-h3)',
    lineHeight: 'var(--epods--line-height-h3)',
  },
  H4: {
    ...basePositionStyles,
    ...baseColorStyles,
    fontWeight: 'var(--epods--text-h4-font-weight)',
    fontFamily: 'var(--epods--font-base-semibold)',
    fontSize: 'var(--epods--font-size-h4)',
    lineHeight: 'var(--epods--line-height-h4)',
  },
  H5: {
    ...basePositionStyles,
    ...baseColorStyles,
    fontWeight: 'var(--epods--text-h5-font-weight)',
    fontFamily: 'var(--epods--font-base-semibold)',
    fontSize: 'var(--epods--font-size-h5)',
    lineHeight: 'var(--epods--line-height-h5)',
  },
  H6: {
    ...basePositionStyles,
    ...baseColorStyles,
    fontWeight: 'var(--epods--text-h6-font-weight)',
    fontFamily: 'var(--epods--font-base-semibold)',
    fontSize: 'var(--epods--font-size-h6)',
    lineHeight: 'var(--epods--line-height-h6)',
  },
  C4: {
    ...baseRegularStyles,
    fontSize: 'var(--epods--font-size-c4)',
    lineHeight: 'var(--epods--line-height-c4)',
  },
  C5: {
    ...baseRegularStyles,
    fontSize: 'var(--epods--font-size-c5)',
    lineHeight: 'var(--epods--line-height-c5)',
  },
  C5s: {
    ...baseRegularStyles,
    fontSize: 'var(--epods--font-size-c5s)',
    lineHeight: 'var(--epods--line-height-c5s)',
  },
  C6: {
    ...baseRegularStyles,
    fontSize: 'var(--epods--font-size-c6)',
    lineHeight: 'var(--epods--line-height-c6)',
  },
} as const;

const DEFAULT_MAX_WIDTH = 'var(--epods--max-width-5)';

export const maxWidthMap: Readonly<Record<TypographyVariant, string>> = {
  H1: 'var(--epods--max-width-1)',
  H2: 'var(--epods--max-width-2)',
  H3: 'var(--epods--max-width-3)',
  H4: 'var(--epods--max-width-4)',
  H5: 'var(--epods--max-width-5)',
  H6: 'var(--epods--max-width-6)',
  P: DEFAULT_MAX_WIDTH,
  C4: DEFAULT_MAX_WIDTH,
  C5: DEFAULT_MAX_WIDTH,
  C5s: DEFAULT_MAX_WIDTH,
  C6: DEFAULT_MAX_WIDTH,
};

export function getEllipsisStyles(truncate: ParagraphProps['truncate'], letterBreak: boolean = false): StyleObject {
  if (!truncate) return {};
  return {
    display: '-webkit-box',
    '-webkit-line-clamp': truncate === true ? 1 : truncate,
    '-webkit-box-orient': 'vertical',
    overflow: 'hidden',
    whiteSpace: 'normal',
    wordBreak: letterBreak ? 'break-all' : 'keep-all',
  };
}

export function getParagraphSizeStyles(size: SizeType | undefined): StyleObject {
  if (size === 'mini') {
    return { ...variantStyles['C6'], marginBottom: 'var(--epods--space-inset-s2)' };
  }
  if (size === 'compact') {
    return { ...variantStyles['C5'], marginBottom: 'var(--epods--space-inset-s2)' };
  }
  return variantStyles['P'];
}

export function getColumnStyles(
  columnCount?: ParagraphProps['columnCount'],
  columnWidth?: ParagraphProps['columnWidth']
): StyleObject {
  const columnRuleStyles: StyleObject = {
    columnGap: 'var(--epods--space-inset-l)',
    columnRuleStyle: 'solid',
    columnRuleWidth: '1px',
    columnRuleColor: 'var(--epods--color-border-light)',
  };

  const styles: StyleObject = {};

  if (columnCount) {
    Object.assign(styles, {
      columnCount,
      ...columnRuleStyles,
    });
  }
  if (columnWidth) {
    Object.assign(styles, {
      columnWidth: `${columnWidth}px`,
      ...columnRuleStyles,
    });
  }
  return styles;
}

export const colorMap: Readonly<Record<TypographyColor, string>> = {
  primary: 'var(--epods--color-text-primary)',
  secondary: 'var(--epods--color-text-secondary)',
  disabled: 'var(--epods--color-text-disabled)',
  primaryAction: 'var(--epods--color-text-primary-action)',
  label: 'var(--epods--color-text-label)',
  caption: 'var(--epods--color-text-caption)',
  inverted: 'var(--epods--color-text-inverted)',
  inherit: 'inherit',
};

export function getColorStyle(color?: TypographyColor): StyleObject {
  if (!color) return {};
  return { color: colorMap[color] };
}

export function getLabelStyles(size: SizeType | undefined, limitWidth: boolean = false): StyleObject {
  const sizeMap = {
    mini: 'H6',
    compact: 'H5',
    large: 'H4',
    default: 'H5',
  };
  const variant = sizeMap[size ?? 'default'];

  return {
    ...variantStyles[variant],
    ...(limitWidth && maxWidthMap[variant] ? { maxWidth: maxWidthMap[variant] } : {}),
  };
}

export function getCaptionStyles(size: SizeType | undefined, limitWidth: boolean = false): StyleObject {
  const sizeMap: Record<Exclude<SizeType, 'mini' | 'compact'>, TypographyVariant> = {
    large: 'C5', // custom FormControl component C6, not in figma
    default: 'C6',
  };
  const variant = sizeMap[size ?? 'default'];
  return {
    ...(variantStyles[variant] ?? variantStyles[sizeMap.default]),
    ...(limitWidth && maxWidthMap[variant] ? { maxWidth: maxWidthMap[variant] } : {}),
    color: 'var(--epods--color-text-caption)',
    marginBottom: '0',
  };
}
