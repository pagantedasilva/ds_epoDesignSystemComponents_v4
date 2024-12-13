import React from 'react';
import { StyleObject, useStyletron } from '../../Themes';

export type CardProps = {
  border?: 'default' | 'light' | 'none';
  shadow?: boolean;
  background?: 'default' | 'transparent' | 'primary' | 'secondary' | 'neutral';
  borderRounded?: boolean;
  noPadding?: boolean;
};

export const Card = React.forwardRef((props: any, ref) => {
  const {
    children,
    className,
    border = 'default',
    borderRounded = true,
    shadow = true,
    background = 'default',
    noPadding = false,
    ...rest
  } = props;
  const [css] = useStyletron();

  const _rounded = borderRounded ? 'rounded' : '';
  const _shadow = shadow ? { boxShadow: 'var(--epods--box-shadow-forth-bottom)' } : {};
  const _border = border == 'default' ? 'border' : border == 'light' ? 'border border-light' : 'border-0';

  let _background = 'bg';
  switch (background) {
    case 'transparent':
      _background = 'bg-transparent';
      break;
    case 'primary':
      _background = 'bg-canvas';
      break;
    case 'secondary':
      _background = 'bg-active';
      break;
    case 'neutral':
      _background = 'bg-secondary';
      break;
    default:
      _background = 'bg';
      break;
  }

  return (
    <div
      {...rest}
      ref={ref}
      className={`${className || ''} ${css({
        ..._shadow,
        paddingTop: noPadding ? '0' : 'var(--epods--space-inset-s2)',
        paddingLeft: noPadding ? '0' : 'var(--epods--space-inset-m1)',
        paddingRight: noPadding ? '0' : 'var(--epods--space-inset-m1)',
        paddingBottom: noPadding ? '0' : 'var(--epods--space-inset-m)',
        overflow: 'hidden',
      })} ${_border} ${_rounded} ${_background}`}
    >
      {children}
    </div>
  );
});

export const CardImage = (props) => {
  const [css] = useStyletron();
  const { className, children, url, fullHeight, ...rest } = props;
  const _url = url ? 'url("' + url + '")' : undefined;
  const _background = props.noImage
    ? ({ position: 'relative' } as StyleObject)
    : ({
        height: fullHeight ? 'var(--epods-contentcard-overlay-height)' : '220px',
        backgroundImage: _url,
        backgroundColor: '#E9EEF1',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPositionY: '25%',
        backgroundPositionX: '50%',
        position: 'relative',
      } as StyleObject);
  return <div className={`${className} mx-n-m1 mt-n-s2 ${css(_background)}`}>{children}</div>;
};
