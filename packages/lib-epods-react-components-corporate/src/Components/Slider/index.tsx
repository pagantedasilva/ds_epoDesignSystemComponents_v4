import React from 'react';
import { Slider as BaseSlider } from '@epo/epods-react-components/lib/Components/Slider';
import { SliderProps } from './types';

export const Slider = React.forwardRef((props: SliderProps, ref: any) => {
  const { overrides, ...rest } = props;
  return (
    <BaseSlider
      {...rest}
    />
  );
});
