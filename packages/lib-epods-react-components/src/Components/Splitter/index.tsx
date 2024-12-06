import React from 'react';
import { SplitterPropsExt } from './view';
import { View } from './view';

export const SplitterComponent = React.forwardRef((props: SplitterPropsExt, ref: any) => {
  return <View {...props} ref={ref} />;
});
