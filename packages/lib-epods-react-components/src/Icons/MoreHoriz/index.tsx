import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MoreHoriz'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 598c46 0 86-40 86-86s-40-86-86-86-86 40-86 86 40 86 86 86zM768 598c46 0 86-40 86-86s-40-86-86-86-86 40-86 86 40 86 86 86zM256 598c46 0 86-40 86-86s-40-86-86-86-86 40-86 86 40 86 86 86z"
        />
      </SvgIcon>
    );
  })
);

export const MoreHoriz = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MoreHoriz'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 598c46 0 86-40 86-86s-40-86-86-86-86 40-86 86 40 86 86 86zM768 598c46 0 86-40 86-86s-40-86-86-86-86 40-86 86 40 86 86 86zM256 598c46 0 86-40 86-86s-40-86-86-86-86 40-86 86 40 86 86 86z"
        />
      </SvgIcon>
    );
  })
);
