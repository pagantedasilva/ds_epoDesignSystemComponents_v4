import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardArrowDown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M316.16 670.079l195.84-195.412 195.84 195.412 60.16-60.16-256-255.998-256 255.998 60.16 60.16z"
        />
      </SvgIcon>
    );
  })
);

export const KeyboardArrowDown = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardArrowDown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M316.16 670.079l195.84-195.412 195.84 195.412 60.16-60.16-256-255.998-256 255.998 60.16 60.16z"
        />
      </SvgIcon>
    );
  })
);
