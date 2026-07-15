/**
 * Typography — public API
 *
 * All existing named exports are preserved for backward compatibility
 */

// Headings
export { H1, H2, H3, H4, H5, H6 } from './Heading';

// Paragraph family
export { BaseParagraph, P, C4, C5, C5s, C6, Paragraph, TParagraph } from './Paragraph';

// Truncated & SPAN
export { Truncated, SPAN } from './Truncated';

// EllipsisTooltip wrapper
export { EllipsisTooltip } from './EllipsisTooltip';

// Label
export { Label } from './Label';

// Caption
export { Caption } from './Caption';

// Types
export type {
  SizeType,
  TypographyVariant,
  TypographyColor,
  IParagraph,
  TruncatedProps,
  ParagraphProps,
  LabelProps,
  CaptionProps,
  EllipsisTooltipProps,
} from './types';
