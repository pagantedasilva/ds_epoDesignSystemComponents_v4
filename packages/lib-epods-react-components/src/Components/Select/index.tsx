import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { presets } from './presets';

export type SelectProps = Omit<ISmartProps, 'css'>;

export const Select = React.forwardRef((props: SelectProps, ref: any) => {
  const getPresets = presets(null);
  const setPreset = props.preset ? getPresets[props.preset] : {};

  return <View {...setPreset} {...props} ref={ref} />;
});
