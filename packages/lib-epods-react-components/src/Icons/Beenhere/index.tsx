import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Beenhere'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 342l384 384-60 60-324-324-152 152-60-60zM810 982c46 0 86-40 86-86v-552c0-30-16-54-38-70l-346-232-346 232c-22 16-38 40-38 70v552c0 46 40 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);

export const Beenhere = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Beenhere'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 342l384 384-60 60-324-324-152 152-60-60zM810 982c46 0 86-40 86-86v-552c0-30-16-54-38-70l-346-232-346 232c-22 16-38 40-38 70v552c0 46 40 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);
