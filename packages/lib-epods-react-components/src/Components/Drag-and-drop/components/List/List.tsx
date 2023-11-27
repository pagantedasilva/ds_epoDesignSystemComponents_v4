import React, { forwardRef } from 'react';
import { useStyletron } from 'styletron-react';

import { listStyles } from './styles';

export interface Props {
  children: React.ReactNode;
  columns?: number;
  style?: React.CSSProperties;
  horizontal?: boolean;
}

export const List = forwardRef<HTMLUListElement, Props>(
  ({ children, columns = 1, horizontal, style }: Props, ref) => {
    const [css] = useStyletron();
    return (
      <ul
        ref={ref}
        style={
          {
            ...style,
            '--columns': columns,
          } as React.CSSProperties
        }
        className={css(listStyles(horizontal))}
      >
        {children}
      </ul>
    );
  }
);
