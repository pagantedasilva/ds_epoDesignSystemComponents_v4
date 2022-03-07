import React from 'react';
import { borderColor } from '../../Utilities/utils/Theming';
import { styled } from "styletron-react";
import { activePathThemes, presetBorderSizes, presetSizes, SpinnerContainer, LoadingLabel } from './styles';
import { IDummyProps } from './types';

export const View = React.forwardRef(({ size = 'small', theme = 'default', customSize, customWidth, customTrackColor, customActiveColor, loadingText, ...rest }: IDummyProps, ref: any) => {

  const SlideIn = styled('span', {
    borderWidth: customWidth || presetBorderSizes[size],
    width: customSize || presetSizes[size],
    height: customSize || presetSizes[size],
    display: 'inline-block',
    borderStyle: 'solid',
    ...borderColor(customTrackColor || activePathThemes[theme]),
    borderRadius: '50%',
    borderLeftColor: customActiveColor || 'transparent',
    animationTimingFunction: 'linear',
    animationDuration: '1s',
    animationIterationCount: 'infinite',
    animationName: {
      from: {
        transform: 'rotate(0deg)'
      },
      to: {
        transform: 'rotate(360deg)'
      }
    }
  } as any);
  return (
    <SpinnerContainer>
      <SlideIn {...rest} ref={ref} {...{ theme: theme }} role="alert" />
      {(size !== 'small' && loadingText) && <LoadingLabel>Loading...</LoadingLabel>}
    </SpinnerContainer>
  );
});
