import React from 'react';
import { TETHER_PLACEMENT } from '../Tooltip/types';
import type { UseEllipsisTooltipOptions } from './hooks/useEllipsisTooltip';

/**
 * Standardized size scale used by size-aware typography components
 */
export type SizeType = 'mini' | 'compact' | 'default' | 'large';

/**
 * Base typography variants backed by tokenized styles
 */
export type TypographyVariant = 'P' | 'H1' | 'H2' | 'H3' | 'H4' | 'H5' | 'H6' | 'C4' | 'C5' | 'C5s' | 'C6';

/**
 * Semantic color aliases supported by Typography components
 */
export type TypographyColor =
  | 'primary'
  | 'primaryAction'
  | 'secondary'
  | 'disabled'
  | 'inverted'
  | 'label'
  | 'caption'
  | 'inherit';

/**
 * Shared typography props.
 *
 * @remarks Default `margin-bottom` provided by internal variant styles
 * is deprecated and will be removed from default styles in v5.
 */
export type IParagraph = {
  /**
   * Typography variant that maps to the internal `variantStyles` tokens
   */
  styles?: TypographyVariant;
  /**
   * Semantic text color token override
   */
  color?: TypographyColor;
  /**
   * Applies design-system max-width constraints per typography variant when `true`
   * @default false
   */
  limitWidth?: boolean;
} & React.ComponentProps<'p'>;

/**
 * Props shared by truncation-aware typography components
 */
export type TruncatedProps = {
  /**
   * Enables truncation:
   * - `true` -> 1 line
   * - `number` -> exact number of lines.
   */
  truncate?: boolean | number;
  /**
   * Uses `word-break: break-all` for aggressive line breaks when truncation is enabled
   */
  letterBreak?: boolean;
  /**
   * Preferred tooltip placement used when text is visually truncated
   */
  tooltipPlacement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
  /**
   * Disables tooltip boundary constraints when `true`
   */
  tooltipIgnoreBoundary?: boolean;
  /**
   * Enables MutationObserver-based re-measure when text/content can change after mount
   * Keep `false` for static content to avoid extra observer overhead
   * @default false
   */
  observeContent?: boolean;
  /**
   * Enables deep MutationObserver tracking of nested descendants.
   * Effective only when `observeContent` is true.
   * Keep `false` by default for better performance.
   * @default false
   */
  observeContentSubtree?: boolean;
};

/**
 * Caption API contract
 */
export type CaptionProps = {
  /**
   * Caption size mapped to typography scale
   */
  size?: SizeType;
} & TruncatedProps &
  IParagraph;

/**
 * valid HTML tags the Label component can render as
 * @default 'p'
 */
export type LabelTag = 'a' | 'label' | 'span' | 'p';

type LabelOwnProps = {
  /**
   * Label size mapped to typography scale
   */
  size?: SizeType;
} & TruncatedProps &
  IParagraph;

/**
 * Label API contract
 *
 * Uses a discriminated union on `$as` so that tag-specific HTML attributes
 * are only valid for the corresponding tag:
 * - `$as='a'` (or `$as: 'a'`) unlocks `href`, `target`, `rel`, etc.
 * - `$as='label'` unlocks `htmlFor`
 * - `$as='span'` or `$as='p'` (default) provide standard block/inline props
 */
export type LabelProps =
  | (LabelOwnProps & { $as?: 'p' })
  | (LabelOwnProps & { $as: 'a' } & React.ComponentProps<'a'>)
  | (LabelOwnProps & { $as: 'label' } & React.ComponentProps<'label'>)
  | (LabelOwnProps & { $as: 'span' } & React.ComponentProps<'span'>);

/**
 * Paragraph API contract
 */
export type ParagraphProps = {
  /**
   * Paragraph size mapped to typography scale
   */
  size?: SizeType;
  /**
   * Enables truncation:
   * - `true` -> 1 line
   * - `number` -> exact number of lines
   */
  truncate?: boolean | number;
  /**
   * Sets CSS `column-width` in pixels for multi-column text layout
   */
  columnWidth?: number;
  /**
   * Sets CSS `column-count` for multi-column text layout
   */
  columnCount?: number;
  /**
   * Backward-compatible imperative ref bridge for legacy consumers
   */
  paragraphRef?: any;
  /**
   * Uses `word-break: break-all` while truncation is active
   */
  letterBreak?: boolean;
} & IParagraph;

/**
 * Shared wrapper props for `EllipsisTooltip`
 *
 * The wrapper renders a BaseWeb tooltip around truncation-aware content and
 * delegates the focusability decision (`tabIndex`) to render-prop children
 */
export interface EllipsisTooltipProps<T extends HTMLElement> extends UseEllipsisTooltipOptions {
  /**
   * Tooltip payload shown only when truncation is detected
   */
  tooltipContent: React.ReactNode;
  /**
   * Disables tooltip boundary clipping when `true`
   * @default true
   */
  tooltipIgnoreBoundary?: boolean;
  /**
   * Preferred tooltip placement relative to the truncation anchor
   * @default 'auto'
   */
  tooltipPlacement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
  /**
   * Render-prop API that receives:
   * - merged `ref` (forwarded ref + internal measurement ref),
   * - computed `tabIndex` (`0` when truncated, otherwise `undefined`).
   *
   * Apply both values to the actual rendered content node.
   */
  children: (ref: React.RefCallback<T>, tabIndex: number | undefined) => React.ReactElement;
}
