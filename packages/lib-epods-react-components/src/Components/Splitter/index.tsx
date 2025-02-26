import { View } from './view';
import { ISmartProps } from './types';
import { SplitterPanel as _SplitterPanel } from './components/SplitterPanel';
import React from 'react';

export const SplitterPanel = _SplitterPanel;

export const Splitter = React.forwardRef((props: ISmartProps, ref: any) => {
  return <View {...props} ref={ref} />;
});
