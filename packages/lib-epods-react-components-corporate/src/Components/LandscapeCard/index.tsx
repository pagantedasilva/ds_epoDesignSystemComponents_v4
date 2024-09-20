import React, { ForwardedRef } from 'react';

import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { marginSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';

import { contentStyles, imageStyles, rootStyles } from './styles';
import { LandscapeCardImageProps, LandscapeCardProps } from './types';
import { url } from 'inspector';

export const LandscapeCard = React.forwardRef((props: LandscapeCardProps, ref: ForwardedRef<HTMLDivElement>) => {
  const { className, ...rest } = props;
  const [css] = useStyletron();

  return (
    <div {...rest} ref={ref} className={`${className || ''} ${css(rootStyles)}`} />
  );
});

export const LandscapeCardImage = React.forwardRef(
  (props: LandscapeCardImageProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { imageUrl, aspectRatio = '1', maxHeight, className, ...rest } = props;
    const [css] = useStyletron();

    return (
      <div {...rest} ref={ref} className={className + ' ' + css(imageStyles(imageUrl, aspectRatio, maxHeight))} />
    );
  }
);

export const LandscapeCardContent = (props) => {
  const [css] = useStyletron();
  const { className, ...rest } = props;
  return (
    <div {...rest}
      className={`landscape-card-text ${className && className} ${css(contentStyles)}`}      
    />
  );
};
