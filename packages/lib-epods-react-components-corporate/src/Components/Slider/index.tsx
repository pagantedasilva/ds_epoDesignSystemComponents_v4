import React from 'react';
import { Slider as BaseSlider } from '@epo/epods-react-components/lib/Components/Slider';
import { SliderProps } from './types';
// import { overrides as currentOverrides } from './overrides';
// import { mergeOverrides } from 'baseui';

export const Slider = React.forwardRef((props: SliderProps, ref: any) => {
  const { overrides, ...rest } = props;
  return (
    <BaseSlider
      {...rest}
      // persistentThumb
      // overrides={
      //   overrides
      //     ? mergeOverrides(customOverrides(props, ref) as any, overrides as any)
      //     : (customOverrides(props, ref) as any)
      // }
    />
  );
});
