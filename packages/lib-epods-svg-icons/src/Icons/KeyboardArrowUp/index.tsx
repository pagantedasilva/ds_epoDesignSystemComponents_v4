import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardArrowUp'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M316.16 366.507l195.84 195.413 195.84-195.413 60.16 60.16-256 256-256-256 60.16-60.16z"
        />
      </SvgIcon>
    );
  })
);

export const KeyboardArrowUp = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardArrowUp'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M316.16 366.507l195.84 195.413 195.84-195.413 60.16 60.16-256 256-256-256 60.16-60.16z"
        />
      </SvgIcon>
    );
  })
);
