import React from 'react';
import { useStyletron } from 'styletron-react';

import { gridStyles } from './styles';

export interface Props {
  size: number;
  step?: number;
  onSizeChange(size: number): void;
}

export function Grid({ size }: Props) {
  const [css] = useStyletron();
  return (
    <div
      className={css(gridStyles)}
      style={
        {
          '--grid-size': `${size}px`,
        } as React.CSSProperties
      }
    />
  );
}
