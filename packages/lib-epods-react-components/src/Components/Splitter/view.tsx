import { Splitter, SplitterPanel } from 'primereact/splitter';
import React from 'react';
import { ISmartProps } from './types';

export const View = React.forwardRef((props: ISmartProps, ref: any) => {
  const { children, dblClickHandler, pt, ...rest } = props;

  return (
    <Splitter {...rest} ref={ref} pt={{ gutter: { onDoubleClick: dblClickHandler || null, tabIndex: 0 }, ...pt }}>
      {React.Children.map(children, (child) => (
        <SplitterPanel>{child}</SplitterPanel>
      ))}
    </Splitter>
  );
});
