import React from 'react';
import { useStyletron } from '../Themes';
import { SvgIconProps, TInternal } from './types';

const SvgIconRoot = ({ size = 'small', color, className, v3, ...rest }: any) => {
  const [css] = useStyletron();

  const colors: Record<string, string> = {
    success: 'var(--epods--color-signal-success-icon)',
    error: 'var(--epods--color-signal-error-icon)',
    warning: 'var(--epods--color-signal-warning-icon)',
    info: 'var(--epods--color-signal-info-icon)',
    /** @deprecated use 'success' */
    validated: 'var(--epods--color-signal-success-icon)',
    /** @deprecated use 'info' */
    information: 'var(--epods--color-signal-info-icon)',
  };

  const SizesMap: Record<string, string> = {
    'x-small': 'var(--epods--icon-x-small)',
    small: 'var(--epods--icon-small)',
    medium: v3 ? 'var(--epods--icon-medium)' : 'var(--epods--icon-medium-2)',
    large: 'var(--epods--icon-large)',
    'x-large': 'var(--epods--icon-x-large)',
  };
  let sizeDefinition: string = size;
  if (['x-small', 'small', 'medium', 'large', 'x-large'].includes(size)) {
    sizeDefinition = SizesMap[size];
  }

  const isPresetColor = ['success', 'error', 'warning', 'info', 'validated', 'information'].includes(color);
  const colorDefinition = isPresetColor ? colors[color] : color;

  return (
    <svg
      {...rest}
      className={`${className} ${css({
        userSelect: 'none',
        width: sizeDefinition,
        height: sizeDefinition,
        display: 'inline-block',
        fill: 'currentColor',
        color: colorDefinition,
        padding: '0px 0 0 0px',
        flexShrink: 0,
        fontSize: sizeDefinition,
        transform: 'rotateX(180deg)',
        margin: '-1px -2px 0px 0px',
      })}`}
    />
  );
};

export const SvgIcon = React.forwardRef((props: SvgIconProps & TInternal, ref) => {
  const {
    children,
    className,
    color = 'currentColor',
    component = 'svg',
    fontSize = 'medium',
    htmlColor,
    titleAccess,
    viewBox = '0 -20 1100 1100',
    v3 = false,
    ...other
  } = props;

  return (
    <SvgIconRoot
      as={component}
      className={className}
      size={fontSize}
      focusable="false"
      viewBox={viewBox}
      color={htmlColor || color}
      aria-hidden={titleAccess ? undefined : true}
      role={titleAccess ? 'img' : undefined}
      ref={ref}
      v3={v3}
      {...other}
    >
      {children}
      {titleAccess ? <title>{titleAccess}</title> : null}
    </SvgIconRoot>
  );
});
