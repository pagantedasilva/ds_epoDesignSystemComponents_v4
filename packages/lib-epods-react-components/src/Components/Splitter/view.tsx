import React from 'react';
import { Splitter, SplitterPanel } from 'primereact/splitter';
import { ISmartProps } from './types';

export const View = React.forwardRef((props: ISmartProps, ref: any) => {
  const { children, onGutterDoubleClick = null, pt, ...rest } = props;
  return (
    <Splitter {...rest} ref={ref} pt={{ ...pt, gutter: { onDoubleClick: onGutterDoubleClick, tabIndex: 0 } }}>
      {React.Children.map(children, (child) => (
        <SplitterPanel>{child}</SplitterPanel>
      ))}
    </Splitter>
  );
});
