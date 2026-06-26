import React from 'react';
import type { SvgIconProps, SvgIconSize } from './types';

export type { SvgIconProps } from './types';

const SIZE_MAP: Record<SvgIconSize, string> = {
  'x-small': 'var(--epods--icon-x-small)',
  small: 'var(--epods--icon-small)',
  medium: 'var(--epods--icon-medium)',
  large: 'var(--epods--icon-large)',
  'x-large': 'var(--epods--icon-x-large)',
};

const PRESET_COLORS: Record<string, string> = {
  success: 'var(--epods--color-signal-success-icon)',
  error: 'var(--epods--color-signal-error-icon)',
  warning: 'var(--epods--color-signal-warning-icon)',
  info: 'var(--epods--color-signal-info-icon)',
  /** @deprecated use 'success' */
  validated: 'var(--epods--color-signal-success-icon)',
  /** @deprecated use 'info' */
  information: 'var(--epods--color-signal-info-icon)',
};

/** SVG font coordinate system uses an inverted Y-axis (ascending baseline),
 * so rotateX(180deg) flips the icon to match screen coordinates.
 */
const BASE_STYLE: React.CSSProperties = {
  userSelect: 'none',
  display: 'inline-block',
  fill: 'currentColor',
  flexShrink: 0,
  transform: 'rotateX(180deg)',
};

export const SvgIcon = React.forwardRef<SVGSVGElement, SvgIconProps & React.SVGProps<SVGSVGElement>>((props, ref) => {
  const {
    children,
    className,
    color = 'currentColor',
    size = 'small',
    fontSize,
    titleAccess,
    viewBox = '0 0 512 512',
    style: customStyle,
    ...rest
  } = props;

  const resolvedSize = size ?? fontSize ?? 'small';
  const sizeValue = SIZE_MAP[resolvedSize as SvgIconSize] ?? resolvedSize;

  const style: React.CSSProperties = {
    ...BASE_STYLE,
    ...customStyle,
  };

  return (
    <svg
      width={sizeValue}
      height={sizeValue}
      className={className}
      style={style}
      focusable="false"
      viewBox={viewBox}
      color={PRESET_COLORS[color] ?? color}
      aria-hidden={titleAccess ? undefined : true}
      role={titleAccess ? 'img' : undefined} // NOSONAR: typescript:S6819 false-positive for inline SVG
      ref={ref}
      {...rest}
    >
      {titleAccess ? <title>{titleAccess}</title> : null}
      {children}
    </svg>
  );
});

SvgIcon.displayName = 'SvgIcon';
