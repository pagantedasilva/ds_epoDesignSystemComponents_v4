import React from 'react';
import { useStyletron } from 'styletron-react';

import { gridContainerStyles } from './styles';

export interface Props {
  children: React.ReactNode;
  columns: number;
}

export function GridContainer({ children, columns }: Props) {
  const [css] = useStyletron();
  return (
    <ul
      className={css(gridContainerStyles)}
      style={
        {
          '--col-count': columns,
        } as React.CSSProperties
      }
    >
      {children}
    </ul>
  );
}
