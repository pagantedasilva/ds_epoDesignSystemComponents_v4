import React, { ForwardedRef } from 'react';

import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { marginSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';

import {
  imageRootStyles,
  buttonsRootStyles,
  getThemebackground,
  preHeaderRootStyles,
  headerRootStyles,
  rootStyles,
} from './styles';
import {
  LandscapeCardBodyProps,
  LandscapeCardButtonsProps,
  LandscapeCardHeaderProps,
  LandscapeCardImageProps,
  LandscapeCardPreHeaderProps,
  LandscapeCardProps,
} from './types';
import { url } from 'inspector';

export const LandscapeCard = React.forwardRef((props: LandscapeCardProps, ref: ForwardedRef<HTMLDivElement>) => {
  const { children, className, theme = 'default', overrides, ...rest } = props;
  const [css] = useStyletron();

  return (
    <div
      {...rest}
      ref={ref}
      className={`${className || ''} ${css({
        ...rootStyles,
        ...overrides?.style,
      })}`}
    >
      {children}
    </div>
  );
});

export const LandscapeCardImage = React.forwardRef(
  (props: LandscapeCardImageProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { imageUrl, aspectRatio, className, ...rest } = props;
    const [css] = useStyletron();

    return (
      <div
        {...rest}
        ref={ref}
        className={
          className +
          ' ' +
          css({
            width: '60%',
            backgroundImage: 'url('+imageUrl+')',
            aspectRatio: '16 / 9',
            backgroundPositionY: 'center',
            backgroundPositionX: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            maxHeight: '300px'
          })
        }
      >
        hola
        <img
          src={imageUrl}
          alt="image"
          className={'d-none ' + css({ aspectRatio: aspectRatio * 2, width: '100%', maxWidth: '703px' })}
        ></img>
      </div>
    );
  }
);

export const LandscapeCardPreHeader = React.forwardRef(
  (props: LandscapeCardPreHeaderProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { children, ...rest } = props;

    return (
      <div {...rest} ref={ref}>
        {children}
      </div>
    );
  }
);

export const LandscapeCardHeader = React.forwardRef(
  (props: LandscapeCardHeaderProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { children, className, overrides, ...rest } = props;
    const [css] = useStyletron();

    return (
      <div
        className={`${className || ''} ${css({
          ...headerRootStyles,
          ...overrides?.Root?.style,
        })}`}
        {...rest}
        ref={ref}
      >
        <h4
          className={css({
            ...marginSize('4px', '0', '0', '0'),
            ...overrides?.Title?.style,
          })}
          {...overrides?.Title?.props}
        >
          {children}
        </h4>
      </div>
    );
  }
);

export const LandscapeCardBody = React.forwardRef(
  (props: LandscapeCardBodyProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { children, className, ...rest } = props;

    return (
      <div {...rest} ref={ref} className={className}>
        {children}
      </div>
    );
  }
);

export const LandscapeCardButtons = React.forwardRef(
  (props: LandscapeCardButtonsProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { children, className, ...rest } = props;
    const [css] = useStyletron();

    return (
      <div className={`${className || ''} ${css({ ...buttonsRootStyles })}`} {...rest} ref={ref}>
        {children}
      </div>
    );
  }
);

export const LandscapeCardContent = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) => (
  <div className="landscape-card-text" style={style}>
    {children}
  </div>
);
