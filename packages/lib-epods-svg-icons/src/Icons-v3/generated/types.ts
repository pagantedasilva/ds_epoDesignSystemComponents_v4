export type SvgIconSize = 'x-small' | 'small' | 'medium' | 'large' | 'x-large';

export type SvgIconProps = {
  /**
   * Node passed into the SVG element.
   */
  children?: React.ReactNode;
  /**
   * Override or extend the styles applied to the component.
   */
  className?: string;
  /**
   * The color of the component.
   * @default 'currentColor'
   */
  color?: 'inherit' | 'currentColor' | 'error' | 'info' | 'success' | 'warning' | (string & Record<never, never>);
  /**
   * Sets the icon size. Accepts a predefined size token or any CSS size string.
   * @default 'medium'
   */
  size?: SvgIconSize | (string & Record<never, never>);
  /**
   * @deprecated Use `size` instead. Will be removed in the next major version.
   */
  fontSize?: SvgIconSize | (string & Record<never, never>);
  /**
   * Provides a human-readable title for accessibility.
   * When provided, the icon gets `role="img"` instead of `aria-hidden="true"`.
   */
  titleAccess?: string;
  /**
   * SVG viewBox attribute.
   * @default '0 0 512 512'
   */
  viewBox?: string;
};

/**
 * Props accepted by generated icon components.
 * Combines SvgIconProps (with priority) and native SVG attributes (fill, stroke, opacity, etc.).
 */
export type IconComponentProps = SvgIconProps & Omit<React.SVGProps<SVGSVGElement>, keyof SvgIconProps | 'ref'>;
