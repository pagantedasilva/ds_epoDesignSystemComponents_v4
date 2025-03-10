import React from 'react';
import { Splitter } from 'primereact/splitter';
import { ISmartProps } from './types';

export const View = React.forwardRef((props: ISmartProps, ref: any) => {
  const { children, allowResize = true, onGutterDoubleClick = null, pt, ...rest } = props;
  return (
    <Splitter
      {...rest}
      ref={ref}
      pt={{
        ...pt,
        gutter: {
          onDoubleClick: onGutterDoubleClick,
          tabIndex: 0,
          style: {
            pointerEvents: !allowResize ? 'none' : 'auto',
          },
        },
      }}
    >
      {children}
    </Splitter>
  );
});
