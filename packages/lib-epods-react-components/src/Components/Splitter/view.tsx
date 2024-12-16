import React from 'react';
import { Splitter, SplitterPanel } from 'primereact/splitter';
import { ISmartProps } from './types';

export const View = React.forwardRef((props: ISmartProps, ref: any) => {
  const { children, onGutterDoubleClick, pt, ...rest } = props;
  return (
    <Splitter {...rest} ref={ref} pt={{ gutter: { onDoubleClick: onGutterDoubleClick || null, tabIndex: 0 }, ...pt }}>
      {React.Children.map(children, (child) => (
        <SplitterPanel>{child}</SplitterPanel>
      ))}
    </Splitter>
  );
});
