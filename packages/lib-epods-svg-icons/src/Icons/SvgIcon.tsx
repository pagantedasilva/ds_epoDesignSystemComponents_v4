import React from 'react';
import { useStyletron } from '../Themes';
import { SvgIconProps, TInternal } from './types';

const SvgIconRoot = ({ size = 'small', color, className, v3, ...rest }: any) => {
  const [css] = useStyletron();

  const SizesMap: { [key: string]: string } = {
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

  return (
    <svg
      {...rest}
      className={`${className} ${css({
        userSelect: 'none',
        width: sizeDefinition,
        height: sizeDefinition,
        display: 'inline-block',
        fill: 'currentColor',
        color: color,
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
