import React, { forwardRef, CSSProperties } from 'react';
import { useStyletron } from 'styletron-react';

import { actionStyles } from './styles';

export interface Props extends React.HTMLAttributes<HTMLButtonElement> {
  active?: {
    fill: string;
    background: string;
  };
  cursor?: CSSProperties['cursor'];
}

export const Action = forwardRef<HTMLButtonElement, Props>(
  ({ active, className, cursor, style, ...props }, ref) => {
    const [css]: any = useStyletron();

    return (
      <button
        ref={ref}
        {...props}
        className={css(actionStyles(active))}
        tabIndex={0}
        style={
          {
            ...style,
            cursor,
            '--fill': active?.fill,
            '--background': active?.background,
          } as CSSProperties
        }
      />
    );
  }
);
