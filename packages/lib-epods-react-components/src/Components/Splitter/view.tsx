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
          ...pt?.gutter,
          onDoubleClick: onGutterDoubleClick,
          tabIndex: 0,
          style: {
            ...(props.layout === 'horizontal' ? { width: '1px' } : { height: '1px' }),
            pointerEvents: !allowResize ? 'none' : 'auto',
            ...(typeof pt?.gutter === 'object' && pt?.gutter?.style ? pt.gutter.style : {}),
          },
        },
      }}
    >
      {children}
    </Splitter>
  );
});
