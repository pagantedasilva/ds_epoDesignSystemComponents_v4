import React from 'react';
import { Splitter, SplitterPanel } from 'primereact/splitter';
import { ISmartProps } from './types';

export const View = React.forwardRef((props: ISmartProps, ref: any) => {
  const sizesRef = React.useRef<any[]>([]);
  const { children, onGutterDoubleClick = null, pt, ...rest } = props;

  return (
    <Splitter
      {...rest}
      ref={ref}
      pt={{ ...pt, gutter: { onDoubleClick: onGutterDoubleClick, tabIndex: 0 } }}
      onResizeEnd={({ sizes }) => {
        sizesRef.current = sizes;
      }}
    >
      {React.Children.toArray(children).map((value, index) => (
        <SplitterPanel size={sizesRef.current[index] || 0}>{value}</SplitterPanel>
      ))}
    </Splitter>
  );
});
